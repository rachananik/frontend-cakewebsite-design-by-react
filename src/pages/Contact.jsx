// src/pages/Contact.jsx
import React, { useState } from 'react';
import axios from 'axios';

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    await axios.post('http://localhost:5000/api/contact', form, {
      headers: { Authorization: `Bearer ${token}` }
    });
    alert('Contact saved!');
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Contact</h2>
      <input type="text" placeholder="Customer Name" value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })} required />
      <input type="email" placeholder="Customer Email" value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })} required />
      <textarea placeholder="Message" value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })} required />
      <button type="submit">Send</button>
    </form>
  );
}

export default Contact;
