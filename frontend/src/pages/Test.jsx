import { useEffect, useState, useRef } from 'react'
import { useNavigate, useSearchParams, Link } from 'react-router-dom'
import api from '../api'

export default function Test(){
  const [qs,setQs]=useState([])
  const [answers,setAnswers]=useState({})
  const [current,setCurrent]=useState(0)
  const [time,setTime]=useState(600)
  const [submitted,setSubmitted]=useState(false)
  const nav=useNavigate()
  const submittedRef=useRef(false)
  const answersRef=useRef({})
  const qsRef=useRef([])

 const [searchParams] = useSearchParams()
  const category = searchParams.get('category') || ''
  const answersKey = category ? `test_answers_${category}` : 'test_answers'
  const endTimeKey = category ? `test_endTime_${category}` : 'test_endTime'

   useEffect(()=>{
  const url = category ? `/test/questions?category=${encodeURIComponent(category)}` : '/test/questions'
    api.get(url).then(r=>{ setQs(r.data); qsRef.current = r.data }).catch(()=>nav('/login'))
    const savedAnswers = localStorage.getItem(answersKey)
    if(savedAnswers) { try{ const parsed = JSON.parse(savedAnswers); setAnswers(parsed); answersRef.current = parsed }catch(e){} }
    let end = localStorage.getItem(endTimeKey)
    if(!end){
      end = Date.now() + 10*60*1000
      localStorage.setItem(endTimeKey, end)
    }
    const left = Math.max(0, Math.floor((Number(end) - Date.now())/1000))
    setTime(left)
  },[category])

   useEffect(()=>{
    if(submitted || submittedRef.current) return
    if(time<=0){ submit(); return }
    const t=setTimeout(()=>setTime(time-1),1000); return ()=>clearTimeout(t)
  },[time, submitted])

  const choose = (idx)=>{
    const next = {...answers,[qs[current]._id]:idx}
    setAnswers(next)
    answersRef.current = next
    localStorage.setItem(answersKey, JSON.stringify(next))
  }

  const submit=async()=>{
    if(submittedRef.current || submitted) return
    submittedRef.current = true
    setSubmitted(true)
    try{
      const currentQs = qsRef.current.length ? qsRef.current : qs
      const currentAnswers = answersRef.current
      const answersArray = currentQs.map(q => currentAnswers[q._id] ?? -1);
      const {data}=await api.post('/test/submit',{answers: answersArray, category: category, questionIds: currentQs.map(q => q._id)});
      localStorage.removeItem(answersKey)
      localStorage.removeItem(endTimeKey)
      nav(`/result/${data.attemptId}`)
    } catch(e){ submittedRef.current=false; setSubmitted(false); alert('Submit failed') }
  }

  if(!qs.length) return <p>Loading questions... {category ? `(${category})` : ''}</p>
  const q = qs[current]

  return <div style={{display:'flex',gap:20,flexWrap:'wrap',padding:10,boxSizing:'border-box',width:'100%'}}>
    
    <div style={{width:'100%',marginBottom:5}}>
      <Link to="/" style={{background:'linear-gradient(90deg,#00b09b,#96c93d)',color:'#fff',padding:'10px 20px',borderRadius:50,fontWeight:800,fontSize:15,textDecoration:'none',boxShadow:'0 8px 20px rgba(0,176,155,0.4)',border:'2px solid #fff',display:'inline-block'}}>
        ← Back to Home
      </Link>
    </div>

    <div style={{flex:1,minWidth:280,maxWidth:'100%'}}>
      <h2 style={{fontSize:20,margin:'0 0 10px 0'}}>{category ? `${category} Test` : 'Test'} - Time Left: {Math.floor(time/60)}:{String(time%60).padStart(2,'0')}</h2>
      <div style={{border:'1px solid #ddd',padding:15,borderRadius:8,boxSizing:'border-box',width:'100%'}}>
        <b>Q{current+1}. {q.questionText}</b>
        {q.options.map((opt,idx)=>(
          <label key={idx} style={{display:'block',margin:8}}>
            <input type="radio" name={q._id} checked={answers[q._id]===idx} onChange={()=>choose(idx)}/> {opt}
          </label>))}
      </div>
      <div style={{display:'flex',gap:10,marginTop:10,flexWrap:'wrap'}}>
        <button disabled={current===0} onClick={()=>setCurrent(current-1)}>Previous</button>
        {current < qs.length-1
          ? <button onClick={()=>setCurrent(current+1)}>Next</button>
          : <button disabled={submitted} onClick={submit} style={{padding:'10px 20px',background:'green',color:'#fff'}}>{submitted?'Submitting...':'Submit Test'}</button>
        }
      </div>
    </div>
    <div style={{width:200,border:'1px solid #ddd',padding:10,height:'fit-content',maxWidth:'100%',boxSizing:'border-box',flexGrow:1}}>
      <b>Questions</b>
      <div style={{display:'flex',flexWrap:'wrap',gap:5,marginTop:10}}>
        {qs.map((item,i)=>(
          <button key={item._id} onClick={()=>setCurrent(i)} className={answers[item._id]!==undefined ? 'palette-answered' : (i===current ? 'palette-current' : 'palette-not')} style={{width:35,height:35}}>{i+1}</button>
        ))}
      </div>
      <p style={{fontSize:13}}>🟩 Answered: {Object.keys(answers).length}<br/>⬜ Unanswered: {qs.length - Object.keys(answers).length}</p>
    </div>
  </div>
}