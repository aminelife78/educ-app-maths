import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient({
  log: ["query", "error", "warn", "info"],
})

async function resetAndSetup() {
  try {
    console.log("🔧 Resetting and setting up database...")

    // Supprimer toutes les tables dans l'ordre correct
    console.log("🗑️ Dropping all tables...")

    await prisma.$executeRaw`DROP TABLE IF EXISTS "StudentAnswer" CASCADE;`
    await prisma.$executeRaw`DROP TABLE IF EXISTS "Student" CASCADE;`
    await prisma.$executeRaw`DROP TABLE IF EXISTS "Question" CASCADE;`
    await prisma.$executeRaw`DROP TABLE IF EXISTS "Exercise" CASCADE;`

    console.log("✅ All tables dropped")

    // Recréer les tables avec le bon schéma
    console.log("🏗️ Creating tables...")

    await prisma.$executeRaw`
      CREATE TABLE "Exercise" (
        "id" TEXT NOT NULL,
        "title" TEXT NOT NULL,
        "className" TEXT NOT NULL,
        "professionalSituation" TEXT NOT NULL,
        "code" TEXT NOT NULL,
        "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
        "updatedAt" TIMESTAMP(3) NOT NULL,
        CONSTRAINT "Exercise_pkey" PRIMARY KEY ("id")
      );
    `

    await prisma.$executeRaw`
      CREATE UNIQUE INDEX "Exercise_code_key" ON "Exercise"("code");
    `

    await prisma.$executeRaw`
      CREATE TABLE "Question" (
        "id" TEXT NOT NULL,
        "content" TEXT NOT NULL,
        "expectedAnswer" TEXT NOT NULL,
        "showAnswer" BOOLEAN NOT NULL DEFAULT false,
        "exerciseId" TEXT NOT NULL,
        "order" INTEGER NOT NULL DEFAULT 0,
        "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
        "updatedAt" TIMESTAMP(3) NOT NULL,
        CONSTRAINT "Question_pkey" PRIMARY KEY ("id")
      );
    `

    await prisma.$executeRaw`
      CREATE TABLE "Student" (
        "id" TEXT NOT NULL,
        "nickname" TEXT NOT NULL,
        "className" TEXT NOT NULL,
        "sessionId" TEXT NOT NULL,
        "exerciseId" TEXT NOT NULL,
        "connectedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
        "lastActiveAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
        CONSTRAINT "Student_pkey" PRIMARY KEY ("id")
      );
    `

    await prisma.$executeRaw`
      CREATE UNIQUE INDEX "Student_sessionId_key" ON "Student"("sessionId");
    `

    await prisma.$executeRaw`
      CREATE UNIQUE INDEX "Student_exerciseId_nickname_key" ON "Student"("exerciseId", "nickname");
    `

    await prisma.$executeRaw`
      CREATE TABLE "StudentAnswer" (
        "id" TEXT NOT NULL,
        "content" TEXT NOT NULL,
        "questionId" TEXT NOT NULL,
        "studentId" TEXT NOT NULL,
        "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
        "updatedAt" TIMESTAMP(3) NOT NULL,
        CONSTRAINT "StudentAnswer_pkey" PRIMARY KEY ("id")
      );
    `

    await prisma.$executeRaw`
      CREATE UNIQUE INDEX "StudentAnswer_questionId_studentId_key" ON "StudentAnswer"("questionId", "studentId");
    `

    // Ajouter les contraintes de clés étrangères
    await prisma.$executeRaw`
      ALTER TABLE "Question" ADD CONSTRAINT "Question_exerciseId_fkey" FOREIGN KEY ("exerciseId") REFERENCES "Exercise"("id") ON DELETE CASCADE ON UPDATE CASCADE;
    `

    await prisma.$executeRaw`
      ALTER TABLE "Student" ADD CONSTRAINT "Student_exerciseId_fkey" FOREIGN KEY ("exerciseId") REFERENCES "Exercise"("id") ON DELETE CASCADE ON UPDATE CASCADE;
    `

    await prisma.$executeRaw`
      ALTER TABLE "StudentAnswer" ADD CONSTRAINT "StudentAnswer_questionId_fkey" FOREIGN KEY ("questionId") REFERENCES "Question"("id") ON DELETE CASCADE ON UPDATE CASCADE;
    `

    await prisma.$executeRaw`
      ALTER TABLE "StudentAnswer" ADD CONSTRAINT "StudentAnswer_studentId_fkey" FOREIGN KEY ("studentId") REFERENCES "Student"("id") ON DELETE CASCADE ON UPDATE CASCADE;
    `

    console.log("✅ All tables created successfully")

    // Test de création d'un exercice
    console.log("🧪 Testing with sample data...")

    const testExercise = await prisma.exercise.create({
      data: {
        title: "Test Exercise",
        className: "TEST",
        professionalSituation: "Test situation",
        code: "TEST01",
        questions: {
          create: [
            {
              content: "Test question",
              expectedAnswer: "Test answer",
              showAnswer: false,
              order: 0,
            },
          ],
        },
      },
      include: {
        questions: true,
      },
    })

    console.log("✅ Test exercise created:", testExercise.id)

    // Supprimer l'exercice de test
    await prisma.exercise.delete({
      where: { id: testExercise.id },
    })

    console.log("✅ Test exercise deleted")
    console.log("🎉 Database setup completed successfully!")
  } catch (error) {
    console.error("❌ Error setting up database:", error)
    throw error
  } finally {
    await prisma.$disconnect()
  }
}

// Exécuter le setup si ce script est appelé directement
if (require.main === module) {
  resetAndSetup()
}

export { resetAndSetup }
