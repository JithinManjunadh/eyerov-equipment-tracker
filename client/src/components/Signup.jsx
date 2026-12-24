import { Link } from "react-router-dom";
import "./Login.css";

function Signup(){
    return(
        <div className="login-container">
            <div className="login-card">
                <h2>EyeROV</h2>
                <p className="login-subtitle">Equipment Tracker</p>

                <h3>Create Account</h3>
                <p className="login-description">
                    Sign up to manage your equipment
                </p>

                <form>
                    <div className="form-group">
                        <label>Full Name</label>
                        <input type="text" placeholder="Enter your name" />
                    </div>

                    <div className="form-group">
                        <label>Email Address</label>
                        <input type="email" placeholder="Enter your email" />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <input type="password" placeholder="Create a password" />
                    </div>

                    <button type="submit" className="login-submit-btn">
                        Sign Up
                    </button>
                </form>

                <p className="signup-text">
                    Already have an account? <Link to="/login">Login</Link>
                </p>
            </div>
        </div>
    );
}

export default Signup;
