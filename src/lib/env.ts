import { z } from "zod"

const envSchema = z.object({
  // Database
  DATABASE_URL: z
    .string()
    .url("DATABASE_URL must be a valid PostgreSQL connection string")
    .startsWith("postgresql://", "DATABASE_URL must be a PostgreSQL connection string"),

  // NextAuth
  NEXTAUTH_SECRET: z
    .string()
    .min(32, "NEXTAUTH_SECRET must be at least 32 characters long")
    .describe("Secret for NextAuth.js JWT encryption"),

  NEXTAUTH_URL: z
    .string()
    .url("NEXTAUTH_URL must be a valid URL")
    .optional()
    .describe("Canonical URL of your site for NextAuth.js"),

  // AI Models - At least one is required
  OPENAI_API_KEY: z
    .string()
    .startsWith("sk-", "OPENAI_API_KEY must start with 'sk-'")
    .optional()
    .describe("OpenAI API key for GPT models"),

  ANTHROPIC_API_KEY: z
    .string()
    .startsWith("sk-ant-", "ANTHROPIC_API_KEY must start with 'sk-ant-'")
    .optional()
    .describe("Anthropic API key for Claude models"),

  GOOGLE_AI_API_KEY: z
    .string()
    .optional()
    .describe("Google AI API key for Gemini models"),

  // File Storage
  STORAGE_PATH: z
    .string()
    .default("./uploads")
    .describe("Local path for file storage (ensure proper permissions)"),

  STORAGE_MAX_FILE_SIZE: z
    .string()
    .transform((val) => parseInt(val, 10))
    .pipe(z.number().min(1).max(100))
    .default("10")
    .describe("Maximum file size in MB (1-100)"),

  // App Configuration
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development")
    .describe("Application environment"),

  PORT: z
    .string()
    .transform((val) => parseInt(val, 10))
    .pipe(z.number().min(1000).max(65535))
    .default("3000")
    .describe("Server port number"),

  // Security & Compliance
  ENABLE_AUDIT_LOGGING: z
    .string()
    .transform((val) => val === "true")
    .pipe(z.boolean())
    .default("true")
    .describe("Enable audit logging for compliance"),

  DATA_RETENTION_DAYS: z
    .string()
    .transform((val) => parseInt(val, 10))
    .pipe(z.number().min(30).max(2555)) // 7 years max
    .default("2555")
    .describe("Data retention period in days (30-2555)"),

  // Email (optional for notifications)
  SMTP_HOST: z
    .string()
    .optional()
    .describe("SMTP server host for email notifications"),

  SMTP_PORT: z
    .string()
    .transform((val) => parseInt(val, 10))
    .pipe(z.number().min(1).max(65535))
    .optional()
    .describe("SMTP server port"),

  SMTP_USER: z
    .string()
    .optional()
    .describe("SMTP username"),

  SMTP_PASSWORD: z
    .string()
    .optional()
    .describe("SMTP password"),

  // Feature Flags
  ENABLE_DOCUMENT_UPLOAD: z
    .string()
    .transform((val) => val === "true")
    .pipe(z.boolean())
    .default("true")
    .describe("Enable document upload functionality"),

  ENABLE_AI_ASSISTANT: z
    .string()
    .transform((val) => val === "true")
    .pipe(z.boolean())
    .default("true")
    .describe("Enable AI health assistant"),

  ENABLE_EXPORT_FEATURES: z
    .string()
    .transform((val) => val === "true")
    .pipe(z.boolean())
    .default("true")
    .describe("Enable data export features"),
})
.refine(
  (data) =>
    data.OPENAI_API_KEY ||
    data.ANTHROPIC_API_KEY ||
    data.GOOGLE_AI_API_KEY,
  {
    message: "At least one AI API key must be provided (OPENAI_API_KEY, ANTHROPIC_API_KEY, or GOOGLE_AI_API_KEY)",
    path: ["OPENAI_API_KEY"],
  }
)
.refine(
  (data) =>
    !data.SMTP_HOST ||
    (data.SMTP_HOST && data.SMTP_PORT && data.SMTP_USER && data.SMTP_PASSWORD),
  {
    message: "If SMTP_HOST is provided, SMTP_PORT, SMTP_USER, and SMTP_PASSWORD are required",
    path: ["SMTP_HOST"],
  }
)

export type Env = z.infer<typeof envSchema>

function createEnv(): Env {
  try {
    const parsed = envSchema.parse(process.env)
    return parsed
  } catch (error) {
    if (error instanceof z.ZodError) {
      const formattedErrors = error.issues.map((issue) => {
        const path = issue.path.join(".")
        return `${path}: ${issue.message}`
      })

      console.error("❌ Environment validation failed:")
      formattedErrors.forEach((err) => console.error(`  - ${err}`))

      if (process.env.NODE_ENV === "development") {
        console.error("\n💡 Create a .env.local file with the required environment variables")
        console.error("   See .env.example for reference")
      }

      process.exit(1)
    }
    throw error
  }
}

// Validate environment variables on import
export const env = createEnv()

// Export schema for use in other files (e.g., for generating .env.example)
export { envSchema }