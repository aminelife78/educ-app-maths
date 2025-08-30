import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

function generateExerciseCode(): string {
  return Math.random().toString(36).substring(2, 8).toUpperCase()
}

async function migrateExercises() {
  try {
    console.log("🔍 Recherche des exercices sans code...")

    // Trouver tous les exercices avec code null
    const exercisesWithoutCode = await prisma.exercise.findMany({
      where: {
        OR: [{ code: null }, { code: "" }],
      },
      select: { id: true, title: true },
    })

    console.log(`📝 ${exercisesWithoutCode.length} exercices trouvés sans code`)

    if (exercisesWithoutCode.length === 0) {
      console.log("✅ Tous les exercices ont déjà un code")
      return
    }

    // Générer des codes uniques pour chaque exercice
    for (const exercise of exercisesWithoutCode) {
      let code = generateExerciseCode()

      // Vérifier l'unicité du code
      let existingExercise = await prisma.exercise.findFirst({
        where: { code },
      })

      while (existingExercise) {
        code = generateExerciseCode()
        existingExercise = await prisma.exercise.findFirst({
          where: { code },
        })
      }

      // Mettre à jour l'exercice avec le nouveau code
      await prisma.exercise.update({
        where: { id: exercise.id },
        data: { code },
      })

      console.log(`✅ Code ${code} assigné à l'exercice "${exercise.title}"`)
    }

    console.log("🎉 Migration terminée avec succès!")
  } catch (error) {
    console.error("❌ Erreur lors de la migration:", error)
  } finally {
    await prisma.$disconnect()
  }
}

// Exécuter la migration si ce script est appelé directement
if (require.main === module) {
  migrateExercises()
}

export { migrateExercises }
