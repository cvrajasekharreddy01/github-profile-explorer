export default function RepoList({ repos }) {
  return (
    <div className="repos">
      <h3>📂 Repositories</h3>
      <div className="repo-grid">
        {repos.map(repo => (
          <div key={repo.id} className="card repo">
            <div className="repo-left">
              <a href={repo.html_url} target="_blank" rel="noreferrer" className="repo-name">{repo.name}</a>
              {repo.description && <p className="muted">{repo.description}</p>}
            </div>
            <div className="repo-right">
              <div className="muted">⭐ {repo.stargazers_count}</div>
              <div className="muted">🍴 {repo.forks_count}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
