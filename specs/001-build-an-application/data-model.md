# Data Model Specification

## Core Entities

### User
Primary entity representing a health tracking user.

```typescript
interface User {
  id: string                    // UUID
  email: string                 // Unique, used for auth
  name: string
  passwordHash: string          // Bcrypt hashed
  emailVerified: Date | null
  image: string | null          // Profile picture URL
  createdAt: Date
  updatedAt: Date
  deletedAt: Date | null       // Soft delete support

  // Relations
  documents: Document[]
  symptoms: Symptom[]
  prescriptions: Prescription[]
  doctorVisits: DoctorVisit[]
  conversations: Conversation[]
  healthMemories: HealthMemory[]
}
```

### Document
Represents uploaded medical documents (scans, blood tests, reports).

```typescript
interface Document {
  id: string                    // UUID
  userId: string                // Foreign key to User
  type: DocumentType            // Enum: SCAN, BLOOD_TEST, REPORT, PRESCRIPTION_DOC, OTHER
  title: string
  description: string | null
  fileName: string              // Original file name
  filePath: string              // Secure storage path
  fileSize: number              // Bytes
  mimeType: string              // e.g., application/pdf, image/jpeg
  uploadedAt: Date
  documentDate: Date | null     // When the document was created (not uploaded)
  metadata: JSON                // Flexible metadata storage
  tags: string[]                // Searchable tags
  isProcessed: boolean          // Whether AI has analyzed it
  extractedText: string | null  // OCR/extracted content
  createdAt: Date
  updatedAt: Date
  deletedAt: Date | null

  // Relations
  user: User
}

enum DocumentType {
  SCAN = 'SCAN',
  BLOOD_TEST = 'BLOOD_TEST',
  REPORT = 'REPORT',
  PRESCRIPTION_DOC = 'PRESCRIPTION_DOC',
  OTHER = 'OTHER'
}
```

### Symptom
Tracks user-reported health symptoms.

```typescript
interface Symptom {
  id: string                    // UUID
  userId: string                // Foreign key to User
  description: string           // Symptom description
  severity: SeverityLevel       // Enum: MILD, MODERATE, SEVERE, CRITICAL
  startDate: Date
  endDate: Date | null         // Null if ongoing
  duration: string | null       // e.g., "2 hours", "3 days"
  bodyPart: string | null       // Affected area
  triggers: string[]            // What triggered it
  notes: string | null          // Additional notes
  createdAt: Date
  updatedAt: Date
  deletedAt: Date | null

  // Relations
  user: User
}

enum SeverityLevel {
  MILD = 'MILD',
  MODERATE = 'MODERATE',
  SEVERE = 'SEVERE',
  CRITICAL = 'CRITICAL'
}
```

### Prescription
Medication information and prescriptions.

```typescript
interface Prescription {
  id: string                    // UUID
  userId: string                // Foreign key to User
  medicationName: string
  genericName: string | null
  dosage: string                // e.g., "500mg"
  frequency: string             // e.g., "Twice daily"
  duration: string | null       // e.g., "14 days"
  prescribedBy: string | null   // Doctor name
  prescribedDate: Date
  startDate: Date
  endDate: Date | null
  purpose: string | null        // Why prescribed
  sideEffects: string[]         // Known side effects
  instructions: string | null   // Special instructions
  refillsRemaining: number | null
  isActive: boolean
  createdAt: Date
  updatedAt: Date
  deletedAt: Date | null

  // Relations
  user: User
}
```

### DoctorVisit
Planned or completed medical appointments.

```typescript
interface DoctorVisit {
  id: string                    // UUID
  userId: string                // Foreign key to User
  doctorName: string
  specialization: string | null // e.g., "Cardiologist"
  clinic: string | null         // Clinic/Hospital name
  visitDate: Date
  visitType: VisitType          // Enum: ROUTINE, FOLLOW_UP, EMERGENCY, SPECIALIST
  reason: string                // Visit reason
  symptoms: string[]            // Symptoms to discuss
  questions: string[]           // Questions to ask
  notes: string | null          // Visit notes
  outcome: string | null        // Visit outcome
  followUpDate: Date | null     // Next appointment
  documentIds: string[]         // Related document IDs
  prescriptionIds: string[]     // Prescriptions from visit
  createdAt: Date
  updatedAt: Date
  deletedAt: Date | null

  // Relations
  user: User
}

enum VisitType {
  ROUTINE = 'ROUTINE',
  FOLLOW_UP = 'FOLLOW_UP',
  EMERGENCY = 'EMERGENCY',
  SPECIALIST = 'SPECIALIST'
}
```

### Conversation
Chat sessions with the Health Assistant.

```typescript
interface Conversation {
  id: string                    // UUID
  userId: string                // Foreign key to User
  title: string                 // Auto-generated or user-defined
  startedAt: Date
  lastMessageAt: Date
  messageCount: number
  isActive: boolean
  summary: string | null        // AI-generated summary
  createdAt: Date
  updatedAt: Date
  deletedAt: Date | null

  // Relations
  user: User
  messages: Message[]
  healthMemories: HealthMemory[]
}
```

### Message
Individual messages within conversations.

```typescript
interface Message {
  id: string                    // UUID
  conversationId: string        // Foreign key to Conversation
  role: MessageRole             // Enum: USER, ASSISTANT, SYSTEM
  content: string               // Message content
  model: string | null          // Which AI model was used
  tokens: number | null         // Token count
  documentReferences: string[]  // Referenced document IDs
  symptomReferences: string[]   // Referenced symptom IDs
  timestamp: Date
  createdAt: Date

  // Relations
  conversation: Conversation
}

enum MessageRole {
  USER = 'USER',
  ASSISTANT = 'ASSISTANT',
  SYSTEM = 'SYSTEM'
}
```

### HealthMemory
Important health points to remember across conversations.

```typescript
interface HealthMemory {
  id: string                    // UUID
  userId: string                // Foreign key to User
  conversationId: string | null // Source conversation
  category: MemoryCategory      // Enum: ALLERGY, CONDITION, MEDICATION, PROCEDURE, FAMILY_HISTORY, LIFESTYLE
  content: string               // The important information
  importance: ImportanceLevel   // Enum: LOW, MEDIUM, HIGH, CRITICAL
  extractedDate: Date          // When this was noted
  validUntil: Date | null      // Expiry for temporary conditions
  isActive: boolean
  metadata: JSON                // Additional structured data
  createdAt: Date
  updatedAt: Date

  // Relations
  user: User
  conversation: Conversation | null
}

enum MemoryCategory {
  ALLERGY = 'ALLERGY',
  CONDITION = 'CONDITION',
  MEDICATION = 'MEDICATION',
  PROCEDURE = 'PROCEDURE',
  FAMILY_HISTORY = 'FAMILY_HISTORY',
  LIFESTYLE = 'LIFESTYLE'
}

enum ImportanceLevel {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL'
}
```

### AuditLog
Track all data changes for compliance.

```typescript
interface AuditLog {
  id: string                    // UUID
  userId: string | null         // Who made the change
  action: AuditAction           // Enum: CREATE, READ, UPDATE, DELETE, EXPORT
  entityType: string            // Which entity was affected
  entityId: string              // ID of affected entity
  changes: JSON | null          // What changed (for updates)
  ipAddress: string | null
  userAgent: string | null
  timestamp: Date

  // Relations
  user: User | null
}

enum AuditAction {
  CREATE = 'CREATE',
  READ = 'READ',
  UPDATE = 'UPDATE',
  DELETE = 'DELETE',
  EXPORT = 'EXPORT'
}
```

## Validation Rules

### User
- Email must be valid format and unique
- Password must be 8+ characters with complexity requirements
- Name required, 2-100 characters

### Document
- File size limit: 50MB per file
- Supported formats: PDF, JPEG, PNG, GIF, WEBP
- File path must be secure (no directory traversal)
- Title required, 1-255 characters

### Symptom
- Description required, 10-1000 characters
- Start date cannot be in future
- End date must be after start date if provided
- Severity level required

### Prescription
- Medication name required, 2-255 characters
- Dosage required with valid format
- Frequency required
- Start date required
- End date must be after start date if provided

### DoctorVisit
- Doctor name required, 2-255 characters
- Visit date required
- Reason required, 10-500 characters
- Visit type required

### Conversation
- Title auto-generated if not provided
- Must have at least one message

### Message
- Content required, 1-10000 characters
- Role required
- Must belong to existing conversation

### HealthMemory
- Content required, 10-1000 characters
- Category required
- Importance level required
- Valid until must be future date if provided

## State Transitions

### Document States
```
UPLOADED -> PROCESSING -> PROCESSED
         -> FAILED
PROCESSED -> ARCHIVED
          -> DELETED (soft)
```

### Symptom States
```
ACTIVE (no end date) -> RESOLVED (end date added)
                    -> DELETED (soft)
```

### Prescription States
```
ACTIVE -> COMPLETED (end date reached)
       -> DISCONTINUED (manually ended)
       -> DELETED (soft)
```

### Conversation States
```
ACTIVE -> ARCHIVED (after 30 days inactive)
       -> DELETED (soft)
```

## Database Indexes

### Performance Indexes
- User.email (unique)
- Document.userId + Document.type (composite)
- Document.uploadedAt (for sorting)
- Symptom.userId + Symptom.startDate (composite)
- Prescription.userId + Prescription.isActive (composite)
- DoctorVisit.userId + DoctorVisit.visitDate (composite)
- Conversation.userId + Conversation.lastMessageAt (composite)
- Message.conversationId + Message.timestamp (composite)
- HealthMemory.userId + HealthMemory.isActive (composite)

### Full-Text Search Indexes
- Document.title, Document.description, Document.extractedText
- Symptom.description
- Prescription.medicationName
- Message.content
- HealthMemory.content

## Security Considerations

### Encryption
- User passwords: Bcrypt with cost factor 12
- Document file paths: Encrypted to prevent direct access
- Sensitive medical data: Encrypted at rest in database

### Access Control
- All entities require userId match for access
- Soft deletes preserve audit trail
- File uploads validated for type and size
- SQL injection prevention via parameterized queries

### Data Retention
- Soft deletes with 30-day recovery window
- Audit logs retained indefinitely
- Permanent deletion on user request (GDPR compliance)
- Automated cleanup of orphaned files

## Migration Strategy

### Initial Schema
1. Create all tables with relationships
2. Add indexes for performance
3. Set up triggers for updatedAt timestamps
4. Configure soft delete policies

### Future Migrations
- Version control all schema changes
- Backward compatible migrations when possible
- Data migration scripts for structure changes
- Rollback procedures documented