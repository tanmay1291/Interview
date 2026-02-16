import React from 'react'
import './Login.css'
import loginImage from "./assets/LoginImage.png"

const Login = () => {
  return (
   <>
    <div className="login-page">
        <div className="hero-image">
            <img src={loginImage} alt="Login" />
        </div>

        <div className="hero-form">
            <div className="heading">
                <h1 id="login-heading">Login</h1>
                <h1><span>SignUp</span></h1>
            </div>
            
            <div className="input-tags">
                <input type="text" placeholder='Enter your email'/>
            <input type="password" placeholder='Enter password'/>
            <p className='forgot-password'>Forgot Password</p>

            </div>

            <button>Login</button>
            <p className='signup-link'>Don't have an account? <span>Create Account</span></p>
            
        </div>
    </div>
   </>
  )
}

export default Login