import { useState } from 'react'
import './LoginForm.css'
export function LoginForm() {
      const [showPassword, setShowPassword] = useState(true);
      function passwordDisplay() {
        if (showPassword === true) {
          setShowPassword(false);

        } else {
          setShowPassword(true);
        }
      }
      return (
        <>
          <div>
            <input className="form-input" placeholder="Email" />
          </div>
          <div>
            <input className="form-input" placeholder="Password" type={showPassword ? 'text' : 'password'} />
            <button onClick={passwordDisplay}>{showPassword ? "Hide" : "Show"}</button>
          </div>
          <button className="register-buttons">Login</button>
          <button className="register-buttons">Sign up</button>
        </>
      );
    }