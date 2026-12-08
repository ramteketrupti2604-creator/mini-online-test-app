import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api'
export default function Signup(){
  const [name,setName]=useState('')
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const nav=useNavigate()
  const submit=async(e)=>{
    e.preventDefault()
    try{
      const {data}=await api.post('/auth/signup',{name,email,password})
      localStorage.setItem('token',data.token)
      localStorage.setItem('user',JSON.stringify(data.user))
      nav('/')
    }catch(err){ alert(err.response?.data?.message || 'Signup failed') }
  }
  return <form onSubmit={submit}><h2>Signup</h2>
    <input value={name} onChange={e=>setName(e.target.value)} placeholder="Name" style={{display:'block',margin:10,padding:10,width:'100%'}}/>
    <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" style={{display:'block',margin:10,padding:10,width:'100%'}}/>
    <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" style={{display:'block',margin:10,padding:10,width:'100%'}}/>
    <button style={{padding:'10px 20px'}}>Signup</button>
  </form>
}