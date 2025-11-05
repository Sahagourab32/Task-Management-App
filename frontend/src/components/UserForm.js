import React, { useState } from 'react';
import axios from 'axios';

const UserForm = ({ onUserAdded }) => {
  const [form, setForm] = useState({ name: '', email: '', age: '' });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post(process.env.REACT_APP_API_URL, form);
    setForm({ name: '', email: '', age: '' });
    onUserAdded();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" value={form.name} onChange={handleChange} placeholder="Name" required />
      <input name="email" value={form.email} onChange={handleChange} placeholder="Email" required />
      <input name="age" value={form.age} onChange={handleChange} placeholder="Age" required />
      <button type="submit">Add User</button>
    </form>
  );
};

export default UserForm;
