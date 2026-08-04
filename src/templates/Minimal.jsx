function Minimal({ data }) {
  return (
    <div className="resume-paper minimal-template">
      <div className="minimal-header">
        {data.photo ? (
          <img src={data.photo} alt="Profile" className="resume-photo" />
        ) : (
          <div className="resume-photo placeholder">Photo</div>
        )}
        <div>
          <h2>{data.name || "Your Name"}</h2>
          <p>{data.email || "your@email.com"}</p>
          <p>{data.phone || "+1 234 567 890"}</p>
        </div>
      </div>

      <section className="resume-section">
        <h3>Summary</h3>
        <p>{data.summary || "A concise professional summary will appear here."}</p>
      </section>
      <section className="resume-section"><h3>Skills</h3><p>{data.skills}</p></section>
      <section className="resume-section"><h3>Education</h3><p>{data.education}</p></section>
      <section className="resume-section"><h3>Experience</h3><p>{data.experience}</p></section>
    </div>
  );
}

export default Minimal;
