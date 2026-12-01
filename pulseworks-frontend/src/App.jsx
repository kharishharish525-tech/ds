import React, { useEffect, useState } from 'react'

const API_URL = '/api/users'
const emptyForm = { name: '', email: '', age: '', role: 'student' }

function App() {
  const [users, setUsers] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch(API_URL)
      .then((response) => {
        if (!response.ok) throw new Error('Could not load users')
        return response.json()
      })
      .then(setUsers)
      .catch((error) => setError(error.message))
      .finally(() => setLoading(false))
  }, [])

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, age: Number(form.age) })
      })
      if (!response.ok) throw new Error('Could not create user')

      const newUser = await response.json()
      setUsers([...users, newUser])
      setForm(emptyForm)
    } catch (error) {
      setError(error.message)
    }
  }

  async function deleteUser(id) {
    setError('')

    try {
      const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
      if (!response.ok) throw new Error('Could not delete user')
      setUsers(users.filter((user) => user._id !== id))
    } catch (error) {
      setError(error.message)
    }
  }

  return (
    <main className="app-shell">
      <header className="navbar">
        <a className="brand" href="/">
          <span className="brand-icon">p</span>
          <span>pulseworks</span>
        </a>
        <span className="nav-label">PEOPLE DIRECTORY</span>
      </header>

      <section className="hero">
        <div>
          <p className="eyebrow">YOUR COMMUNITY, IN ONE PLACE</p>
          <h1>People make<br /><span>the pulse.</span></h1>
          <p className="hero-copy">A simple space to bring your learning community together.</p>
        </div>
        <div className="hero-note">
          <span className="online-dot" />
          <span><strong>{users.length}</strong> {users.length === 1 ? 'member' : 'members'}<br />in your directory</span>
        </div>
      </section>

      <div className="dashboard">
        <form className="card user-form" onSubmit={handleSubmit}>
          <div className="card-heading">
            <span className="heading-icon">+</span>
            <div>
              <h2>Add new user</h2>
              <p>Create a profile for your community.</p>
            </div>
          </div>

          <label htmlFor="name">Full name</label>
          <input id="name" name="name" placeholder="e.g. Alex Morgan" value={form.name} onChange={handleChange} required />

          <label htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" placeholder="alex@example.com" value={form.email} onChange={handleChange} required />

          <div className="form-row">
            <div>
              <label htmlFor="age">Age</label>
              <input id="age" name="age" type="number" min="0" placeholder="e.g. 20" value={form.age} onChange={handleChange} required />
            </div>
            <div>
              <label htmlFor="role">Role</label>
              <select id="role" name="role" value={form.role} onChange={handleChange}>
                <option value="student">Student</option>
              </select>
            </div>
          </div>

          {error && <p className="error-message" role="alert">{error}</p>}
          <button className="submit-button" type="submit">Create user <span>→</span></button>
          <p className="form-footnote">Your community is better with you in it.</p>
        </form>

        <section className="card directory">
          <div className="directory-heading">
            <div>
              <p className="eyebrow">THE PEOPLE</p>
              <h2>All users <span className="count">{users.length}</span></h2>
            </div>
            <span className="sparkle" aria-hidden="true">✳</span>
          </div>

          {loading ? <p className="empty-message">Loading users...</p> : users.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon">✳</span>
              <h3>Your directory starts here</h3>
              <p>Add your first user with the form.</p>
            </div>
          ) : (
            <ul className="user-list">
              {users.map((user) => (
                <li className="user-row" key={user._id}>
                  <span className="avatar">{user.name.charAt(0).toUpperCase()}</span>
                  <div className="user-info">
                    <strong>{user.name}</strong>
                    <span>{user.email}</span>
                  </div>
                  <div className="user-meta">
                    <span className="role-tag">{user.role || 'student'}</span>
                    <span className="age">{user.age} yrs</span>
                  </div>
                  <button className="delete-button" type="button" onClick={() => deleteUser(user._id)} aria-label={`Delete ${user.name}`}>×</button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
      <footer>GROW TOGETHER. LEARN TOGETHER.</footer>
    </main>
  )
}

export default App
