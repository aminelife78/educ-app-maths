import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient({
  log: ["query", "error", "warn", "info"],
})

async function migrateToNewDatabase() {
  try {
    console.log("🔄 Migrating to new database...")
    console.log("=".repeat(50))

    // Vérifier la connexion
    await prisma.$connect()
    console.log("✅ Connected to new database")

    // Vérifier si les tables existent déjà
    console.log("\n🔍 Checking existing data...")

    let hasExistingData = false
    try {
      const exerciseCount = await prisma.exercise.count()
      const questionCount = await prisma.question.count()
      const studentCount = await prisma.student.count()
      const answerCount = await prisma.studentAnswer.count()

      console.log(`📊 Current data:`)
      console.log(`   - Exercises: ${exerciseCount}`)
      console.log(`   - Questions: ${questionCount}`)
      console.log(`   - Students: ${studentCount}`)
      console.log(`   - Answers: ${answerCount}`)

      hasExistingData = exerciseCount > 0 || questionCount > 0 || studentCount > 0 || answerCount > 0
    } catch (error) {
      console.log("⚠️ Tables don't exist yet - this is normal for a new database")
      console.log("💡 You need to run: npx prisma db push")
    }

    if (hasExistingData) {
      console.log("\n✅ Database already has data - migration not needed")
    } else {
      console.log("\n📝 Database is empty - ready for new data")
    }

    // Créer un exercice d'exemple si la base est vide
    if (!hasExistingData) {
      console.log("\n🎯 Creating sample exercise...")
      try {
        const sampleExercise = await prisma.exercise.create({
          data: {
            title: "Exercice d'exemple - Mathématiques",
            className: "2ASSP1",
            professionalSituation: "<p>Vous travaillez dans un laboratoire et devez calculer des concentrations.</p>",
            code: "DEMO01",
            questions: {
              create: [
                {
                  content:
                    "<p>Calculez la concentration d'une solution obtenue en mélangeant 50mL à 10% avec 100mL à 5%.</p>",
                  expectedAnswer:
                    "<p>La concentration finale est de 6,67%.</p><p><strong>Calcul :</strong> (50×0,10 + 100×0,05) / 150 = 10/150 = 0,0667 = 6,67%</p>",
                  showAnswer: true,
                  order: 0,
                },
                {
                  content: "<p>Expliquez le principe de la dilution en milieu professionnel.</p>",
                  expectedAnswer:
                    "<p>La dilution consiste à réduire la concentration d'une solution en ajoutant du solvant. En laboratoire médical, on dilue les échantillons pour les analyses.</p>",
                  showAnswer: false,
                  order: 1,
                },
              ],
            },
          },
          include: {
            questions: true,
          },
        })

        console.log(`✅ Sample exercise created: ${sampleExercise.title}`)
        console.log(`🔑 Share code: ${sampleExercise.code}`)
        console.log(`📝 Questions: ${sampleExercise.questions.length}`)
      } catch (error) {
        console.log("❌ Could not create sample exercise:")
        console.log(error instanceof Error ? error.message : error)
      }
    }

    console.log("\n🎉 Migration to new database completed!")
    return { success: true }
  } catch (error) {
    console.error("❌ Migration failed:", error)
    return { success: false, error: error instanceof Error ? error.message : "Unknown error" }
  } finally {
    await prisma.$disconnect()
  }
}

// Exécuter la migration si ce script est appelé directement
if (require.main === module) {
  migrateToNewDatabase()
}

export { migrateToNewDatabase }
