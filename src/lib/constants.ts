// Application constants

export const APP_NAME = "Health AI"
export const APP_DESCRIPTION = "Personal Health Tracking & Medical Assistant"

// File upload limits
export const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10MB
export const ALLOWED_FILE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/pdf",
  "text/plain",
  "text/csv",
]

export const ALLOWED_FILE_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".pdf", ".txt", ".csv"]

// Pagination defaults
export const DEFAULT_PAGE_SIZE = 20
export const MAX_PAGE_SIZE = 100

// Date formats
export const DATE_FORMAT = "yyyy-MM-dd"
export const DATETIME_FORMAT = "yyyy-MM-dd HH:mm"
export const DISPLAY_DATE_FORMAT = "MMM dd, yyyy"
export const DISPLAY_DATETIME_FORMAT = "MMM dd, yyyy 'at' h:mm a"

// Validation limits
export const MIN_PASSWORD_LENGTH = 8
export const MAX_SYMPTOM_NAME_LENGTH = 100
export const MAX_MEDICATION_NAME_LENGTH = 100
export const MAX_DOCTOR_NAME_LENGTH = 100
export const MAX_NOTES_LENGTH = 2000
export const MAX_CHAT_MESSAGE_LENGTH = 4000

// Severity levels
export const SEVERITY_LEVELS = [
  { value: 1, label: "Very Mild", color: "bg-green-100 text-green-800" },
  { value: 2, label: "Mild", color: "bg-green-200 text-green-800" },
  { value: 3, label: "Moderate", color: "bg-yellow-100 text-yellow-800" },
  { value: 4, label: "Moderate+", color: "bg-yellow-200 text-yellow-800" },
  { value: 5, label: "Significant", color: "bg-orange-100 text-orange-800" },
  { value: 6, label: "Severe", color: "bg-orange-200 text-orange-800" },
  { value: 7, label: "Very Severe", color: "bg-red-100 text-red-800" },
  { value: 8, label: "Extreme", color: "bg-red-200 text-red-800" },
  { value: 9, label: "Critical", color: "bg-red-300 text-red-900" },
  { value: 10, label: "Emergency", color: "bg-red-400 text-red-900" },
]

// Document types
export const DOCUMENT_TYPES = [
  { value: "LAB_RESULT", label: "Lab Result" },
  { value: "PRESCRIPTION", label: "Prescription" },
  { value: "IMAGING", label: "Medical Imaging" },
  { value: "VACCINATION", label: "Vaccination Record" },
  { value: "INSURANCE", label: "Insurance Document" },
  { value: "OTHER", label: "Other" },
]

// Health memory types
export const HEALTH_MEMORY_TYPES = [
  { value: "CONDITION", label: "Medical Condition" },
  { value: "MEDICATION", label: "Medication" },
  { value: "ALLERGY", label: "Allergy" },
  { value: "PROCEDURE", label: "Medical Procedure" },
  { value: "FAMILY_HISTORY", label: "Family History" },
  { value: "LIFESTYLE", label: "Lifestyle Factor" },
  { value: "VACCINATION", label: "Vaccination" },
  { value: "OTHER", label: "Other" },
]

// AI Models
export const AI_MODELS = [
  { value: "gpt-4", label: "GPT-4", provider: "openai" },
  { value: "gpt-3.5-turbo", label: "GPT-3.5 Turbo", provider: "openai" },
  { value: "claude-3-sonnet", label: "Claude 3 Sonnet", provider: "anthropic" },
  { value: "claude-3-haiku", label: "Claude 3 Haiku", provider: "anthropic" },
  { value: "gemini-pro", label: "Gemini Pro", provider: "google" },
]

// Common medication frequencies
export const MEDICATION_FREQUENCIES = [
  "Once daily",
  "Twice daily",
  "Three times daily",
  "Four times daily",
  "Every 4 hours",
  "Every 6 hours",
  "Every 8 hours",
  "Every 12 hours",
  "As needed",
  "Weekly",
  "Monthly",
  "Other",
]

// Common medical specialties
export const MEDICAL_SPECIALTIES = [
  "General Practice",
  "Internal Medicine",
  "Cardiology",
  "Dermatology",
  "Endocrinology",
  "Gastroenterology",
  "Neurology",
  "Oncology",
  "Orthopedics",
  "Psychiatry",
  "Psychology",
  "Pulmonology",
  "Radiology",
  "Urology",
  "Emergency Medicine",
  "Other",
]

// Export formats
export const EXPORT_FORMATS = [
  { value: "pdf", label: "PDF Report" },
  { value: "json", label: "JSON Data" },
]

// Navigation items
export const DASHBOARD_NAV_ITEMS = [
  {
    title: "Overview",
    href: "/dashboard",
    icon: "LayoutDashboard",
  },
  {
    title: "Symptoms",
    href: "/dashboard/symptoms",
    icon: "Activity",
  },
  {
    title: "Prescriptions",
    href: "/dashboard/prescriptions",
    icon: "Pill",
  },
  {
    title: "Doctor Visits",
    href: "/dashboard/visits",
    icon: "Calendar",
  },
  {
    title: "Documents",
    href: "/dashboard/documents",
    icon: "FileText",
  },
  {
    title: "AI Assistant",
    href: "/dashboard/chat",
    icon: "MessageCircle",
  },
  {
    title: "Health Memory",
    href: "/dashboard/memory",
    icon: "Brain",
  },
  {
    title: "Export Data",
    href: "/dashboard/export",
    icon: "Download",
  },
]

// API Endpoints
export const API_ENDPOINTS = {
  AUTH: {
    REGISTER: "/api/auth/register",
    LOGIN: "/api/auth/login",
    LOGOUT: "/api/auth/logout",
  },
  DOCUMENTS: "/api/documents",
  SYMPTOMS: "/api/symptoms",
  PRESCRIPTIONS: "/api/prescriptions",
  DOCTOR_VISITS: "/api/doctor-visits",
  CHAT: "/api/chat",
  EXPORT: "/api/export",
  SEARCH: "/api/search",
  HEALTH_MEMORY: "/api/health-memory",
  AUDIT_LOGS: "/api/audit-logs",
}

// Error messages
export const ERROR_MESSAGES = {
  UNAUTHORIZED: "You must be logged in to access this resource",
  FORBIDDEN: "You don't have permission to access this resource",
  NOT_FOUND: "The requested resource was not found",
  VALIDATION_ERROR: "Please check your input and try again",
  SERVER_ERROR: "An unexpected error occurred. Please try again later",
  FILE_TOO_LARGE: `File size must be less than ${MAX_FILE_SIZE / (1024 * 1024)}MB`,
  INVALID_FILE_TYPE: "File type not supported",
  NETWORK_ERROR: "Network error. Please check your connection and try again",
}

// Success messages
export const SUCCESS_MESSAGES = {
  CREATED: "Created successfully",
  UPDATED: "Updated successfully",
  DELETED: "Deleted successfully",
  UPLOADED: "File uploaded successfully",
  EXPORTED: "Data exported successfully",
  LOGGED_IN: "Logged in successfully",
  LOGGED_OUT: "Logged out successfully",
  REGISTERED: "Account created successfully",
}