import { useState } from 'react'
import SearchBar from './components/SearchBar'
import UserProfile from './components/UserProfile'
import RepoList from './components/RepoList'

export default function App() {
  const [userData, setUserData] = useState(null)
  const [repos, setRepos] = useState([])
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const [dark, setDark] = useState(() => {
    try {
      const v = localStorage.getItem('dark-mode')
      return v ? JSON.parse(v) : false
    } catch (e) {
      return false
    }
  })

  const toggleDark = () => {
    setDark(d => {
      localStorage.setItem('dark-mode', JSON.stringify(!d))
      return !d
    })
  }

  const fetchGitHubData = async (username) => {
    try {
      setError(null)
      setUserData(null)
      setRepos([])
      setLoading(true)
      const userResponse = await fetch(`https://api.github.com/users/${username}`)
      if (!userResponse.ok) {
        if (userResponse.status === 404) throw new Error('User not found')
        throw new Error('Failed to fetch user')
      }
      const user = await userResponse.json()

      const repoResponse = await fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`)
      const repoData = await repoResponse.json()

      setUserData(user)
      setRepos(repoData || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={dark ? 'app dark' : 'app'}>
      <header className="header">
        <h1>🔍 GitHub Profile Explorer</h1>
        <div className="header-controls">
          <button onClick={toggleDark} className="btn small">
            {dark ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>
      </header>

      <main className="container">
        <SearchBar onSearch={fetchGitHubData} />
        {loading && <p className="center">Loading…</p>}
        {error && <p className="center error">{error}</p>}
        {userData && <UserProfile user={userData} />}
        {repos && repos.length > 0 && <RepoList repos={repos} />}
      </main>

      <footer className="footer">
        <p>@rajasekhar reddy 2025 all rights reserved</p>
      </footer>
    </div>
  )
}
