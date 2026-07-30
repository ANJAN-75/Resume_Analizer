import React from 'react'
import { Link } from 'react-router-dom'
import "../auth.form.scss"

const Register = () => {
  return (
    <main>
        <div className="form-container">
            <h1>Register</h1>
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
                  Register
                </button>
            </form>
            <p>Don't have an account? <Link to={"/login"} >login</Link> </p>
        </div>
    </main>
  )
}

export default Register