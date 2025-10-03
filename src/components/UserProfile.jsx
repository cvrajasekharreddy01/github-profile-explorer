export default function UserProfile({ user }) {
  return (
    <div className="card profile">
      <div className="profile-left">
        <img src={user.avatar_url} alt={user.login} className="avatar" />
        <a href={user.html_url} target="_blank" rel="noreferrer" className="link">View on GitHub</a>
      </div>
      <div className="profile-right">
        <h2>{user.name || user.login}</h2>
        {user.bio && <p className="muted">{user.bio}</p>}
        <div className="meta">
          <span>👥 {user.followers} followers</span>
          <span>👤 {user.following} following</span>
          <span>📂 {user.public_repos} repos</span>
        </div>
        {user.location && <p className="muted">📍 {user.location}</p>}
        {user.blog && <a className="muted link" href={user.blog.startsWith('http') ? user.blog : '//' + user.blog} target="_blank" rel="noreferrer">🔗 {user.blog}</a>}
      </div>
    </div>
  )
}
