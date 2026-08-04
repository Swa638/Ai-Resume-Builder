import { useEffect, useRef, useState } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import ResumeForm from "./components/ResumeForm";
import ResumePreview from "./components/ResumePreview";
import TemplateSelector from "./components/TemplateSelector";
import { generateResumeSummary } from "./services/gemini";
import { saveResumeToBackend } from "./services/api";
import { downloadResumePdf } from "./utils/pdfGenerator";
import "./App.css";

const initialFormData = {
  name: "",
  email: "",
  phone: "",
  address: "",
  linkedin: "",
  github: "",
  portfolio: "",
  summary: "",
  skills: "",
  education: "",
  experience: "",
  projects: "",
  certifications: "",
  languages: "",
  interests: "",
  photo: "",
};

function App() {
  const [formData, setFormData] = useState(initialFormData);
  const [template, setTemplate] = useState("modern");
  const [theme, setTheme] = useState("light");
  const [validationErrors, setValidationErrors] = useState({});
  const [toast, setToast] = useState(null);
  const [isSummaryLoading, setIsSummaryLoading] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [savedResumes, setSavedResumes] = useState([]);
  const previewRef = useRef(null);

  useEffect(() => {
    try {
      const savedData = JSON.parse(localStorage.getItem("resume-builder-data") || "null");
      if (savedData) {
        setFormData({ ...initialFormData, ...savedData });
      }

      const savedTheme = localStorage.getItem("resume-builder-theme");
      if (savedTheme) {
        setTheme(savedTheme);
      }

      const savedTemplate = localStorage.getItem("resume-builder-template");
      if (savedTemplate) {
        setTemplate(savedTemplate);
      }

      const savedResumesData = JSON.parse(localStorage.getItem("resume-builder-resumes") || "[]");
      if (Array.isArray(savedResumesData)) {
        setSavedResumes(savedResumesData);
      }
    } catch (error) {
      console.error("Unable to load saved resume", error);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("resume-builder-data", JSON.stringify(formData));
  }, [formData]);

  useEffect(() => {
    localStorage.setItem("resume-builder-theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("resume-builder-template", template);
  }, [template]);

  useEffect(() => {
    localStorage.setItem("resume-builder-resumes", JSON.stringify(savedResumes));
  }, [savedResumes]);

  useEffect(() => {
    if (!toast) {
      return undefined;
    }

    const timer = window.setTimeout(() => setToast(null), 2200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = (message, type = "info") => {
    setToast({ message, type });
  };

  const validateForm = (data) => {
    const errors = {};

    if (!data.name.trim()) {
      errors.name = "Full name is required.";
    }

    if (!data.email.trim()) {
      errors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      errors.email = "Enter a valid email address.";
    }

    if (!data.phone.trim()) {
      errors.phone = "Phone number is required.";
    }

    return errors;
  };

  const persistResumeSnapshot = (resumeData, selectedTemplate) => {
    const snapshot = {
      id: `${Date.now()}`,
      title: resumeData.name?.trim() || "Untitled Resume",
      createdAt: new Date().toLocaleString(),
      template: selectedTemplate,
      data: { ...resumeData, template: selectedTemplate },
    };

    setSavedResumes((prev) => [snapshot, ...prev].slice(0, 6));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const errors = validateForm(formData);
    setValidationErrors(errors);

    if (Object.keys(errors).length) {
      showToast("Please complete the required fields before saving.", "error");
      return;
    }

    try {
      const result = await saveResumeToBackend(formData, template);
      persistResumeSnapshot(formData, template);
      showToast(result?.message || "Resume saved to the backend and stored locally.", "success");
    } catch (error) {
      persistResumeSnapshot(formData, template);
      showToast(error.message || "Unable to save resume to the backend right now. Your draft was still stored locally.", "error");
    }
  };

  const handleGenerateSummary = async () => {
    try {
      setIsSummaryLoading(true);
      const result = await generateResumeSummary({
        skills: formData.skills,
        education: formData.education,
        experience: formData.experience,
        projects: formData.projects,
      });

      const generatedSummary = result?.data?.summary || result?.summary;

      if (generatedSummary) {
        setFormData((prev) => ({ ...prev, summary: generatedSummary }));
        showToast("AI summary generated successfully.", "success");
      } else {
        setFormData((prev) => ({ ...prev, summary: prev.summary || "A results-driven professional with strong communication, execution, and collaboration skills." }));
        showToast(result?.message || "Unable to generate summary right now. A fallback summary was applied.", "error");
      }
    } catch (error) {
      showToast("AI summary generation failed. Please try again.", "error");
    } finally {
      setIsSummaryLoading(false);
    }
  };

  const handleDownloadPdf = async () => {
    try {
      setIsDownloading(true);
      await downloadResumePdf(previewRef.current, `${formData.name || "resume"}-resume.pdf`);
      showToast("PDF downloaded successfully.", "success");
    } catch (error) {
      showToast("PDF export failed. Please try again.", "error");
    } finally {
      setIsDownloading(false);
    }
  };

  const handleReset = () => {
    setFormData(initialFormData);
    setValidationErrors({});
    setActiveSection("home");
    showToast("Form reset successfully.", "info");
  };

  const handlePrint = () => {
    window.print();
  };

  const handleLoadResume = (resume) => {
    const restoredData = { ...initialFormData, ...resume.data };
    delete restoredData.template;
    setFormData(restoredData);
    setTemplate(resume.template || "modern");
    setActiveSection("home");
    showToast("Resume loaded into the editor.", "success");
  };

  const renderMainContent = () => {
    if (activeSection === "templates") {
      return (
        <div className="section-panel">
          <div className="section-panel-header">
            <div>
              <p className="eyebrow">Templates</p>
              <h2>Pick a resume style that fits your career story</h2>
            </div>
            <p className="section-subtitle">Switch layouts instantly and keep the content live.</p>
          </div>

          <div className="feature-grid">
            {[
              { key: "modern", title: "Modern", description: "Polished and contemporary with a premium finish." },
              { key: "ats", title: "ATS", description: "Clean and structured for recruiter screening tools." },
              { key: "creative", title: "Creative", description: "Bold and expressive for design-forward roles." },
              { key: "minimal", title: "Minimal", description: "Refined and concise for a calm, professional look." },
            ].map((item) => (
              <button
                key={item.key}
                type="button"
                className={`feature-card ${template === item.key ? "active" : ""}`}
                onClick={() => setTemplate(item.key)}
              >
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </button>
            ))}
          </div>
        </div>
      );
    }

    if (activeSection === "resumes") {
      return (
        <div className="section-panel">
          <div className="section-panel-header">
            <div>
              <p className="eyebrow">My Resumes</p>
              <h2>Resume snapshots you can reopen anytime</h2>
            </div>
            <p className="section-subtitle">Your latest saved resumes appear here automatically.</p>
          </div>

          {savedResumes.length ? (
            <div className="resume-list">
              {savedResumes.map((resume) => (
                <article key={resume.id} className="resume-card">
                  <div>
                    <h3>{resume.title}</h3>
                    <p>{resume.createdAt}</p>
                  </div>
                  <div className="resume-card-actions">
                    <span className="tag">{resume.template || "modern"}</span>
                    <button type="button" className="secondary-btn" onClick={() => handleLoadResume(resume)}>
                      Load
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>No resumes saved yet</h3>
              <p>Save your current resume to keep a personal library of versions.</p>
            </div>
          )}
        </div>
      );
    }

    if (activeSection === "assistant") {
      return (
        <div className="section-panel">
          <div className="section-panel-header">
            <div>
              <p className="eyebrow">AI Assistant</p>
              <h2>Let the assistant polish your summary</h2>
            </div>
            <p className="section-subtitle">Generate a smarter professional summary in one click.</p>
          </div>

          <div className="assistant-grid">
            <div className="info-card">
              <h3>What it does</h3>
              <p>It turns your skills, education, experience, and projects into a concise ATS-ready summary.</p>
              <button type="button" className="primary-btn" onClick={handleGenerateSummary}>
                {isSummaryLoading ? "Generating..." : "Generate AI Summary"}
              </button>
            </div>

            <div className="info-card">
              <h3>Quick tips</h3>
              <ul>
                <li>Add measurable achievements for stronger results.</li>
                <li>Keep your summary focused on the role you want.</li>
                <li>Review the generated text before exporting.</li>
              </ul>
            </div>
          </div>
        </div>
      );
    }

    if (activeSection === "settings") {
      return (
        <div className="section-panel">
          <div className="section-panel-header">
            <div>
              <p className="eyebrow">Settings</p>
              <h2>Customize your builder workflow</h2>
            </div>
            <p className="section-subtitle">Tweak the experience to match your preference.</p>
          </div>

          <div className="assistant-grid">
            <div className="info-card">
              <h3>Theme</h3>
              <p>Switch between light and dark mode instantly.</p>
              <button type="button" className="secondary-btn" onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
                {theme === "light" ? "Switch to Dark" : "Switch to Light"}
              </button>
            </div>

            <div className="info-card">
              <h3>Quick actions</h3>
              <div className="setting-stack">
                <button type="button" className="secondary-btn" onClick={() => setActiveSection("templates")}>Open Templates</button>
                <button type="button" className="secondary-btn" onClick={handleReset}>Reset Builder</button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return (
      <>
        <div className="builder-header">
          <div>
            <p className="eyebrow">Premium AI Resume Builder</p>
            <h1>Design a polished resume in minutes</h1>
          </div>
          <TemplateSelector template={template} setTemplate={setTemplate} />
        </div>

        <ResumeForm
          formData={formData}
          setFormData={setFormData}
          validationErrors={validationErrors}
          setValidationErrors={setValidationErrors}
          onSubmit={handleSubmit}
          onGenerateSummary={handleGenerateSummary}
          isSummaryLoading={isSummaryLoading}
          onReset={handleReset}
        />
      </>
    );
  };

  return (
    <div className={`app-shell ${theme}`}>
      <Navbar theme={theme} setTheme={setTheme} activeSection={activeSection} onNavigate={setActiveSection} />

      <div className="main-layout">
        <Sidebar activeSection={activeSection} onNavigate={setActiveSection} />

        <div className="builder-shell">
          {renderMainContent()}
        </div>

        <div className="preview-panel">
          <div className="preview-actions">
            <button type="button" className="action-btn" onClick={handleDownloadPdf}>
              {isDownloading ? "Preparing PDF..." : "Download PDF"}
            </button>
            <button type="button" className="action-btn secondary" onClick={handlePrint}>
              Print Resume
            </button>
          </div>

          <div ref={previewRef}>
            <ResumePreview formData={formData} template={template} theme={theme} />
          </div>
        </div>
      </div>

      {toast ? (
        <div className={`toast ${toast.type || "info"}`}>
          {toast.message}
        </div>
      ) : null}

      {(isSummaryLoading || isDownloading) && (
        <div className="loading-overlay">
          <div className="spinner" />
        </div>
      )}
    </div>
  );
}

export default App;
