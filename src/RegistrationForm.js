import React, { useState } from "react";
import "./RegistrationForm.css";

function RegistrationForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    mobile: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("🎉 Account Created Successfully");
  };

  return (
    <div className="page">
      <div className="glass-card">
        <h2>Join Us</h2>
        <p>Create your account</p>

        <form onSubmit={handleSubmit}>
          <div className="input-box">
            <input type="text" name="name" required onChange={handleChange} />
            <label>Full Name</label>
          </div>

          <div className="input-box">
            <input type="email" name="email" required onChange={handleChange} />
            <label>Email</label>
          </div>

          <div className="input-box">
            <input type="password" name="password" required onChange={handleChange} />
            <label>Password</label>
          </div>

          <div className="input-box">
            <input type="text" name="mobile" required onChange={handleChange} />
            <label>Mobile</label>
          </div>

          <button type="submit">Create Account</button>
        </form>
      </div>
    </div>
  );
}

export default RegistrationForm;
