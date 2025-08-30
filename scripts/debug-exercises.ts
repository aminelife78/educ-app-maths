import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient({
  log: ["query", "error", "warn", "info"],
})

async function debugExercises() {
  try {
    console.log("🔍 Debugging exercises...")
    console.log("=".repeat(50))

    await prisma.$connect()
    console.log("✅ Connected to database")

    // Vérifier tous les exercices
    console.log("\n📚 All exercises in database:")
    const allExercises = await prisma.exercise.findMany({
      include: {
        questions: true,
        _count: {
          select: {
            questions: true,
            students: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    })

    if (allExercises.length === 0) {
      console.log("❌ No exercises found in database!")
      console.log("💡 This explains why the exercises page is empty")
    } else {
      console.log(`✅ Found ${allExercises.length} exercise(s):`)
      allExercises.forEach((exercise, index) => {
        console.log(`\n${index + 1}. ${exercise.title}`)
        console.log(`   ID: ${exercise.id}`)
        console.log(`   Code: ${exercise.code}`)
        console.log(`   Class: ${exercise.className}`)
        console.log(`   Questions: ${exercise.questions.length}`)
        console.log(`   Created: ${exercise.createdAt}`)
        console.log(`   Professional Situation: ${exercise.professionalSituation ? "Yes" : "No"}`)
      })
    }

    // Test de recherche par code
    console.log("\n🔍 Testing code search...")
    if (allExercises.length > 0) {
      const firstExercise = allExercises[0]
      console.log(`Testing with code: ${firstExercise.code}`)

      const foundByCode = await prisma.exercise.findUnique({
        where: { code: firstExercise.code },
        include: {
          questions: {
            orderBy: { order: "asc" },
          },
        },
      })

      if (foundByCode) {
        console.log("✅ Exercise found by code search")
      } else {
        console.log("❌ Exercise NOT found by code search")
      }
    }

    // Vérifier les questions
    console.log("\n❓ All questions in database:")
    const allQuestions = await prisma.question.findMany({
      include: {
        exercise: {
          select: {
            title: true,
            code: true,
          },
        },
      },
    })

    console.log(`Found ${allQuestions.length} question(s)`)
    allQuestions.forEach((question, index) => {
      console.log(`${index + 1}. Exercise: ${question.exercise.title} (${question.exercise.code})`)
      console.log(`   Content: ${question.content.substring(0, 50)}...`)
      console.log(`   Show Answer: ${question.showAnswer}`)
    })

    return {
      exerciseCount: allExercises.length,
      questionCount: allQuestions.length,
      exercises: allExercises,
    }
  } catch (error) {
    console.error("❌ Debug failed:", error)
    return { error: error instanceof Error ? error.message : "Unknown error" }
  } finally {
    await prisma.$disconnect()
  }
}

// Exécuter le debug si ce script est appelé directement
if (require.main === module) {
  debugExercises()
}

export { debugExercises }
