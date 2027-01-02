export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const API_ENDPOINTS = {
    PROJECTS: `${API_BASE_URL}/projects`,
    EXPERIENCE: `${API_BASE_URL}/experiences`,
    OPTIONS: `${API_BASE_URL}/options`,
    SKILLS: `${API_BASE_URL}/skills`,
    STORAGE: `${API_BASE_URL.replace('/api', '')}/storage/`,
};