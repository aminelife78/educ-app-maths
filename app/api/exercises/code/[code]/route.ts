import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(request: NextRequest, { params }: { params: Promise<{ code: string }> }) {
  try {
    const { code } = await params
    const exercise = await prisma.exercise.findUnique({
      where: { code: code.toUpperCase() },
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
    console.error("Error fetching exercise by code:", error)
    return NextResponse.json({ error: "Failed to fetch exercise" }, { status: 500 })
  }
}
