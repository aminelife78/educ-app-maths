import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    console.log("🔍 API Debug: Fetching exercises...")

    // Test de connexion
    await prisma.$connect()
    console.log("✅ Database connected")

    // Récupérer tous les exercices avec détails
    const exercises = await prisma.exercise.findMany({
      include: {
        questions: {
          orderBy: { order: "asc" },
        },
        _count: {
          select: {
            questions: true,
            students: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    })

    console.log(`📚 Found ${exercises.length} exercises`)

    // Log détaillé de chaque exercice
    exercises.forEach((exercise, index) => {
      console.log(`${index + 1}. ${exercise.title}`)
      console.log(`   ID: ${exercise.id}`)
      console.log(`   Code: ${exercise.code}`)
      console.log(`   Class: ${exercise.className}`)
      console.log(`   Questions: ${exercise.questions.length}`)
    })

    return NextResponse.json({
      success: true,
      count: exercises.length,
      exercises: exercises.map((ex) => ({
        id: ex.id,
        title: ex.title,
        code: ex.code,
        className: ex.className,
        questionCount: ex.questions.length,
        studentCount: ex._count.students,
        createdAt: ex.createdAt,
      })),
      debug: {
        timestamp: new Date().toISOString(),
        databaseConnected: true,
      },
    })
  } catch (error) {
    console.error("❌ API Debug error:", error)
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
        debug: {
          timestamp: new Date().toISOString(),
          databaseConnected: false,
        },
      },
      { status: 500 },
    )
  } finally {
    await prisma.$disconnect()
  }
}
