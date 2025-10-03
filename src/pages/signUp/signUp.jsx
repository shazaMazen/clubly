import React ,{useState} from 'react'
import './signup.css'

export const Signup = () => {

        const [action,setAction] = useState('login')

    return (
    <div className='container'>
        <div className='header'>
            <div className="text">Sign Up</div>
            <div className="underline"></div>
        </div>
        <div className="inputs">

            {/* National ID field */}
            <div className="input">
                <img src="" alt="" />
                <input type="text" placeholder='National ID *'/>
            </div>

            {/* Full name field */}
            <div className="input">
                <img src="" alt="" />
                 <input type="text" placeholder='Full name *'/>
            </div>

            {/* Email field */}
            <div className="input">
                <img src="" alt="" />
                <input type="email" placeholder='Email *'/>
            </div>
            
            {/* Phone number field */}
            <div className="input">
                <img src="" alt="" />
                <input type="tel" placeholder='Phone number *'/>
            </div>
        
            {/* Password field */}
            <div className="input">
                <img src="" alt="" />
                <input type="password" placeholder='password *'/>
            </div>
        
            {/* Confirm password field */}
            <div className="input">
                <img src="" alt="" />
                <input type="password" placeholder='Confirm password *'/>
            </div>
        </div>
        
        {/* 'I agree' checkbox and link */}
        <div className="terms-container">
            <input type="checkbox" id="terms" />
            <label htmlFor="terms">I am agree to <a href="#">Terms & Conditions and Privacy Policy</a></label>
        </div>
        {/* Buttons and 'Sign in with Google' */}
        <div className="submit-container">
            <button className="submit">Sign Up</button>
            <div className="or-divider">
                <hr /> OR <hr />
            </div>
            <button className="google-sign-in">
                {/* <img src="" alt="Google logo" />  */}
                sign in with Google
            </button>
        </div>
    </div>
)
}