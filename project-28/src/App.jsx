
import { useState } from 'react'
import axios from 'axios'
import './App.css' 

function App() {
  const [username, setUsername] = useState('')
  const [userData, setUserData] = useState(null)
  const [repos, setRepos] = useState([])
  const [error, setError] = useState(null)

  const API_URL = 'https://api.github.com/users/'

  const fetchUser = async (username) => {
    try {
      setError(null)
      setUserData(null)
      setRepos([])

      const userRes = await axios.get(`${API_URL}${username}`)
      setUserData(userRes.data)

      const repoRes = await axios.get(`${API_URL}${username}/repos?sort=created`)
      setRepos(repoRes.data.slice(0, 5))
    } catch (err) {
      if (err.response && err.response.status === 404) {
        setError('No profile with this username')
      } else {
        setError('Problem fetching data')
      }
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (username.trim()) {
      fetchUser(username.trim())
      setUsername('')
    }
  }

  return (
    <>
      <form className="user-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Search a Github User"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
      </form>

      <main>
        {error && <div className="card"><h1>{error}</h1></div>}

        {userData && (
          <div className="card">
            <div>
              <img src={userData.avatar_url} alt={userData.name} className="avatar" />
            </div>
            <div className="user-info">
              <h2>{userData.name || userData.login}</h2>
              {userData.bio && <p>{userData.bio}</p>}
              <ul>
                <li>{userData.followers} <strong>Followers</strong></li>
                <li>{userData.following} <strong>Following</strong></li>
                <li>{userData.public_repos} <strong>Repos</strong></li>
              </ul>
              <div id="repos">
                {repos.map(repo => (
                  <a key={repo.id} className="repo" href={repo.html_url} target="_blank" rel="noopener noreferrer">
                    {repo.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </>
  )
}

export default App
