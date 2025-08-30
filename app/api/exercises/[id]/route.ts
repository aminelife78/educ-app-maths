import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const exercise = await prisma.exercise.findUnique({
      where: { id: params.id },
      include: {
        questions: {
          orderBy: { order: "asc" },
        },
      },
    })

    if (!exercise) {
      return NextResponse.json({ error: "Exercise not found" }, { status: 404 })
    }

    return NextResponse.json(exercise)
  } catch (error) {
    console.error("Error fetching exercise:", error)
    return NextResponse.json({ error: "Failed to fetch exercise" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const body = await request.json()
    const { title, className, level, chapter, professionalSituation, questions } = body

    if (!title?.trim()) {
      return NextResponse.json({ error: "Title is required" }, { status: 400 })
    }

    if (!className?.trim()) {
      return NextResponse.json({ error: "Class name is required" }, { status: 400 })
    }

    if (!level?.trim()) {
      return NextResponse.json({ error: "Level is required" }, { status: 400 })
    }

    if (!chapter?.trim()) {
      return NextResponse.json({ error: "Chapter is required" }, { status: 400 })
    }

    // Supprimer les anciennes questions
    await prisma.question.deleteMany({
      where: { exerciseId: params.id },
    })

    // Mettre à jour l'exercice avec les nouvelles questions
    const updatedExercise = await prisma.exercise.update({
      where: { id: params.id },
      data: {
        title: title.trim(),
        className: className?.trim().toUpperCase() || "",
        level: level.trim().toLowerCase(),
        chapter: chapter.trim(),
        professionalSituation: professionalSituation || "",
        questions: {
          create:
            questions?.map((q: any, index: number) => ({
              content: q.content || "",
              expectedAnswer: q.expectedAnswer || "",
              showAnswer: q.showAnswer || false,
              order: index,
            })) || [],
        },
      },
      include: {
        questions: {
          orderBy: { order: "asc" },
        },
      },
    })

    return NextResponse.json(updatedExercise)
  } catch (error) {
    console.error("Error updating exercise:", error)
    return NextResponse.json({ error: "Failed to update exercise" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await prisma.exercise.delete({
      where: { id: params.id },
    })

    return NextResponse.json({ message: "Exercise deleted successfully" })
  } catch (error) {
    console.error("Error deleting exercise:", error)
    return NextResponse.json({ error: "Failed to delete exercise" }, { status: 500 })
  }
}
