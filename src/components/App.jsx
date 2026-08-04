import { useState } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import ResumeForm from "./components/ResumeForm";
import ResumePreview from "./components/ResumePreview";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    summary: "",
    skills: "",
    education: "",
    experience: "",
    projects: "",
    certifications: "",
    photo: null,
  });

  return (
    <>
      <Navbar />

      <div className="main-layout">
        <Sidebar />

        <div className="content">
          <ResumeForm
            formData={formData}
            setFormData={setFormData}
          />
        </div>

        <ResumePreview formData={formData} />
      </div>
    </>
  );
}

export default App;