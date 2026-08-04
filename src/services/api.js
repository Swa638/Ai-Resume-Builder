const DEFAULT_BASE_URLS = ["http://localhost:5000", "http://localhost:5001", "http://localhost:5002", "http://localhost:5003", "http://localhost:5004", "http://localhost:5005", "http://localhost:5006"];

const getConfiguredBaseUrl = () => import.meta.env.VITE_API_URL?.trim();

const testBaseUrl = async (baseUrl) => {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 350);

  try {
    const response = await fetch(`${baseUrl}/`, { method: "GET", signal: controller.signal });
    return response.ok;
  } catch {
    return false;
  } finally {
    window.clearTimeout(timeout);
  }
};

const getApiBaseUrl = async () => {
  const configured = getConfiguredBaseUrl();
  if (configured) {
    return configured.replace(/\/$/, "");
  }

  for (const candidate of DEFAULT_BASE_URLS) {
    if (await testBaseUrl(candidate)) {
      return candidate;
    }
  }

  return DEFAULT_BASE_URLS[0];
};

const buildUrl = (path, baseUrl) => {
  const normalizedBase = baseUrl.replace(/\/$/, "");
  return `${normalizedBase}${path.startsWith("/") ? path : `/${path}`}`;
};

export const apiRequest = async (path, options = {}) => {
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  if (options.token) {
    headers.Authorization = `Bearer ${options.token}`;
  }

  const baseUrl = await getApiBaseUrl();
  const response = await fetch(buildUrl(path, baseUrl), {
    method: options.method || "GET",
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data?.message || "Request failed");
  }

  return data;
};

export const ensureAuthenticated = async () => {
  const existingToken = localStorage.getItem("resume-builder-token");
  if (existingToken) {
    return existingToken;
  }

  const demoPayload = {
    name: "Demo User",
    email: "demo@resume.app",
    password: "demo12345",
  };

  const result = await apiRequest("/api/auth/register", {
    method: "POST",
    body: demoPayload,
  });

  const token = result?.data?.token;
  if (token) {
    localStorage.setItem("resume-builder-token", token);
    return token;
  }

  throw new Error("Authentication unavailable");
};

export const saveResumeToBackend = async (formData, template) => {
  const token = await ensureAuthenticated();
  const payload = {
    fullName: formData.name,
    email: formData.email,
    phone: formData.phone,
    address: formData.address,
    linkedin: formData.linkedin,
    github: formData.github,
    portfolio: formData.portfolio,
    summary: formData.summary,
    skills: formData.skills,
    education: formData.education,
    experience: formData.experience,
    projects: formData.projects,
    certifications: formData.certifications,
    languages: formData.languages,
    interests: formData.interests,
    template,
    photo: formData.photo || "",
  };

  return apiRequest("/api/resume", {
    method: "POST",
    body: payload,
    token,
  });
};
