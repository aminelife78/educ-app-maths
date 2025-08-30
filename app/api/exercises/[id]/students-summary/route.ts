import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { currentUser } from "@clerk/nextjs/server"

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await currentUser()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { id } = await params

    // Vérifier que l'exercice appartient à l'utilisateur
    const exercise = await prisma.exercise.findUnique({
      where: { id },
    })

    if (!exercise) {
      return NextResponse.json({ error: "Exercise not found" }, { status: 404 })
    }

    if (exercise.createdBy !== user.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    // Récupérer les étudiants connectés à cet exercice
    const students = await prisma.student.findMany({
      where: { exerciseId: id },
      orderBy: [{ className: "asc" }, { nickname: "asc" }],
    })

    return NextResponse.json(students)
  } catch (error) {
    console.error("Error fetching students summary:", error)
    return NextResponse.json({ error: "Failed to fetch students summary" }, { status: 500 })
  }
}
