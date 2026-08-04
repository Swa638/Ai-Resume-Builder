function Navbar({ theme, setTheme, activeSection, onNavigate }) {
  return (
    <nav className="navbar">
      <h2>🤖 AI Resume Builder</h2>

      <div className="nav-links">
        <button type="button" className={`nav-btn ${activeSection === "templates" ? "active" : ""}`} onClick={() => onNavigate("templates")}>Templates</button>
        <button type="button" className={`nav-btn ${activeSection === "resumes" ? "active" : ""}`} onClick={() => onNavigate("resumes")}>My Resumes</button>
        <button type="button" className={`nav-btn ${activeSection === "assistant" ? "active" : ""}`} onClick={() => onNavigate("assistant")}>AI Assistant</button>
        <button type="button" className={`nav-btn ${activeSection === "settings" ? "active" : ""}`} onClick={() => onNavigate("settings")}>Settings</button>
        <button
          type="button"
          className="nav-btn"
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        >
          {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;