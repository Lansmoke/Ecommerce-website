import React, { useState } from 'react'

export default function Contact(){
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  function handleChange(e){
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e){
    e.preventDefault()
    // placeholder: no backend. Could wire to email or API later.
    alert('Message received (demo).')
    setForm({ name:'', email:'', message:'' })
  }

  return (
    <div className="container">
      <h1>Contact</h1>
      <p>If you'd like to reach out, please use the form below.</p>

      <form onSubmit={handleSubmit} className="contact-form">
        <label>Name<input name="name" value={form.name} onChange={handleChange} required /></label>
        <label>Email<input name="email" type="email" value={form.email} onChange={handleChange} required /></label>
        <label>Message<textarea name="message" value={form.message} onChange={handleChange} required /></label>
        <button className="btn btn-primary" type="submit">Send Message</button>
      </form>
    </div>
  )
}
