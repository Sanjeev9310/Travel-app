import React from 'react'
import "./login.css"
import { Link } from 'react-router'

const Login = () => {
  return (
    <div className='login-section'>
     <div className='form'>
        <h2 className='heading'>Login your details</h2>
        <form>
        <div className='form-section'>
           <div>
           <label For="email">Email</label>
           <input type="text" id="email" placeholder='Enter your email address' className='field'/>
           </div>
           <div>
            <label For="password">Password</label>
            <input type="password" id="password" placeholder='password' className='field'/>
           </div>
           <button type="button" className="submit-btn">submit</button>
           <div>
             <p>Do you have account? <Link to="/register">register</Link></p>
           </div>
        </div>
        </form>
     </div>
      
    </div>
  )
}

export default Login
