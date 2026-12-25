import { useState } from "react";
import {Link,useNavigate} from "react-router-dom";
import "./Login.css";

function Signup(){
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    async function handleSignup(e){
        e.preventDefault();

        try{
            const response = await fetch("http://localhost:5000/api/auth/signup",{
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify({name,email,password })
            });

            const data = await response.json();

            if(!response.ok){
                throw new Error(data.message || "Signup failed");
            }

            alert("Account created successfully!");
            navigate("/login");
        }catch(error){
            alert(error.message)
        }
    }
    return(
        <div className="login-container">
            <div className="login-card">
                <h2>EyeROV</h2>
                <p className="login-subtitle">Equipment Tracker</p>

                <h3>Create Account</h3>
                <p className="login-description">
                    Sign up to manage your equipment
                </p>

                <form onSubmit={handleSignup}>
                    <div className="form-group">
                        <label>Full Name</label>
                        <input type="text" placeholder="Enter your name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Email Address</label>
                        <input type="email" placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <input type="password" placeholder="Create a password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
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
