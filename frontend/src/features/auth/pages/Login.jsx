import React from 'react'
import "../auth.form.scss"
import { Link } from 'react-router-dom'
const Login = () => {
  return (
    <main>
        <div className="form-container">
            <h1>Login</h1>
            <form>
                <div className="input-group">
                    <label htmlFor="email">email</label>
                    <input type="email" id='email' placeholder='Enter email'/>
                </div>
                <div className="input-group">
                    <label htmlFor="password">password</label>
                    <input type="password" id='password' placeholder='Enter Password' />
                </div>
                <button type='submit' className='button primary-button'>
                 Login
                </button>
            </form>
            <p>Already have an account? <Link to={"/register"} >Register</Link> </p>
        </div>
    </main>
  )
}

export default Login