import { useState } from 'react'

export default function SearchBar({ onSearch }) {
  const [username, setUsername] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!username.trim()) return
    onSearch(username.trim())
  }

  return (
    <form onSubmit={handleSubmit} className="search-form">
      <input
        type="text"
        placeholder="Enter GitHub username..."
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        className="input"
      />
      <button type="submit" className="btn">Search</button>
    </form>
  )
}
