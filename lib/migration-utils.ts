import { prisma } from "./prisma"

export function generateExerciseCode(): string {
  return Math.random().toString(36).substring(2, 8).toUpperCase()
}

export async function ensureExerciseHasCode(exerciseId: string): Promise<string> {
  const exercise = await prisma.exercise.findUnique({
    where: { id: exerciseId },
    select: { code: true },
  })

  if (exercise?.code) {
    return exercise.code
  }

  // Générer un nouveau code unique
  let code = generateExerciseCode()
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
    where: { id: exerciseId },
    data: { code },
  })

  return code
}

export async function migrateAllExerciseCodes() {
  const exercisesWithoutCode = await prisma.exercise.findMany({
    where: {
      OR: [{ code: null }, { code: "" }],
    },
    select: { id: true },
  })

  for (const exercise of exercisesWithoutCode) {
    await ensureExerciseHasCode(exercise.id)
  }

  return exercisesWithoutCode.length
}
