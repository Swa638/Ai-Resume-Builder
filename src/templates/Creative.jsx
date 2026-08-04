function Creative({ data }) {
  return (
    <div className="resume-paper creative-template">
      <div className="creative-hero">
        {data.photo ? (
          <img src={data.photo} alt="Profile" className="resume-photo" />
        ) : (
          <div className="resume-photo placeholder">Photo</div>
        )}
        <div>
          <h2>{data.name || "Your Name"}</h2>
          <p>{data.summary || "A creative professional ready to make an impact."}</p>
        </div>
      </div>

      {data.skills ? <section className="resume-section"><h3>Skills</h3><p>{data.skills}</p></section> : null}
      {data.education ? <section className="resume-section"><h3>Education</h3><p>{data.education}</p></section> : null}
      {data.experience ? <section className="resume-section"><h3>Experience</h3><p>{data.experience}</p></section> : null}
      {data.projects ? <section className="resume-section"><h3>Projects</h3><p>{data.projects}</p></section> : null}
      {data.certifications ? <section className="resume-section"><h3>Certifications</h3><p>{data.certifications}</p></section> : null}
      {data.languages ? <section className="resume-section"><h3>Languages</h3><p>{data.languages}</p></section> : null}
      {data.interests ? <section className="resume-section"><h3>Interests</h3><p>{data.interests}</p></section> : null}
    </div>
  );
}

export default Creative;
