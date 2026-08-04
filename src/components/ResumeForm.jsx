import { FaCloudUploadAlt, FaMagic, FaUndo } from "react-icons/fa";

function ResumeForm({
  formData,
  setFormData,
  validationErrors,
  setValidationErrors,
  onSubmit,
  onGenerateSummary,
  isSummaryLoading,
  onReset,
}) {
  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (validationErrors[name]) {
      setValidationErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handlePhotoChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData((prev) => ({ ...prev, photo: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="form-card">
      <div className="form-header">
        <div>
          <p className="eyebrow">Resume Builder</p>
          <h2>Build your professional story</h2>
        </div>
        <p className="form-helper">Every field updates the live preview instantly.</p>
      </div>

      <form className="resume-form" onSubmit={onSubmit}>
        <div className="section-block">
          <div className="section-title">
            <h3>Profile Photo</h3>
            <p>Add a crisp image for a polished first impression.</p>
          </div>

          <div className="upload-box">
            <label className="upload-label">
              <FaCloudUploadAlt />
              <span>Upload profile photo</span>
              <input type="file" accept="image/*" onChange={handlePhotoChange} />
            </label>

            {formData.photo ? (
              <img src={formData.photo} alt="Profile preview" className="upload-preview" />
            ) : (
              <div className="upload-preview placeholder">Preview will appear here</div>
            )}
          </div>
        </div>

        <div className="section-block">
          <div className="section-title">
            <h3>Contact Details</h3>
            <p>Make sure your contact details are accurate and easy to spot.</p>
          </div>

          <div className="field-grid">
            <div className="field">
              <label htmlFor="name">Full Name *</label>
              <input id="name" name="name" value={formData.name} onChange={handleChange} placeholder="Alex Morgan" />
              {validationErrors.name ? <span className="error-message">{validationErrors.name}</span> : null}
            </div>

            <div className="field">
              <label htmlFor="email">Email *</label>
              <input id="email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="alex@email.com" />
              {validationErrors.email ? <span className="error-message">{validationErrors.email}</span> : null}
            </div>

            <div className="field">
              <label htmlFor="phone">Phone *</label>
              <input id="phone" name="phone" value={formData.phone} onChange={handleChange} placeholder="+1 555 0123" />
              {validationErrors.phone ? <span className="error-message">{validationErrors.phone}</span> : null}
            </div>

            <div className="field">
              <label htmlFor="address">Address</label>
              <input id="address" name="address" value={formData.address} onChange={handleChange} placeholder="San Francisco, CA" />
            </div>

            <div className="field">
              <label htmlFor="linkedin">LinkedIn</label>
              <input id="linkedin" name="linkedin" value={formData.linkedin} onChange={handleChange} placeholder="linkedin.com/in/alex" />
            </div>

            <div className="field">
              <label htmlFor="github">GitHub</label>
              <input id="github" name="github" value={formData.github} onChange={handleChange} placeholder="github.com/alex" />
            </div>

            <div className="field">
              <label htmlFor="portfolio">Portfolio</label>
              <input id="portfolio" name="portfolio" value={formData.portfolio} onChange={handleChange} placeholder="alexmorgan.dev" />
            </div>
          </div>
        </div>

        <div className="section-block">
          <div className="section-title">
            <h3>Professional Profile</h3>
            <p>Craft your personal brand and highlight your edge.</p>
          </div>

          <div className="field">
            <label htmlFor="summary">Professional Summary</label>
            <textarea id="summary" name="summary" rows="4" value={formData.summary} onChange={handleChange} placeholder="Senior Frontend Engineer crafting premium digital experiences..." />
          </div>

          <div className="field">
            <label htmlFor="skills">Skills</label>
            <textarea id="skills" name="skills" rows="4" value={formData.skills} onChange={handleChange} placeholder="React, Vite, UX Design, Accessibility" />
          </div>

          <div className="field">
            <label htmlFor="education">Education</label>
            <textarea id="education" name="education" rows="4" value={formData.education} onChange={handleChange} placeholder="B.Sc. Computer Science, 2020" />
          </div>

          <div className="field">
            <label htmlFor="experience">Experience</label>
            <textarea id="experience" name="experience" rows="5" value={formData.experience} onChange={handleChange} placeholder="Product Engineer at Lens Studio • 2021 - Present" />
          </div>

          <div className="field">
            <label htmlFor="projects">Projects</label>
            <textarea id="projects" name="projects" rows="4" value={formData.projects} onChange={handleChange} placeholder="Built a multi-tenant analytics platform" />
          </div>

          <div className="field">
            <label htmlFor="certifications">Certifications</label>
            <textarea id="certifications" name="certifications" rows="3" value={formData.certifications} onChange={handleChange} placeholder="Google UX Design Certificate" />
          </div>

          <div className="field">
            <label htmlFor="languages">Languages</label>
            <textarea id="languages" name="languages" rows="2" value={formData.languages} onChange={handleChange} placeholder="English, Spanish" />
          </div>

          <div className="field">
            <label htmlFor="interests">Interests</label>
            <textarea id="interests" name="interests" rows="2" value={formData.interests} onChange={handleChange} placeholder="Design systems, running, photography" />
          </div>
        </div>

        <div className="action-row">
          <button type="submit" className="primary-btn">Save Resume</button>
          <button type="button" className="secondary-btn" onClick={onGenerateSummary}>
            {isSummaryLoading ? "Generating..." : <><FaMagic /> Generate AI Summary</>}
          </button>
          <button type="button" className="ghost-btn" onClick={onReset}>
            <FaUndo /> Reset Form
          </button>
        </div>
      </form>
    </div>
  );
}

export default ResumeForm;