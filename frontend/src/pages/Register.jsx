import React, { useState, useContext } from "react";
import API from "../utils/api";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Register(){
  const [username,setUsername] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/api/auth/register", { username, email, password });
      login(res.data.token);
      navigate("/");
    } catch (err) {
      console.error(err);
      alert("Register failed");
    }
  };

  return (
    <div className="max-w-md mx-auto p-4">
      <form onSubmit={submit} className="bg-white dark:bg-gray-800 p-4 rounded shadow">
        <h2 className="text-xl mb-2">Register</h2>
        <input className="w-full p-2 mb-2 border rounded" placeholder="Username" value={username} onChange={e=>setUsername(e.target.value)} />
        <input className="w-full p-2 mb-2 border rounded" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input type="password" className="w-full p-2 mb-2 border rounded" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="px-4 py-2 bg-green-600 text-white rounded">Register</button>
      </form>
    </div>
  );
}
