import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function PATCH(request: NextRequest, { params }: { params: { id: string; questionId: string } }) {
  try {
    const body = await request.json()
    const { showAnswer } = body

    if (typeof showAnswer !== "boolean") {
      return NextResponse.json({ error: "showAnswer must be a boolean" }, { status: 400 })
    }

    // Mettre à jour la visibilité de la question
    const updatedQuestion = await prisma.question.update({
      where: {
        id: params.questionId,
        exerciseId: params.id,
      },
      data: {
        showAnswer,
      },
    })

    console.log(`✅ Question ${params.questionId} visibility updated to: ${showAnswer}`)

    return NextResponse.json({
      success: true,
      question: updatedQuestion,
      message: `Réponse ${showAnswer ? "affichée" : "masquée"} pour les élèves`,
    })
  } catch (error) {
    console.error("❌ Error updating question visibility:", error)
    return NextResponse.json({ error: "Failed to update question visibility" }, { status: 500 })
  }
}
