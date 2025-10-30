import React, { useState } from "react";
import API from "../api";

const ChangePassword = () => {
  const [form, setForm] = useState({ currentPassword: "", newPassword: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.put("/users/change-password", form);
      setMessage(res.data.message);
    } catch (err) {
      setMessage(err.response?.data?.message || "Failed to change password");
    }
  };

  return (
    <div className="col-md-6 offset-md-3">
      <h3>Change Password</h3>
      <form onSubmit={submit}>
        <div className="mb-3">
          <label>Current Password</label>
          <input name="currentPassword" type="password" className="form-control" onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label>New Password</label>
          <input name="newPassword" type="password" className="form-control" onChange={handleChange} required />
        </div>
        <button className="btn btn-primary">Change Password</button>
      </form>
      {message && <p className="mt-3">{message}</p>}
    </div>
  );
};

export default ChangePassword;
