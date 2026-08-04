function Modern({ data }) {
  const sections = [
    { title: "Professional Summary", value: data.summary },
    { title: "Skills", value: data.skills },
    { title: "Education", value: data.education },
    { title: "Experience", value: data.experience },
    { title: "Projects", value: data.projects },
    { title: "Certifications", value: data.certifications },
    { title: "Languages", value: data.languages },
    { title: "Interests", value: data.interests },
  ];

  return (
    <div className="resume-paper modern-template">
      <div className="resume-topbar" />
      <div className="resume-header-row">
        <div className="resume-identity">
          {data.photo ? (
            <img src={data.photo} alt="Profile" className="resume-photo" />
          ) : (
            <div className="resume-photo placeholder">Photo</div>
          )}
          <div>
            <h2>{data.name || "Your Name"}</h2>
            <p>{data.email || "your@email.com"}</p>
            <p>{data.phone || "+1 234 567 890"}</p>
            <p>{data.address || "City, Country"}</p>
          </div>
        </div>
        <div className="resume-links">
          {data.linkedin ? <span>LinkedIn: {data.linkedin}</span> : null}
          {data.github ? <span>GitHub: {data.github}</span> : null}
          {data.portfolio ? <span>Portfolio: {data.portfolio}</span> : null}
        </div>
      </div>

      {sections.map((section) => (
        section.value ? (
          <section key={section.title} className="resume-section">
            <h3>{section.title}</h3>
            <p>{section.value}</p>
          </section>
        ) : null
      ))}
    </div>
  );
}

export default Modern;
