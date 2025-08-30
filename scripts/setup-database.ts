import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient({
  log: ["query", "error", "warn", "info"],
})

async function setupDatabase() {
  try {
    console.log("🚀 Setting up database...")

    // Test de connexion
    console.log("🔍 Testing database connection...")
    await prisma.$connect()
    console.log("✅ Database connection successful")

    // Vérifier si les tables existent
    console.log("🔍 Checking database schema...")

    try {
      // Test simple pour voir si les tables existent
      await prisma.exercise.findFirst()
      console.log("✅ Exercise table exists")
    } catch (error) {
      console.log("⚠️ Exercise table may not exist or needs migration")
      console.log("Error:", error)
    }

    try {
      await prisma.question.findFirst()
      console.log("✅ Question table exists")
    } catch (error) {
      console.log("⚠️ Question table may not exist or needs migration")
    }

    try {
      await prisma.student.findFirst()
      console.log("✅ Student table exists")
    } catch (error) {
      console.log("⚠️ Student table may not exist or needs migration")
    }

    try {
      await prisma.studentAnswer.findFirst()
      console.log("✅ StudentAnswer table exists")
    } catch (error) {
      console.log("⚠️ StudentAnswer table may not exist or needs migration")
    }

    // Compter les enregistrements existants
    const exerciseCount = await prisma.exercise.count()
    const questionCount = await prisma.question.count()
    const studentCount = await prisma.student.count()
    const answerCount = await prisma.studentAnswer.count()

    console.log("📊 Current database state:")
    console.log(`   - Exercises: ${exerciseCount}`)
    console.log(`   - Questions: ${questionCount}`)
    console.log(`   - Students: ${studentCount}`)
    console.log(`   - Answers: ${answerCount}`)

    console.log("🎉 Database setup completed!")

    return {
      success: true,
      counts: {
        exercises: exerciseCount,
        questions: questionCount,
        students: studentCount,
        answers: answerCount,
      },
    }
  } catch (error) {
    console.error("❌ Database setup failed:", error)

    if (error instanceof Error) {
      console.error("Error details:", error.message)

      if (error.message.includes("connect")) {
        console.log("\n💡 Database connection issues:")
        console.log("1. Check your DATABASE_URL environment variable")
        console.log("2. Make sure PostgreSQL is running")
        console.log("3. Verify database credentials")
        console.log("4. Run 'npx prisma db push' in your local terminal")
      }

      if (error.message.includes("table") || error.message.includes("relation")) {
        console.log("\n💡 Schema issues:")
        console.log("1. Run 'npx prisma generate' to generate client")
        console.log("2. Run 'npx prisma db push' to create tables")
        console.log("3. Check your schema.prisma file")
      }
    }

    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    }
  } finally {
    await prisma.$disconnect()
  }
}

// Exécuter le setup si ce script est appelé directement
if (require.main === module) {
  setupDatabase()
}

export { setupDatabase }
