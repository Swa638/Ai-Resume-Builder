import Modern from "../templates/Modern";
import ATS from "../templates/ATS";
import Creative from "../templates/Creative";
import Minimal from "../templates/Minimal";

function ResumePreview({ formData, template, theme }) {
  const templates = {
    modern: <Modern data={formData} />,
    ats: <ATS data={formData} />,
    creative: <Creative data={formData} />,
    minimal: <Minimal data={formData} />,
  };

  return (
    <div className={`resume-preview-shell ${theme}`}>
      <div className="preview-heading">
        <h2>Live Resume Preview</h2>
        <p>Professional, ATS-friendly, and export-ready.</p>
      </div>
      {templates[template] || templates.modern}
    </div>
  );
}

export default ResumePreview;