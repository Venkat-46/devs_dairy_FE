import { useState,useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import "./index.css"; 
import Loader from "../Loader";

const Login =(props)=>{

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("employee");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
   const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const token=Cookies.get("jwt_token")



   useEffect(() => {
    if (token) {
      navigate("/");
    }
  }, [token, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true)

    try {
      const response = await fetch("https://devs-dairy-be.vercel.app/login/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password ,role}),
      });

      const data = await response.json();

      if (response.ok) {
        Cookies.set("jwt_token", data.jwtToken, { expires: 7 });
        console.log(data.userid)
        localStorage.setItem("userId",data.userid)
        console.log("setted the userid in localstorage")
        navigate("/");
      } else {
        setError(data.message );
      }
    } catch (err) {
      setError(`Server error.${err.message}.`);
    }finally{
      setLoading(false)
    }
  };

  return (
    loading? <Loader/> :
    <div className="login-main-container"> 
     <div className="login-container">
      <h2>Login</h2>
      <form className="login-form" onSubmit={handleSubmit}>

        {/* Role Dropdown */}
          <div className="form-group">
            <label>Role:</label>
            <select value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="employee">Employee</option>
              <option value="manager">Manager</option>
            </select>
          </div>

        {/* Username */}
        <div className="form-group">
          <label>Username:</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        {/* Password */}
        <div className="form-group">
          <label>Password:</label>
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {/* Show Password */}
        <div className="checkbox-group">
          <input
            type="checkbox"
            checked={showPassword}
            onChange={() => setShowPassword(!showPassword)}
          />
          <span>Show Password</span>
        </div>

        {/* Submit Button */}
        <button type="submit" className="login-btn">
          Login
        </button>

        {/* Error Message */}
        {error && <p className="error-text">{error}</p>}
      </form>

      {/* Signup Link */}
      <p className="signup-text">
        Don't have an account?{" "}
        <Link to="/signup" className="signup-link">
          Sign up here
        </Link>
      </p>
    </div>
    </div>
   
  );
}

export default Login;
