import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient({
  log: ["query", "error", "warn", "info"],
})

async function testDatabase() {
  try {
    console.log("🔍 Testing database connection...")

    // Test de connexion
    await prisma.$connect()
    console.log("✅ Database connection successful")

    // Test de lecture
    console.log("📖 Testing read operations...")
    const exerciseCount = await prisma.exercise.count()
    console.log(`📚 Found ${exerciseCount} exercises in database`)

    // Test des tables
    console.log("🔍 Checking database schema...")

    try {
      await prisma.exercise.findFirst()
      console.log("✅ Exercise table exists and is accessible")
    } catch (error) {
      console.error("❌ Exercise table issue:", error)
    }

    try {
      await prisma.question.findFirst()
      console.log("✅ Question table exists and is accessible")
    } catch (error) {
      console.error("❌ Question table issue:", error)
    }

    try {
      await prisma.student.findFirst()
      console.log("✅ Student table exists and is accessible")
    } catch (error) {
      console.error("❌ Student table issue:", error)
    }

    try {
      await prisma.studentAnswer.findFirst()
      console.log("✅ StudentAnswer table exists and is accessible")
    } catch (error) {
      console.error("❌ StudentAnswer table issue:", error)
    }

    console.log("🎉 Database test completed!")
  } catch (error) {
    console.error("❌ Database test failed:", error)

    if (error instanceof Error) {
      console.error("Error details:", error.message)
      console.error("Error stack:", error.stack)
    }
  } finally {
    await prisma.$disconnect()
  }
}

// Exécuter le test si ce script est appelé directement
if (require.main === module) {
  testDatabase()
}

export { testDatabase }
