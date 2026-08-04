const DEFAULT_BASE_URLS = ["http://localhost:5000", "http://localhost:5001", "http://localhost:5002", "http://localhost:5003", "http://localhost:5004", "http://localhost:5005", "http://localhost:5006"];

const getApiBaseUrl = async () => {
  const configured = import.meta.env.VITE_API_URL?.trim();
  if (configured) {
    return configured.replace(/\/$/, "");
  }

  for (const candidate of DEFAULT_BASE_URLS) {
    try {
      const response = await fetch(`${candidate}/`, { method: "GET" });
      if (response.ok) {
        return candidate;
      }
    } catch {
      // continue checking the next candidate
    }
  }

  return DEFAULT_BASE_URLS[0];
};

export const generateResumeSummary = async (payload) => {
  const API_BASE_URL = await getApiBaseUrl();
  const response = await fetch(`${API_BASE_URL}/api/ai/summary`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Failed to generate summary");
  }

  return data;
};
