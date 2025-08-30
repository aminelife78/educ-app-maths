import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { generateExerciseCode } from "@/lib/utils"

export async function GET() {
  try {
    console.log("📚 Fetching exercises...")

    // Test de connexion à la base de données
    await prisma.$connect()
    console.log("✅ Database connected")

    const exercises = await prisma.exercise.findMany({
      include: {
        questions: {
          orderBy: { order: "asc" },
          select: {
            id: true,
            content: true,
            expectedAnswer: true,
            showAnswer: true,
            order: true,
          },
        },
        _count: {
          select: {
            questions: true,
            students: true,
          },
        },
      },
      orderBy: [{ level: "asc" }, { className: "asc" }, { chapter: "asc" }, { createdAt: "desc" }],
    })

    console.log(`✅ Found ${exercises.length} exercises`)

    return NextResponse.json(exercises)
  } catch (error) {
    console.error("❌ Error fetching exercises:", error)

    // Log détaillé de l'erreur
    if (error instanceof Error) {
      console.error("Error name:", error.name)
      console.error("Error message:", error.message)
      console.error("Error stack:", error.stack)
    }

    return NextResponse.json(
      {
        error: "Failed to fetch exercises",
        details: error instanceof Error ? error.message : "Unknown error",
        exercises: [], // Retourner un tableau vide en cas d'erreur
      },
      { status: 500 },
    )
  } finally {
    await prisma.$disconnect()
  }
}

export async function POST(request: NextRequest) {
  try {
    console.log("📝 Creating new exercise...")

    const body = await request.json()
    console.log("📋 Request body:", body)

    const { title, className, level, chapter, professionalSituation, questions } = body

    // Validation des données
    if (!title?.trim()) {
      console.log("❌ Missing title")
      return NextResponse.json({ error: "Title is required" }, { status: 400 })
    }

    if (!className?.trim()) {
      console.log("❌ Missing className")
      return NextResponse.json({ error: "Class name is required" }, { status: 400 })
    }

    if (!level?.trim()) {
      console.log("❌ Missing level")
      return NextResponse.json({ error: "Level is required" }, { status: 400 })
    }

    if (!chapter?.trim()) {
      console.log("❌ Missing chapter")
      return NextResponse.json({ error: "Chapter is required" }, { status: 400 })
    }

    if (!questions || !Array.isArray(questions) || questions.length === 0) {
      console.log("❌ Missing or empty questions")
      return NextResponse.json({ error: "At least one question is required" }, { status: 400 })
    }

    // Validation des questions
    for (let i = 0; i < questions.length; i++) {
      const question = questions[i]
      if (!question.content?.trim()) {
        console.log(`❌ Question ${i + 1} missing content`)
        return NextResponse.json({ error: `Question ${i + 1} content is required` }, { status: 400 })
      }
      if (!question.expectedAnswer?.trim()) {
        console.log(`❌ Question ${i + 1} missing expected answer`)
        return NextResponse.json({ error: `Question ${i + 1} expected answer is required` }, { status: 400 })
      }
    }

    console.log("✅ Validation passed")

    // Test de connexion à la base de données
    await prisma.$connect()
    console.log("✅ Database connected for creation")

    // Générer un code unique
    let code = generateExerciseCode()
    console.log("🔑 Generated code:", code)

    // Vérifier que le code est unique
    let existingExercise = await prisma.exercise.findUnique({ where: { code } })
    let attempts = 0
    while (existingExercise && attempts < 10) {
      code = generateExerciseCode()
      existingExercise = await prisma.exercise.findUnique({ where: { code } })
      attempts++
      console.log(`🔄 Code collision, trying new code: ${code} (attempt ${attempts})`)
    }

    if (attempts >= 10) {
      console.log("❌ Could not generate unique code")
      return NextResponse.json({ error: "Could not generate unique code" }, { status: 500 })
    }

    console.log("🏗️ Creating exercise in database...")

    // Créer l'exercice
    const exercise = await prisma.exercise.create({
      data: {
        title: title.trim(),
        className: className.trim().toUpperCase(),
        level: level.trim().toLowerCase(),
        chapter: chapter.trim(),
        professionalSituation: professionalSituation || "",
        code,
        questions: {
          create: questions.map((q: any, index: number) => ({
            content: q.content.trim(),
            expectedAnswer: q.expectedAnswer.trim(),
            showAnswer: Boolean(q.showAnswer),
            order: index,
          })),
        },
      },
      include: {
        questions: {
          orderBy: { order: "asc" },
        },
      },
    })

    console.log("✅ Exercise created successfully:", exercise.id)
    return NextResponse.json(exercise)
  } catch (error) {
    console.error("❌ Error creating exercise:", error)

    // Log détaillé de l'erreur
    if (error instanceof Error) {
      console.error("Error name:", error.name)
      console.error("Error message:", error.message)
      console.error("Error stack:", error.stack)
    }

    return NextResponse.json(
      {
        error: "Failed to create exercise",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  } finally {
    await prisma.$disconnect()
  }
}
