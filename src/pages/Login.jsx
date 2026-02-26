import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import "./Login.css";

export default function Login() {
  return (
    <div className="login-page">

        <div className="background-container">
  
          <div className="login-card">
            

          {/* Colored container for Title + Image*/}
          <div className="login-container">
            
            <img src={logo} alt="Logo" className="login-logo" />
            <p className="login-logo-text">
                Course Portal
            </p>

        </div>

         <p className="login-subtitle">Please log in to continue.
         </p>
         <p>New accounts will be verified within 1 business day.</p>

            <h2 className="login-title">Login</h2>
           
            {/* Username + Password Fields  */}

            <form className="login-form">
              <input
                type="text"
                placeholder="Username"
                className="login-input"
                required
              />

              <input
                type="password"
                placeholder="Password"
                className="login-input"
                required
              />



              <div className="login-options">

              {/* Remember me  */}
              <label className="remember-me">
                  <input type="checkbox" />
                  Remember me
                  </label>

                {/* Reset Password  */}
                <label type="button" className="forgot-link">
                    Forgot Password?
                </label>

              </div>


              {/* Login Button  */}

          <button type="button" className="login-submit">
            Sign In
          </button>
        </form>

        <p className="login-footer">
          New to our platform?{" "}
          <Link to="/register" className="login-link">
            Create an account.
          </Link>
        </p>
      </div>





        </div>


    </div>
  );
}