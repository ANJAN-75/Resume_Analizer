import {React,useState} from 'react'
import { Link,useNavigate } from 'react-router-dom'
import "../auth.form.scss"
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { useAuth } from '../hook/useAuth'

const Register = () => {
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const {loading ,handleRegister} =useAuth()
    const Navigate=useNavigate()
    const handleSubmit=async(e)=>{
        e.preventDefault()
        await handleRegister({username,email,password})
        Navigate("/login")
    }
    if (loading) {
    return (
      <div className="loader">
        <DotLottieReact
          src="https://lottie.host/3fa63d19-1b73-4152-8e50-c9315d4fa79a/6Drq5JmWF1.lottie"
          loop
          autoplay
          style={{ width: "500px", height: "300px" }}
        />
      </div>
    );
  }
  return (
    <main>
        <div className="form-container">
            <h1>Register</h1>
            <form onSubmit={handleSubmit}>
                <div className="input-group">
                    <label htmlFor="username">username</label>
                    <input 
                    onChange={(e)=>{
                        setUsername(e.target.value)
                    }}
                    type="text" id='username' placeholder='Enter username' />
                </div>
                <div className="input-group">
                    <label htmlFor="email">email</label>
                    <input
                    onChange={(e)=>{
                        setEmail(e.target.value)
                    }}
                    type="email" id='email' placeholder='Enter email'/>
                </div>
                <div className="input-group">
                    <label htmlFor="password">password</label>
                    <input 
                    onChange={(e)=>{
                        setPassword(e.target.value)
                    }}
                    type="password" id='password' placeholder='Enter Password' />
                </div>
                <button type='submit' className='button primary-button'>
                  Register
                </button>
            </form>
            <p>Don't have an account? <Link to={"/login"} >login</Link> </p>
        </div>
    </main>
  )
}

export default Register