import { useEffect,useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api'

function getUser(){
  try{ const u = JSON.parse(localStorage.getItem('user') || 'null'); return (u && typeof u === 'object') ? u : null }catch{ return null }
}

// Mini Test App - 7 Test Series
const testSeries = [
  { name: "Class VIII", desc: "Science + Maths • 10 Qs • 10 Min", color: "linear-gradient(135deg,#ff9a9e,#fecfef)", emoji: "📚" },
  { name: "Class IX", desc: "Science + Maths • 10 Qs • 10 Min", color: "linear-gradient(135deg,#a18cd1,#fbc2eb)", emoji: "📖" },
  { name: "Class X", desc: "Science + Maths • Board • 10 Qs", color: "linear-gradient(135deg,#84fab0,#8fd3f4)", emoji: "🎯" },
  { name: "Class XI Science", desc: "Physics + Chem + Bio • 10 Qs", color: "linear-gradient(135deg,#f6d365,#fda085)", emoji: "🔬" },
  { name: "Class XII Science", desc: "Physics + Chem + Bio • Board • 10 Qs", color: "linear-gradient(135deg,#f093fb,#f5576c)", emoji: "🧪" },
  { name: "JEE", desc: "JEE Main • Physics + Maths • 10 Qs", color: "linear-gradient(135deg,#4facfe,#00f2fe)", emoji: "🚀" },
  { name: "NEET", desc: "NEET • Bio + Physics + Chem • 10 Qs", color: "linear-gradient(135deg,#43e97b,#38f9d7)", emoji: "🩺" },
]

export default function Dashboard(){
  const [attempts,setAttempts]=useState([])
  const user=getUser()
  useEffect(()=>{ if(user) api.get('/test/my-attempts').then(r=>setAttempts(r.data)).catch(()=>{}) },[])

  if(!user) return (
    <div style={{ maxWidth: 600, margin: '40px auto', padding: '20px', textAlign: 'center', fontFamily: 'Arial' }}>
      <h1 style={{ fontSize: '36px', fontWeight: '800', color: 'white', background: 'linear-gradient(90deg, #2563eb, #7c3aed)', padding: '22px 15px', borderRadius: '16px', margin: 0, boxShadow: '0 10px 25px rgba(0,0,0,0.2)' }}>
        Welcome to Mini Test App! 🎯
      </h1>
      <p style={{ fontSize: '18px', color: '#334155', marginTop: '20px', lineHeight: '1.5' }}>
        Please Login to Start Your Test<br/>10 Questions | 10 Minutes | Instant Result
      </p>
      <div style={{ marginTop: '28px' }}>
        <Link to="/login" style={{ background: '#2563eb', color: 'white', padding: '15px 50px', borderRadius: '30px', fontSize: '20px', fontWeight: 'bold', textDecoration: 'none', boxShadow: '0 10px 25px rgba(37,99,235,0.4)', display: 'inline-block' }}>
          🔐 Login to Start →
        </Link>
        <p style={{ marginTop: '16px', color: '#64748b', fontSize: '15px' }}>
          New here? <Link to="/signup" style={{ color: '#2563eb', fontWeight: 'bold' }}>Create Account</Link>
        </p>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginTop: '25px', flexWrap: 'wrap' }}>
        <div style={{ background: '#eff6ff', padding: '12px', borderRadius: '12px', width: '130px' }}><b>📚 7 Series</b><br/><span style={{fontSize:13}}>VIII to NEET</span></div>
        <div style={{ background: '#fefce8', padding: '12px', borderRadius: '12px', width: '130px' }}><b>⏱️ 10 Min</b><br/><span style={{fontSize:13}}>Real Exam Timer</span></div>
        <div style={{ background: '#f0fdf4', padding: '12px', borderRadius: '12px', width: '130px' }}><b>🏆 Instant</b><br/><span style={{fontSize:13}}>Result & History</span></div>
      </div>
    </div>
  )

  return <div><h2>Welcome, {user.name}!</h2>
    <Link to="/test"><button style={{padding:'12px 25px',fontSize:18,background:'#2563eb',color:'#fff',border:'none',cursor:'pointer', borderRadius:10}}>Start New Test</button></Link>

    {/* Mini Test App - Test Series */}
    <h3 style={{marginTop:30, textAlign:'center', fontSize:22}}>📚 Mini Test App - Test Series</h3>
    <div style={{display:'flex', flexWrap:'wrap', gap:14, justifyContent:'center', alignItems:'stretch', padding:'0 10px'}}>
      {testSeries.map((t)=>(
        <Link key={t.name} to={`/test?category=${encodeURIComponent(t.name)}`} style={{textDecoration:'none', flex:'1 1 220px', maxWidth:300, display:'flex'}}>
          <div style={{background:t.color, padding:18, borderRadius:18, boxShadow:'0 8px 20px rgba(0,0,0,0.12)', border:'2px solid #fff', width:'100%', display:'flex', flexDirection:'column', justifyContent:'space-between', minHeight:180}}>
            <div>
              <div style={{fontSize:32}}>{t.emoji}</div>
              <h3 style={{margin:'8px 0 4px', color:'#1e1e2e', fontSize:19}}>{t.name} Test Series</h3>
              <p style={{margin:0, color:'#333', fontSize:13}}>{t.desc}</p>
            </div>
            <button style={{marginTop:12, padding:'10px 18px', background:'#1e1e2e', color:'#fff', border:'none', borderRadius:10, fontWeight:700, cursor:'pointer', width:'100%'}}>Start Test →</button>
          </div>
        </Link>
      ))}
    </div>

    <h3 style={{marginTop:30}}>My Previous Attempts</h3>
    {attempts.length===0?<p>No attempts yet.</p>:attempts.map(a=>(
      <div key={a._id} style={{border:'1px solid #ddd',padding:10,margin:10}}>
        {a.category ? `${a.category} - ` : ''}Score: {a.score}/{a.total} - {new Date(a.createdAt).toLocaleString()} - <Link to={`/result/${a._id}`}>View Result</Link>
      </div>))}
  </div>
}