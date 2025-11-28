import React from "react";
import { auth } from "./firebase";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";

const Welcome = () => {
  const navigate = useNavigate();

  const logout = () => {
    signOut(auth);
    navigate("/");
  };

  return (
    <div className="container">
      <div className="form">
        <h1>Welcome  To Dashboard🎉</h1>
        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
};

export default Welcome;