import {useState} from "react";
import {Link,useNavigate} from "react-router-dom";
import "./Login.css";

function Login({onLoginSuccess}){
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    async function handleLogin(e){
        e.preventDefault();

        try{
            const response = await fetch("http://localhost:5000/api/auth/login",{
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if(!response.ok){
                throw new Error(data.message || "Login failed");
            }
            // console.log(data);
            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));

            onLoginSuccess(data.user);        
            navigate("/");
        }catch(error){
            alert(error.message);
        }
    }
    
    return(
        <div className="login-container">
            <div className="login-card">
                <h2>EyeROV</h2>
                <p className="login-subtitle">Equipment Tracker</p>

                <h3>Welcome Back</h3>
                <p className="login-description">
                    Sign in to manage your equipment
                </p>

                <form onSubmit={handleLogin}>
                    <div className="form-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" className="login-submit-btn">
                        Login
                    </button>
                </form>

                <p className="signup-text">
                    Don't have an account? <Link to="/signup">Sign Up</Link>
                </p>
            </div>
        </div>
    );
}

export default Login;
