import {
  FaHome,
  FaFileAlt,
  FaFolderOpen,
  FaRobot,
  FaCog
} from "react-icons/fa";

function Sidebar({ activeSection, onNavigate }) {
  const items = [
    { key: "home", label: "Home", icon: <FaHome /> },
    { key: "templates", label: "Templates", icon: <FaFileAlt /> },
    { key: "resumes", label: "My Resumes", icon: <FaFolderOpen /> },
    { key: "assistant", label: "AI Assistant", icon: <FaRobot /> },
    { key: "settings", label: "Settings", icon: <FaCog /> },
  ];

  return (
    <aside className="sidebar">
      <h2 className="logo">🤖 AI Resume</h2>

      <ul>
        {items.map((item) => (
          <li key={item.key}>
            <button
              type="button"
              className={`sidebar-btn ${activeSection === item.key ? "active" : ""}`}
              onClick={() => onNavigate(item.key)}
            >
              {item.icon} {item.label}
            </button>
          </li>
        ))}
      </ul>

      <div className="sidebar-card">
        <h3>✨ AI Builder</h3>

        <p>
          Build professional resumes in minutes using AI.
        </p>
      </div>
    </aside>
  );
}

export default Sidebar;