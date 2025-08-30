import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient({
  log: ["query", "error", "warn", "info"],
})

async function resetNewDatabase() {
  try {
    console.log("🗑️ Resetting new database...")
    console.log("=".repeat(40))

    await prisma.$connect()
    console.log("✅ Connected to database")

    // Compter les données existantes
    try {
      const counts = {
        exercises: await prisma.exercise.count(),
        questions: await prisma.question.count(),
        students: await prisma.student.count(),
        answers: await prisma.studentAnswer.count(),
      }

      console.log("📊 Current data:")
      console.log(`   - Exercises: ${counts.exercises}`)
      console.log(`   - Questions: ${counts.questions}`)
      console.log(`   - Students: ${counts.students}`)
      console.log(`   - Answers: ${counts.answers}`)

      if (counts.exercises === 0 && counts.questions === 0 && counts.students === 0 && counts.answers === 0) {
        console.log("✅ Database is already empty")
        return { success: true, message: "Database already empty" }
      }

      // Supprimer toutes les données dans l'ordre correct
      console.log("\n🧹 Cleaning data...")

      await prisma.studentAnswer.deleteMany({})
      console.log("✅ Deleted all student answers")

      await prisma.student.deleteMany({})
      console.log("✅ Deleted all students")

      await prisma.question.deleteMany({})
      console.log("✅ Deleted all questions")

      await prisma.exercise.deleteMany({})
      console.log("✅ Deleted all exercises")

      // Vérifier que tout est vide
      const finalCounts = {
        exercises: await prisma.exercise.count(),
        questions: await prisma.question.count(),
        students: await prisma.student.count(),
        answers: await prisma.studentAnswer.count(),
      }

      console.log("\n📊 Final state:")
      console.log(`   - Exercises: ${finalCounts.exercises}`)
      console.log(`   - Questions: ${finalCounts.questions}`)
      console.log(`   - Students: ${finalCounts.students}`)
      console.log(`   - Answers: ${finalCounts.answers}`)

      console.log("\n🎉 Database reset completed!")
      return { success: true, message: "Database reset successful" }
    } catch (error) {
      console.log("⚠️ Tables may not exist - this is normal for a new database")
      console.log("💡 Run 'npx prisma db push' to create tables")
      return { success: true, message: "No tables to reset" }
    }
  } catch (error) {
    console.error("❌ Reset failed:", error)
    return { success: false, error: error instanceof Error ? error.message : "Unknown error" }
  } finally {
    await prisma.$disconnect()
  }
}

// Exécuter le reset si ce script est appelé directement
if (require.main === module) {
  resetNewDatabase()
}

export { resetNewDatabase }
