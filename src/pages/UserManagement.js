import React, { useEffect, useState } from "react";
import API from "../api";
//User management for admins
const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ username: "", email: "", password: "", role: "user" });//admins can create a new user
  const [message, setMessage] = useState("");

  const fetchUsers = async () => {
    try {
      const res = await API.get("/users");
      setUsers(res.data);
    } catch (err) {
      setMessage("Failed to load users");
    }
  };

  useEffect(() => { fetchUsers(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await API.post("/users/admin/add", form);
      setMessage("User added");
      setForm({ username: "", email: "", password: "", role: "user" });//adding user role
      fetchUsers();
    } catch (err) {
      setMessage(err.response?.data?.message || "Add failed");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    try {
      await API.delete(`/users/admin/${id}`);//deleting a user from the database
      setMessage("User deleted");
      fetchUsers();
    } catch (err) {
      setMessage(err.response?.data?.message || "Delete failed");
    }
  };

  const handleRoleToggle = async (u) => {
    const newRole = u.role === "admin" ? "user" : "admin";
    try {
      await API.put(`/users/admin/${u._id}`, { role: newRole });//adding admin role
      setMessage("Role updated");
      fetchUsers();
    } catch (err) {
      setMessage("Update failed");
    }
  };

  return (
    <div className="container mt-4">
      <h3>User Management</h3>
      {message && <p>{message}</p>}

      <div className="card p-3 mb-4">
        <h5>Add User (Admin)</h5>
        <form onSubmit={handleAdd}>
          <div className="row">
            <div className="col-md-3">
              <input className="form-control" placeholder="Username" required value={form.username} onChange={e => setForm({...form, username: e.target.value})} />
            </div>
            <div className="col-md-3">
              <input className="form-control" placeholder="Email" required value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
            </div>
            <div className="col-md-2">
              <input className="form-control" placeholder="Password" required value={form.password} onChange={e => setForm({...form, password: e.target.value})} />
            </div>
            <div className="col-md-2">
              <select className="form-control" value={form.role} onChange={e => setForm({...form, role: e.target.value})}>
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <div className="col-md-2">
              <button className="btn btn-success w-100" type="submit">Add</button>
            </div>
          </div>
        </form>
      </div>

      <table className="table table-striped">
        <thead>
          <tr><th>Username</th><th>Email</th><th>Role</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u._id}>
              <td>{u.username}</td>
              <td>{u.email}</td>
              <td>{u.role}</td>
              <td>
                <button className="btn btn-sm btn-secondary me-2" onClick={() => handleRoleToggle(u)}>
                  Toggle Role
                </button>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(u._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserManagement;
