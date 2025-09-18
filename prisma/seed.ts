import { PrismaClient } from "@prisma/client"
import { hash } from "bcryptjs"

const prisma = new PrismaClient()

async function main() {
  console.log("🌱 Starting database seeding...")

  // Create demo user
  const demoUser = await prisma.user.upsert({
    where: { email: "demo@healthai.com" },
    update: {},
    create: {
      email: "demo@healthai.com",
      name: "Demo User",
      password: await hash("demo123456", 12),
    },
  })

  console.log("✅ Created demo user:", demoUser.email)

  // Create sample symptoms
  const symptoms = await Promise.all([
    prisma.symptom.upsert({
      where: { id: "symptom-1" },
      update: {},
      create: {
        id: "symptom-1",
        userId: demoUser.id,
        name: "Headache",
        description: "Mild tension headache in the morning",
        severity: 3,
        startDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 7 days ago
        endDate: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000), // 6 days ago
        notes: "Possibly related to stress from work",
        tags: ["stress", "morning", "mild"],
      },
    }),
    prisma.symptom.upsert({
      where: { id: "symptom-2" },
      update: {},
      create: {
        id: "symptom-2",
        userId: demoUser.id,
        name: "Back Pain",
        description: "Lower back pain after sitting for long periods",
        severity: 5,
        startDate: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000), // 14 days ago
        notes: "Pain increases when sitting for more than 2 hours",
        tags: ["back", "posture", "work"],
      },
    }),
    prisma.symptom.upsert({
      where: { id: "symptom-3" },
      update: {},
      create: {
        id: "symptom-3",
        userId: demoUser.id,
        name: "Fatigue",
        description: "General feeling of tiredness throughout the day",
        severity: 4,
        startDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
        notes: "Even after 8 hours of sleep",
        tags: ["energy", "sleep", "general"],
      },
    }),
  ])

  console.log(`✅ Created ${symptoms.length} sample symptoms`)

  // Create sample prescriptions
  const prescriptions = await Promise.all([
    prisma.prescription.upsert({
      where: { id: "prescription-1" },
      update: {},
      create: {
        id: "prescription-1",
        userId: demoUser.id,
        medication: "Ibuprofen",
        dosage: "400mg",
        frequency: "Twice daily",
        startDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
        endDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000), // 10 days from now
        prescribedBy: "Dr. Smith",
        notes: "Take with food to avoid stomach upset",
        reminders: true,
        active: true,
      },
    }),
    prisma.prescription.upsert({
      where: { id: "prescription-2" },
      update: {},
      create: {
        id: "prescription-2",
        userId: demoUser.id,
        medication: "Vitamin D3",
        dosage: "1000 IU",
        frequency: "Once daily",
        startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 30 days ago
        prescribedBy: "Dr. Johnson",
        notes: "Take with breakfast for better absorption",
        reminders: false,
        active: true,
      },
    }),
  ])

  console.log(`✅ Created ${prescriptions.length} sample prescriptions`)

  // Create sample doctor visits
  const doctorVisits = await Promise.all([
    prisma.doctorVisit.upsert({
      where: { id: "visit-1" },
      update: {},
      create: {
        id: "visit-1",
        userId: demoUser.id,
        doctorName: "Dr. Emily Smith",
        specialty: "General Practice",
        visitDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000), // 10 days ago
        reason: "Annual checkup",
        diagnosis: "Overall good health",
        treatment: "Continue current lifestyle, minor adjustments to diet",
        notes: "Blood pressure slightly elevated, monitor for next 3 months",
        followUpDate: new Date(Date.now() + 80 * 24 * 60 * 60 * 1000), // ~3 months from now
      },
    }),
    prisma.doctorVisit.upsert({
      where: { id: "visit-2" },
      update: {},
      create: {
        id: "visit-2",
        userId: demoUser.id,
        doctorName: "Dr. Michael Johnson",
        specialty: "Orthopedics",
        visitDate: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000), // 20 days ago
        reason: "Back pain consultation",
        diagnosis: "Muscle strain due to poor posture",
        treatment: "Physical therapy exercises and ergonomic improvements",
        notes: "Recommended standing desk and regular stretching",
        followUpDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
      },
    }),
  ])

  console.log(`✅ Created ${doctorVisits.length} sample doctor visits`)

  // Create sample documents (metadata only - files would be uploaded separately)
  const documents = await Promise.all([
    prisma.document.upsert({
      where: { id: "document-1" },
      update: {},
      create: {
        id: "document-1",
        userId: demoUser.id,
        title: "Blood Test Results - Annual Checkup",
        description: "Complete blood count and metabolic panel",
        type: "LAB_RESULT",
        filePath: "/uploads/demo/blood-test-2024.pdf",
        fileSize: 245760, // ~240KB
        mimeType: "application/pdf",
        uploadedAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000), // 12 days ago
        metadata: {
          testDate: "2024-01-15",
          laboratory: "HealthLab Central",
          orderingPhysician: "Dr. Emily Smith",
        },
      },
    }),
    prisma.document.upsert({
      where: { id: "document-2" },
      update: {},
      create: {
        id: "document-2",
        userId: demoUser.id,
        title: "X-Ray - Lower Back",
        description: "Lumbar spine X-ray for back pain evaluation",
        type: "IMAGING",
        filePath: "/uploads/demo/xray-back-2024.pdf",
        fileSize: 1048576, // 1MB
        mimeType: "application/pdf",
        uploadedAt: new Date(Date.now() - 22 * 24 * 60 * 60 * 1000), // 22 days ago
        metadata: {
          studyDate: "2024-01-05",
          radiologist: "Dr. Sarah Wilson",
          facility: "Central Imaging Center",
        },
      },
    }),
  ])

  console.log(`✅ Created ${documents.length} sample documents`)

  // Create sample health memories
  const healthMemories = await Promise.all([
    prisma.healthMemory.upsert({
      where: { id: "memory-1" },
      update: {},
      create: {
        id: "memory-1",
        userId: demoUser.id,
        type: "CONDITION",
        title: "History of Migraines",
        content: "Patient has a history of occasional migraines, typically triggered by stress and lack of sleep. Family history of migraines on maternal side.",
        relevantDates: [
          new Date(2020, 5, 15), // June 15, 2020
          new Date(2021, 8, 22), // September 22, 2021
          new Date(2023, 2, 10), // March 10, 2023
        ],
        tags: ["migraine", "headache", "family-history", "stress"],
        confidence: 0.9,
        source: "user",
      },
    }),
    prisma.healthMemory.upsert({
      where: { id: "memory-2" },
      update: {},
      create: {
        id: "memory-2",
        userId: demoUser.id,
        type: "ALLERGY",
        title: "Penicillin Allergy",
        content: "Allergic reaction to penicillin discovered in childhood. Symptoms include hives and mild breathing difficulty.",
        relevantDates: [new Date(1995, 7, 12)], // August 12, 1995
        tags: ["allergy", "penicillin", "medication", "childhood"],
        confidence: 1.0,
        source: "user",
      },
    }),
    prisma.healthMemory.upsert({
      where: { id: "memory-3" },
      update: {},
      create: {
        id: "memory-3",
        userId: demoUser.id,
        type: "LIFESTYLE",
        title: "Regular Exercise Routine",
        content: "Maintains regular exercise routine including 30 minutes of cardio 3x per week and strength training 2x per week.",
        relevantDates: [new Date(2023, 0, 1)], // January 1, 2023 (when routine started)
        tags: ["exercise", "cardio", "strength-training", "routine"],
        confidence: 0.8,
        source: "chat",
      },
    }),
  ])

  console.log(`✅ Created ${healthMemories.length} sample health memories`)

  // Create sample chat session
  const chatSession = await prisma.chatSession.upsert({
    where: { id: "session-1" },
    update: {},
    create: {
      id: "session-1",
      userId: demoUser.id,
      title: "Questions about back pain",
      model: "gpt-4",
    },
  })

  // Create sample chat messages
  const chatMessages = await Promise.all([
    prisma.chatMessage.upsert({
      where: { id: "message-1" },
      update: {},
      create: {
        id: "message-1",
        sessionId: chatSession.id,
        role: "USER",
        content: "I've been experiencing lower back pain for the past two weeks, especially when sitting for long periods. What could be causing this?",
      },
    }),
    prisma.chatMessage.upsert({
      where: { id: "message-2" },
      update: {},
      create: {
        id: "message-2",
        sessionId: chatSession.id,
        role: "ASSISTANT",
        content: "Based on your description of lower back pain that worsens with prolonged sitting, this could be related to several factors:\n\n1. **Poor posture** - Slouching or improper sitting position\n2. **Muscle strain** - From weak core muscles or sudden movements\n3. **Prolonged sitting** - Can put pressure on your lower back\n\nI see from your recent visit with Dr. Johnson that you were diagnosed with muscle strain due to poor posture. Here are some recommendations:\n\n- Take regular breaks from sitting (every 30-60 minutes)\n- Use ergonomic seating\n- Perform gentle stretching exercises\n- Strengthen your core muscles\n\nHowever, if the pain persists or worsens, please consult with your healthcare provider.",
        metadata: {
          contextUsed: ["recent_visits", "symptoms"],
          confidence: 0.85,
        },
      },
    }),
  ])

  console.log(`✅ Created chat session with ${chatMessages.length} sample messages`)

  // Create sample audit logs
  const auditLogs = await Promise.all([
    prisma.auditLog.create({
      data: {
        userId: demoUser.id,
        action: "CREATE",
        resource: "symptom",
        resourceId: symptoms[0]?.id,
        metadata: {
          symptomName: "Headache",
          severity: 3,
        },
        ipAddress: "127.0.0.1",
        userAgent: "Mozilla/5.0 (Health AI Seed Script)",
      },
    }),
    prisma.auditLog.create({
      data: {
        userId: demoUser.id,
        action: "UPLOAD",
        resource: "document",
        resourceId: documents[0]?.id,
        metadata: {
          fileName: "blood-test-2024.pdf",
          fileSize: 245760,
        },
        ipAddress: "127.0.0.1",
        userAgent: "Mozilla/5.0 (Health AI Seed Script)",
      },
    }),
  ])

  console.log(`✅ Created ${auditLogs.length} sample audit logs`)

  console.log("🎉 Database seeding completed successfully!")
  console.log("\n📊 Summary:")
  console.log(`- Users: 1`)
  console.log(`- Symptoms: ${symptoms.length}`)
  console.log(`- Prescriptions: ${prescriptions.length}`)
  console.log(`- Doctor Visits: ${doctorVisits.length}`)
  console.log(`- Documents: ${documents.length}`)
  console.log(`- Health Memories: ${healthMemories.length}`)
  console.log(`- Chat Sessions: 1`)
  console.log(`- Chat Messages: ${chatMessages.length}`)
  console.log(`- Audit Logs: ${auditLogs.length}`)
  console.log("\n🔐 Demo credentials:")
  console.log("Email: demo@healthai.com")
  console.log("Password: demo123456")
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error("❌ Error during seeding:", e)
    await prisma.$disconnect()
    process.exit(1)
  })