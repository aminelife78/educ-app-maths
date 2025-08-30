import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient({
  log: ["query", "error", "warn", "info"],
})

async function fixDatabaseSchema() {
  try {
    console.log("🔧 Fixing database schema...")

    // Vérifier la connexion
    await prisma.$connect()
    console.log("✅ Connected to database")

    // Tenter de créer un exercice de test pour vérifier le schéma
    console.log("🧪 Testing schema with a sample exercise...")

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

    console.log("✅ Test exercise created successfully:", testExercise.id)

    // Supprimer l'exercice de test
    await prisma.exercise.delete({
      where: { id: testExercise.id },
    })

    console.log("✅ Test exercise deleted")
    console.log("🎉 Database schema is working correctly!")
  } catch (error) {
    console.error("❌ Database schema error:", error)

    if (error instanceof Error && error.message.includes("className")) {
      console.log("🔧 The className field is missing. Need to push schema to database.")
      throw new Error("Schema not synchronized. Run 'npm run db:push' to fix this.")
    }

    throw error
  } finally {
    await prisma.$disconnect()
  }
}

// Exécuter le test si ce script est appelé directement
if (require.main === module) {
  fixDatabaseSchema()
}

export { fixDatabaseSchema }
