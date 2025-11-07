import './Header.css'

function Header({ contactCount, favoriteCount }) {
  return (
    <header className="header">
      <div className="header-content">
        {/* Logo + short name inside a white rounded card */}
        <div className="logo-card">
          <div className="logo-box">CA</div>
          <div className="app-title">Capp</div>
        </div>

        {/* Counters shown in compact white cards to make them more noticeable */}
        <div className="stats">
          <div className="stat-card">
            <span className="stat-label">Contacts</span>
            <span className="stat-value">{contactCount}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Favorites</span>
            <span className="stat-value">{favoriteCount}</span>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header