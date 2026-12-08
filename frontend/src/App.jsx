import { BrowserRouter, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import Test from './pages/Test'
import Result from './pages/Result'
import Admin from './pages/Admin'

function Navbar(){
  const nav = useNavigate()
  const location = useLocation()
  let user = null
  try{ user = JSON.parse(localStorage.getItem('user') || 'null'); if(typeof user !== 'object') user = null }catch{ user = null }
  return (
    <nav style={{display:'flex',gap:15,padding:15,background:'#111',color:'#fff',alignItems:'center'}}>
      <b style={{fontSize:20}}>Mini Test App</b>
      <Link to="/" style={{color:'#fff'}}>Home</Link>
      {user?.role==='admin' && <Link to="/admin" style={{color:'#fff'}}>Admin</Link>}
      <div style={{marginLeft:'auto'}}>
        {user ? <>
          <span>{user.name} ({user.role}) </span>
          <button onClick={()=>{localStorage.clear(); nav('/login')}}>Logout</button>
        </> : <>
          <Link to="/login" style={{color:'#fff',marginRight:10}}>Login</Link>
          <Link to="/signup" style={{color:'#fff'}}>Signup</Link>
        </>}
      </div>
    </nav>
  )
}

export default function App(){
  return (
    <BrowserRouter>
      <Navbar/>
      <div style={{padding:20,maxWidth:800,margin:'auto'}}>
        <Routes>
          <Route path="/" element={<Dashboard/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/signup" element={<Signup/>}/>
          <Route path="/test" element={<Test/>}/>
          <Route path="/result/:id" element={<Result/>}/>
          <Route path="/admin" element={<Admin/>}/>
        </Routes>
      </div>
    </BrowserRouter>
  )
}