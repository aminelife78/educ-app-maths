import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient({
  log: ["query", "error", "warn", "info"],
})

async function initDatabase() {
  try {
    console.log("🔧 Initialisation de la base de données...")

    // Test de connexion
    await prisma.$connect()
    console.log("✅ Connexion à la base de données réussie")

    // Vérifier les tables
    console.log("🔍 Vérification des tables...")

    try {
      const exerciseCount = await prisma.exercise.count()
      console.log(`📚 ${exerciseCount} exercices trouvés`)
    } catch (error) {
      console.log("⚠️ Table Exercise non trouvée, création nécessaire")
    }

    try {
      const questionCount = await prisma.question.count()
      console.log(`❓ ${questionCount} questions trouvées`)
    } catch (error) {
      console.log("⚠️ Table Question non trouvée, création nécessaire")
    }

    try {
      const studentCount = await prisma.student.count()
      console.log(`👥 ${studentCount} étudiants trouvés`)
    } catch (error) {
      console.log("⚠️ Table Student non trouvée, création nécessaire")
    }

    try {
      const answerCount = await prisma.studentAnswer.count()
      console.log(`📝 ${answerCount} réponses trouvées`)
    } catch (error) {
      console.log("⚠️ Table StudentAnswer non trouvée, création nécessaire")
    }

    console.log("🎉 Initialisation terminée !")
  } catch (error) {
    console.error("❌ Erreur lors de l'initialisation:", error)

    if (error instanceof Error) {
      console.error("Détails de l'erreur:", error.message)

      if (error.message.includes("connect")) {
        console.log("\n💡 Solutions possibles :")
        console.log("1. Vérifiez que PostgreSQL est démarré")
        console.log("2. Vérifiez la variable DATABASE_URL dans .env")
        console.log("3. Exécutez 'npx prisma db push' pour créer les tables")
      }
    }
  } finally {
    await prisma.$disconnect()
  }
}

// Exécuter l'initialisation si ce script est appelé directement
if (require.main === module) {
  initDatabase()
}

export { initDatabase }
