function TemplateSelector({ template, setTemplate }) {
  const options = [
    { value: "modern", label: "Modern Blue" },
    { value: "ats", label: "ATS Friendly" },
    { value: "creative", label: "Creative" },
    { value: "minimal", label: "Minimal" },
  ];

  return (
    <div className="template-selector">
      <span className="template-label">Template</span>
      <div className="template-options">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            className={`template-pill ${template === option.value ? "active" : ""}`}
            onClick={() => setTemplate(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default TemplateSelector;
