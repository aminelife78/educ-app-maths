import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string; className: string }> }) {
  try {
    const { id, className } = await params
    const decodedClassName = decodeURIComponent(className)

    // Récupérer l'exercice avec ses questions
    const exercise = await prisma.exercise.findUnique({
      where: { id },
      include: {
        questions: {
          orderBy: { order: "asc" },
        },
      },
    })

    if (!exercise) {
      return NextResponse.json({ error: "Exercise not found" }, { status: 404 })
    }

    // Récupérer les étudiants de cette classe avec leurs réponses
    const students = await prisma.student.findMany({
      where: {
        exerciseId: id,
        className: decodedClassName,
      },
      include: {
        answers: {
          orderBy: { createdAt: "desc" },
        },
      },
      orderBy: { nickname: "asc" },
    })

    return NextResponse.json({
      students,
      questions: exercise.questions,
    })
  } catch (error) {
    console.error("Error fetching students:", error)
    return NextResponse.json({ error: "Failed to fetch students" }, { status: 500 })
  }
}
