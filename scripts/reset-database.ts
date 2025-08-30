import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient({
  log: ["query", "error", "warn", "info"],
})

async function resetDatabase() {
  try {
    console.log("🗑️  Resetting database...")

    // Supprimer toutes les données dans l'ordre correct (à cause des contraintes de clés étrangères)
    console.log("🧹 Cleaning existing data...")

    await prisma.studentAnswer.deleteMany({})
    console.log("✅ Deleted all student answers")

    await prisma.student.deleteMany({})
    console.log("✅ Deleted all students")

    await prisma.question.deleteMany({})
    console.log("✅ Deleted all questions")

    await prisma.exercise.deleteMany({})
    console.log("✅ Deleted all exercises")

    console.log("🎉 Database reset completed successfully!")

    // Vérifier que tout est vide
    const counts = {
      exercises: await prisma.exercise.count(),
      questions: await prisma.question.count(),
      students: await prisma.student.count(),
      studentAnswers: await prisma.studentAnswer.count(),
    }

    console.log("📊 Final counts:", counts)
  } catch (error) {
    console.error("❌ Error resetting database:", error)
    throw error
  } finally {
    await prisma.$disconnect()
  }
}

// Exécuter le reset si ce script est appelé directement
if (require.main === module) {
  resetDatabase()
}

export { resetDatabase }
