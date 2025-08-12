import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AuthPage() {
  const [isLogin, setIsLogin] = useState(false); // toggle between Signup/Login
  const [signupData, setSignupData] = useState({
    username: "",
    email: "",
    address: "",
    password: "",
  });

  const [loginData, setLoginData] = useState({
    username: "",
    password: "",
  });

  const navigate = useNavigate();
  // Handle signup input change
  const handleSignupChange = (e) => {
    setSignupData({ ...signupData, [e.target.name]: e.target.value });
  };
  // Handle login input change
  const handleLoginChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };
  // Handle Signup submit
  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/signup", signupData);
      if (res.status === 200) {
        alert("Signup successful! Please login now.");
        setIsLogin(true); // Switch to login view
      }
    } catch (err) {
      console.error("Signup error:", err.response?.data || err.message);
      alert(err.response?.data?.message || "Signup failed. Try a different username.");
    }
  };
  // Handle Login submit
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/login", loginData);
      if (res.status === 200) {
            alert("Login successful!");
             localStorage.setItem("isAuthenticated", "true");
             navigate("/home");
            }  
    } catch (err) {
      console.error("Login error:", err.response?.data || err.message);
      alert(err.response?.data?.message || "Invalid username or password.");
    }
  };
  return (
    <div>
      {isLogin ? (
        <>
          <h2>Login</h2>
          <form onSubmit={handleLoginSubmit}>
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={loginData.username}
              onChange={handleLoginChange}
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={loginData.password}
              onChange={handleLoginChange}
              required
            />
            <button type="submit">Login</button>
          </form>
          <p>
            Don't have an account?{" "}
            <button onClick={() => setIsLogin(false)}>Sign up here</button>
          </p>
        </>
      ) : (
        <>
        <div>
          <h2 style={{marginLeft:"800px",backgroundColor:"pink"}}>Signup</h2>
          <form onSubmit={handleSignupSubmit}>
            <input
              style={{marginLeft:"800px"}}
              type="text"
              name="username"
              placeholder="Username"
              value={signupData.username}
              onChange={handleSignupChange}
              required
            /><br></br>
            <input
            style={{marginLeft:"800px"}}
              type="email"
              name="email"
              placeholder="Email"
              value={signupData.email}
              onChange={handleSignupChange}
              required
            /><br></br>
            <input
            style={{marginLeft:"800px"}}
              type="text"
              name="address"
              placeholder="Address"
              value={signupData.address}
              onChange={handleSignupChange}
              required
            /><br></br>
            <input
            style={{marginLeft:"800px"}}
              type="password"
              name="password"
              placeholder="Password"
              value={signupData.password}
              onChange={handleSignupChange}
              required
            />
            <br></br>
            <button style={{marginLeft:"800px"}} type="submit">Sign Up</button>
          </form></div>
          <br></br>
          <p style={{backgroundColor:"pink",marginLeft:"800px"}}>
            Already have an account?{" "}
            <button onClick={() => setIsLogin(true)}>Login here</button>
          </p>
        </>
      )}
    </div>
  );
}

export default AuthPage;







// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// function Signup() {
//   const [formData, setFormData] = useState({
//     username: "",
//     email: "",
//     address: "",
//     password: "",
//   });

//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const response = await axios.post("http://localhost:5000/api/signup", formData);
//       if (response.status === 200) {
//         alert("Signup successful!");
//         navigate("/home");
//       }
//     } catch (error) {
//       console.error("Signup error:", error.response?.data || error.message);
//       alert("Signup failed. Please try again.");
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <input
//         type="text"
//         name="username"
//         placeholder="Username"
//         value={formData.username}
//         onChange={handleChange}
//         required
//       />
//       <input
//         type="email"
//         name="email"
//         placeholder="Email"
//         value={formData.email}
//         onChange={handleChange}
//         required
//       />
//       <input
//         type="text"
//         name="address"
//         placeholder="Address"
//         value={formData.address}
//         onChange={handleChange}
//         required
//       />
//       <input
//         type="password"
//         name="password"
//         placeholder="Password"
//         value={formData.password}
//         onChange={handleChange}
//         required
//       />
//       <button type="submit">Sign Up</button>
//     </form>
//   );
// }

// export default Signup;
