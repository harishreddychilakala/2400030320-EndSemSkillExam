import React, { useState } from "react";
import "./style.css";
import { useNavigate } from "react-router-dom";
import { auth } from "./firebase";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from "firebase/auth";

const AuthPage = () => {
  const navigate = useNavigate();

  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      if (isSignup) {
        // SIGN UP
        await createUserWithEmailAndPassword(auth, email, password);
        alert("Account created successfully!");
        setIsSignup(false); // switch back to Login
      } else {
        // LOGIN
        await signInWithEmailAndPassword(auth, email, password);
        navigate("/welcome");
      }

      setEmail("");
      setPassword("");

    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="container">
      <form className="form" onSubmit={handleSubmit}>
        <h1>{isSignup ? "Sign Up" : "Login"}</h1>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <label>User Name</label><br />
        <input
          type="email"
          value={email}
          placeholder="Enter email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <br /><br />

        <label>Password</label><br />
        <input
          type="password"
          value={password}
          placeholder="Enter password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <br /><br />

        <button type="submit">Submit</button>

        <button
          type="button"
          onClick={() => setIsSignup(!isSignup)}
          style={{ marginLeft: "10px" }}
        >
          {isSignup ? "Back to Login" : "Sign Up"}
        </button>
      </form>
    </div>
  );
};

export default AuthPage;