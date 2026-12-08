import { useEffect,useState } from 'react'
import api from '../api'
export default function Admin(){
  const [qs,setQs]=useState([]); 
  const [q,setQ]=useState(''); 
  const [opts,setOpts]=useState(['','','','']); 
  const [correct,setCorrect]=useState(0)
  const [editId,setEditId]=useState(null)

  const load=()=>api.get('/admin/questions').then(r=>setQs(r.data)).catch(()=>alert('Admin access nahi hai - admin se login karo'))
  useEffect(()=>{load()},[])

  const resetForm=()=>{ setQ(''); setOpts(['','','','']); setCorrect(0); setEditId(null) }

  const add=async(e)=>{ 
    e.preventDefault(); 
    const payload = {questionText:q, options:opts, correctAnswer:correct}
    if(editId){
      await api.put(`/admin/questions/${editId}`, payload)
    } else {
      await api.post('/admin/questions', payload)
    }
    resetForm(); load() 
  }

  const startEdit=(x)=>{
    setEditId(x._id)
    setQ(x.questionText || x.question || '')
    setOpts(x.options || ['','','',''])
    setCorrect(x.correctAnswer ?? 0)
    window.scrollTo({top:0, behavior:'smooth'})
  }

  const del=async(id)=>{ if(confirm('Delete?')){ await api.delete(`/admin/questions/${id}`); load() } }

  return <div><h2>Admin - Questions ({qs.length})</h2>
    <form onSubmit={add} style={{border:'1px solid #ddd',padding:15}}>
      <h3>{editId ? 'Edit Question' : 'Add New Question'}</h3>
      <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Question" required style={{display:'block',width:'100%',padding:10,margin:5}}/>
      {opts.map((o,i)=>(<div key={i}><input value={o} onChange={e=>{let n=[...opts]; n[i]=e.target.value; setOpts(n)}} placeholder={`Option ${i+1}`} required style={{padding:10,margin:5}}/>
      <input type="radio" name="correct" checked={correct===i} onChange={()=>setCorrect(i)}/> Correct</div>))}
      <button>{editId ? 'Update Question' : 'Add Question'}</button>
      {editId && <button type="button" onClick={resetForm} style={{marginLeft:10}}>Cancel Edit</button>}
    </form>
    {qs.map(x=>(<div key={x._id} style={{border:'1px solid #ddd',padding:10,margin:10}}>
      <b>{x.questionText || x.question || '(No text - purana question hai)'}</b>
      <div style={{marginTop:5}}>
        <button onClick={()=>startEdit(x)} style={{marginRight:8}}>Edit</button>
        <button onClick={()=>del(x._id)}>Delete</button>
      </div>
    </div>))}
  </div>
}