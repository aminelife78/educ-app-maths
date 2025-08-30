import { NextResponse } from "next/server"
import { migrateAllExerciseCodes } from "@/lib/migration-utils"

export async function POST() {
  try {
    console.log("🚀 Démarrage de la migration des codes d'exercices...")

    const migratedCount = await migrateAllExerciseCodes()

    return NextResponse.json({
      success: true,
      message: `Migration terminée. ${migratedCount} exercices mis à jour.`,
      migratedCount,
    })
  } catch (error) {
    console.error("Erreur lors de la migration:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Erreur lors de la migration",
        details: error instanceof Error ? error.message : "Erreur inconnue",
      },
      { status: 500 },
    )
  }
}

export async function GET() {
  return NextResponse.json({
    message: "Endpoint de migration. Utilisez POST pour lancer la migration.",
    usage: "POST /api/migrate",
  })
}
