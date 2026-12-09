import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import api from '../api'

export default function Result(){
  const {id}=useParams(); 
  const [a,setA]=useState(null)
  const [err,setErr]=useState('')
  useEffect(()=>{ 
    api.get(`/test/result/${id}`)
      .then(r=>setA(r.data))
      .catch(()=>setErr('Result nahi mila. Dashboard se dobara kholo.'))
  },[id])
  if(err) return <div style={{padding:10,boxSizing:'border-box',width:'100%'}}><p>{err}</p><Link to="/" style={{background:'linear-gradient(90deg,#00b09b,#96c93d)',color:'#fff',padding:'12px 22px',borderRadius:50,fontWeight:800,textDecoration:'none',display:'inline-block',marginTop:10}}>← Back to Home</Link></div>
  if(!a) return <p>Loading...</p>

  const list = a.detailed || a.answers || []

  return <div style={{paddingBottom:30,padding:10,boxSizing:'border-box',width:'100%'}}>
    
    <div style={{width:'100%',marginBottom:10}}>
      <Link to="/" style={{background:'linear-gradient(90deg,#00b09b,#96c93d)',color:'#fff',padding:'10px 20px',borderRadius:50,fontWeight:800,fontSize:15,textDecoration:'none',boxShadow:'0 8px 20px rgba(0,176,155,0.4)',border:'2px solid #fff',display:'inline-block'}}>
        ← Back to Home
      </Link>
    </div>

    <h2 style={{fontSize:20,margin:'0 0 10px 0'}}>Result: {a.score}/{a.total} ({Math.round(a.score/a.total*100)}%)</h2>
    {list.map((ans,i)=>{
      const qText = ans.questionText || ans.question
      const yourIdx = ans.yourAnswer ?? ans.selected
      const correctIdx = ans.correctAnswer ?? ans.correct
      const isRight = ans.isCorrect ?? (yourIdx === correctIdx)
      return (
      <div key={i} style={{border:'1px solid #ddd',padding:14,margin:'10px 0',borderRadius:14,background: isRight ? '#e6ffe6':'#ffe6e6',boxSizing:'border-box',width:'100%'}}>
        <b>Q{i+1}. {qText}</b><br/>
        <span style={{background: isRight ? '#00b09b' : '#ff0844', color:'#fff', padding:'4px 12px', borderRadius:20, fontSize:12, fontWeight:800, display:'inline-block', margin:'6px 0'}}>
          {isRight ? '✅ Correct' : '❌ Wrong'}
        </span><br/>
        Your Answer: {ans.options?.[yourIdx] ?? 'Not Answered'}<br/>
        Correct Answer: {ans.options?.[correctIdx]}
      </div>)
    })}
  </div>
}