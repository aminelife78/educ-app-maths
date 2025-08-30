import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient({
  log: ["query", "error", "warn", "info"],
})

async function testNewDatabase() {
  try {
    console.log("🔄 Testing new database connection...")
    console.log("=".repeat(50))

    // Afficher l'URL de la base de données (masquée pour la sécurité)
    const dbUrl = process.env.DATABASE_URL
    if (dbUrl) {
      const maskedUrl = dbUrl.replace(/:[^:@]*@/, ":****@")
      console.log(`🔗 Database URL: ${maskedUrl}`)
    } else {
      console.log("❌ No DATABASE_URL found")
      return { success: false, error: "DATABASE_URL not set" }
    }

    // Test de connexion
    console.log("\n🔍 Testing connection...")
    await prisma.$connect()
    console.log("✅ Connection successful!")

    // Test des requêtes de base
    console.log("\n🧪 Testing basic queries...")

    try {
      const exerciseCount = await prisma.exercise.count()
      console.log(`📚 Exercises found: ${exerciseCount}`)
    } catch (error) {
      console.log("⚠️ Exercise table issue - may need schema push")
      console.log("Error:", error instanceof Error ? error.message : error)
    }

    try {
      const questionCount = await prisma.question.count()
      console.log(`❓ Questions found: ${questionCount}`)
    } catch (error) {
      console.log("⚠️ Question table issue - may need schema push")
    }

    try {
      const studentCount = await prisma.student.count()
      console.log(`👥 Students found: ${studentCount}`)
    } catch (error) {
      console.log("⚠️ Student table issue - may need schema push")
    }

    try {
      const answerCount = await prisma.studentAnswer.count()
      console.log(`📝 Answers found: ${answerCount}`)
    } catch (error) {
      console.log("⚠️ StudentAnswer table issue - may need schema push")
    }

    // Test de création d'un exercice simple
    console.log("\n🧪 Testing exercise creation...")
    try {
      const testExercise = await prisma.exercise.create({
        data: {
          title: "Test Connection Exercise",
          className: "TEST",
          professionalSituation: "Testing new database connection",
          code: `TEST${Date.now().toString().slice(-4)}`,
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

      console.log(`✅ Test exercise created with ID: ${testExercise.id}`)

      // Supprimer l'exercice de test
      await prisma.exercise.delete({
        where: { id: testExercise.id },
      })
      console.log("✅ Test exercise cleaned up")

      console.log("\n🎉 New database is fully functional!")
      return { success: true, message: "Database connection and operations successful" }
    } catch (error) {
      console.log("❌ Error creating test exercise:")
      console.log(error instanceof Error ? error.message : error)

      if (
        (error instanceof Error && error.message.includes("relation")) ||
        (error instanceof Error && error.message.includes("table"))
      ) {
        console.log("\n💡 Solution: Run these commands in your terminal:")
        console.log("   npx prisma generate")
        console.log("   npx prisma db push")
      }

      return { success: false, error: "Schema needs to be pushed to database" }
    }
  } catch (error) {
    console.error("❌ Database connection failed:")
    console.error(error instanceof Error ? error.message : error)

    if (error instanceof Error) {
      if (error.message.includes("connect")) {
        console.log("\n💡 Connection issues - check:")
        console.log("   1. DATABASE_URL is correct")
        console.log("   2. Database server is running")
        console.log("   3. Network connectivity")
        console.log("   4. Database credentials")
      }
    }

    return { success: false, error: error instanceof Error ? error.message : "Connection failed" }
  } finally {
    await prisma.$disconnect()
  }
}

// Exécuter le test si ce script est appelé directement
if (require.main === module) {
  testNewDatabase()
}

export { testNewDatabase }
