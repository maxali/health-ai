// Core types for the health tracking application

export interface User {
  id: string
  email: string
  name?: string
  createdAt: Date
  updatedAt: Date
}

export interface Document {
  id: string
  userId: string
  title: string
  description?: string
  type: DocumentType
  filePath: string
  fileSize: number
  mimeType: string
  uploadedAt: Date
  metadata?: Record<string, unknown>
}

export interface Symptom {
  id: string
  userId: string
  name: string
  description?: string
  severity: number // 1-10 scale
  startDate: Date
  endDate?: Date
  notes?: string
  tags: string[]
  createdAt: Date
  updatedAt: Date
}

export interface Prescription {
  id: string
  userId: string
  medication: string
  dosage: string
  frequency: string
  startDate: Date
  endDate?: Date
  prescribedBy?: string
  notes?: string
  reminders: boolean
  active: boolean
  createdAt: Date
  updatedAt: Date
}

export interface DoctorVisit {
  id: string
  userId: string
  doctorName: string
  specialty?: string
  visitDate: Date
  reason: string
  diagnosis?: string
  treatment?: string
  notes?: string
  followUpDate?: Date
  createdAt: Date
  updatedAt: Date
}

export interface ChatSession {
  id: string
  userId: string
  title?: string
  model: string
  createdAt: Date
  updatedAt: Date
  messages: ChatMessage[]
}

export interface ChatMessage {
  id: string
  sessionId: string
  role: MessageRole
  content: string
  metadata?: Record<string, unknown>
  createdAt: Date
}

export interface HealthMemory {
  id: string
  userId: string
  type: HealthMemoryType
  title: string
  content: string
  relevantDates: Date[]
  tags: string[]
  confidence: number // 0-1 scale
  source: string // "user", "document", "chat", "import"
  createdAt: Date
  updatedAt: Date
}

export interface AuditLog {
  id: string
  userId: string
  action: string
  resource: string
  resourceId?: string
  metadata?: Record<string, unknown>
  ipAddress?: string
  userAgent?: string
  createdAt: Date
}

// Enums
export enum DocumentType {
  LAB_RESULT = "LAB_RESULT",
  PRESCRIPTION = "PRESCRIPTION",
  IMAGING = "IMAGING",
  VACCINATION = "VACCINATION",
  INSURANCE = "INSURANCE",
  OTHER = "OTHER"
}

export enum MessageRole {
  USER = "USER",
  ASSISTANT = "ASSISTANT",
  SYSTEM = "SYSTEM"
}

export enum HealthMemoryType {
  CONDITION = "CONDITION",
  MEDICATION = "MEDICATION",
  ALLERGY = "ALLERGY",
  PROCEDURE = "PROCEDURE",
  FAMILY_HISTORY = "FAMILY_HISTORY",
  LIFESTYLE = "LIFESTYLE",
  VACCINATION = "VACCINATION",
  OTHER = "OTHER"
}

// API Response types
export interface ApiResponse<T = unknown> {
  data?: T
  error?: string
  message?: string
  success: boolean
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

// Form types
export interface LoginForm {
  email: string
  password: string
}

export interface RegisterForm {
  email: string
  password: string
  confirmPassword: string
  name?: string
}

export interface SymptomForm {
  name: string
  description?: string
  severity: number
  startDate: string
  endDate?: string
  notes?: string
  tags: string[]
}

export interface PrescriptionForm {
  medication: string
  dosage: string
  frequency: string
  startDate: string
  endDate?: string
  prescribedBy?: string
  notes?: string
  reminders: boolean
}

export interface DoctorVisitForm {
  doctorName: string
  specialty?: string
  visitDate: string
  reason: string
  diagnosis?: string
  treatment?: string
  notes?: string
  followUpDate?: string
}

// Export/Import types
export interface ExportOptions {
  format: "pdf" | "json"
  dateRange?: {
    start: Date
    end: Date
  }
  includeDocuments: boolean
  includeSymptoms: boolean
  includePrescriptions: boolean
  includeDoctorVisits: boolean
  includeChatHistory: boolean
}

export interface ImportResult {
  imported: number
  errors: string[]
  warnings: string[]
}

// AI Chat types
export interface ChatRequest {
  message: string
  sessionId?: string
  context?: {
    includeRecentSymptoms?: boolean
    includeRecentPrescriptions?: boolean
    includeRecentVisits?: boolean
    includeRecentDocuments?: boolean
  }
}

export interface ChatResponse {
  message: string
  sessionId: string
  suggestions?: string[]
  followUpQuestions?: string[]
  relevantMemories?: HealthMemory[]
}