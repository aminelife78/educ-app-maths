// import { NextResponse } from "next/server"
// import { prisma } from "@/lib/prisma"

// // Simule un stockage en mémoire (à remplacer par ta DB réelle)
// let answers: any[] = []

// export async function GET(req: Request) {
//   const { searchParams } = new URL(req.url)
//   const exerciseId = searchParams.get("exerciseId")
//   const studentId = searchParams.get("studentId")

//   if (!exerciseId || !studentId) {
//     return NextResponse.json({ error: "Missing params" }, { status: 400 })
//   }

//   const studentAnswers = answers.filter(
//     (a) => a.exerciseId === exerciseId && a.studentId === studentId
//   )

//   return NextResponse.json(studentAnswers)
// }

// export async function POST(request: NextRequest) {
//   try {
//     const body = await request.json()
//     console.log("📥 Données reçues:", body)
    
//     // Accepter les deux formats
//     const { questionId, content, studentId, exerciseId } = body

//     if (!questionId || !studentId) {
//       return NextResponse.json({ error: "questionId et studentId requis" }, { status: 400 })
//     }

//     // Chercher l'étudiant par ID ou sessionId (comme vous faites déjà)
//     let student = await prisma.student.findUnique({
//       where: { id: studentId }
//     })

//     if (!student) {
//       student = await prisma.student.findUnique({
//         where: { sessionId: studentId }
//       })
//     }

//     if (!student) {
//       return NextResponse.json({ error: "Étudiant non trouvé" }, { status: 404 })
//     }

//     // Mettre à jour lastActiveAt
//     await prisma.student.update({
//       where: { id: student.id },
//       data: { lastActiveAt: new Date() }
//     })

//     const savedAnswer = await prisma.studentAnswer.upsert({
//       where: {
//         questionId_studentId: { questionId, studentId: student.id },
//       },
//       update: {
//         content,
//       },
//       create: {
//         questionId,
//         studentId: student.id,
//         content,
//       },
//     })

//     return NextResponse.json(savedAnswer, { status: 200 })
//   } catch (error) {
//     console.error("❌ Error saving student answer:", error)
//     return NextResponse.json({ error: "Erreur lors de la sauvegarde" }, { status: 500 })
//   }
// }




import { NextResponse, NextRequest } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const exerciseId = searchParams.get("exerciseId")
    const studentId = searchParams.get("studentId")


    if (!exerciseId || !studentId) {
      return NextResponse.json({ error: "Missing params" }, { status: 400 })
    }

    // 1. D'abord, chercher l'étudiant par ID direct
    let student = await prisma.student.findUnique({
      where: { id: studentId }
    })

    // 2. Si pas trouvé, chercher par sessionId
    if (!student) {
      student = await prisma.student.findUnique({
        where: { sessionId: studentId }
      })
    }

    if (!student) {
      return NextResponse.json({ error: "Étudiant non trouvé" }, { status: 404 })
    }


    // 3. Récupérer les réponses avec Prisma (pas le tableau en mémoire !)
    const studentAnswers = await prisma.studentAnswer.findMany({
      where: {
        studentId: student.id, // Utiliser l'ID réel de l'étudiant
        // Optionnel: filtrer par exercice si votre modèle l'inclut
        // exerciseId: exerciseId
        question: {
          exerciseId: exerciseId
        }
      },
      include: {
        question: {
          select: {
            id: true,
            exerciseId: true
          }
        }
      }
    })


    // 4. Formater les réponses pour le frontend
    const formattedAnswers = studentAnswers.map(answer => ({
      id: answer.id,
      questionId: answer.questionId,
      content: answer.content,
      createdAt: answer.createdAt,
      updatedAt: answer.updatedAt
    }))

    return NextResponse.json(formattedAnswers)

  } catch (error) {
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    const { questionId, content, studentId, exerciseId } = body

    if (!questionId || !studentId) {
      return NextResponse.json({ error: "questionId et studentId requis" }, { status: 400 })
    }

    // 1. Chercher l'étudiant (même logique que GET)
    let student = await prisma.student.findUnique({
      where: { id: studentId }
    })

    if (!student) {
      student = await prisma.student.findUnique({
        where: { sessionId: studentId }
      })
    }

    if (!student) {
      return NextResponse.json({ error: "Étudiant non trouvé" }, { status: 404 })
    }


    // 2. Mettre à jour lastActiveAt
    await prisma.student.update({
      where: { id: student.id },
      data: { lastActiveAt: new Date() }
    })

    // 3. Upsert de la réponse
    const savedAnswer = await prisma.studentAnswer.upsert({
      where: {
        questionId_studentId: { 
          questionId: questionId, 
          studentId: student.id // Utiliser l'ID réel
        },
      },
      update: {
        content,
        updatedAt: new Date()
      },
      create: {
        questionId,
        studentId: student.id, // Utiliser l'ID réel
        content,
      },
    })

    console.log("💾 Réponse sauvegardée:", savedAnswer.id)
    return NextResponse.json(savedAnswer, { status: 200 })

  } catch (error) {
    return NextResponse.json({ 
      error: "Erreur lors de la sauvegarde", 
      details: error instanceof Error ? error.message : 'Erreur inconnue'
    }, { status: 500 })
  }
}

// Alternative si votre schéma n'a pas de relation question->exercise
// Dans ce cas, utilisez cette version plus simple du GET:

/*
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const exerciseId = searchParams.get("exerciseId")
    const studentId = searchParams.get("studentId")

    console.log("🔍 GET student-answers:", { exerciseId, studentId })

    if (!exerciseId || !studentId) {
      return NextResponse.json({ error: "Missing params" }, { status: 400 })
    }

    // Chercher l'étudiant
    let student = await prisma.student.findUnique({
      where: { id: studentId }
    })

    if (!student) {
      student = await prisma.student.findUnique({
        where: { sessionId: studentId }
      })
    }

    if (!student) {
      console.log("❌ Étudiant non trouvé:", studentId)
      return NextResponse.json([]) // Retourner tableau vide plutôt qu'erreur
    }

    // Version simple si pas de relation avec exercise
    const studentAnswers = await prisma.studentAnswer.findMany({
      where: {
        studentId: student.id,
      }
    })

    // Filtrer côté code si nécessaire (moins efficace mais fonctionne)
    const questions = await prisma.question.findMany({
      where: { exerciseId },
      select: { id: true }
    })
    
    const questionIds = questions.map(q => q.id)
    const filteredAnswers = studentAnswers.filter(answer => 
      questionIds.includes(answer.questionId)
    )

    console.log("✅ Réponses filtrées:", filteredAnswers.length)
    return NextResponse.json(filteredAnswers)

  } catch (error) {
    console.error("❌ Erreur GET:", error)
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 })
  }
}
*/