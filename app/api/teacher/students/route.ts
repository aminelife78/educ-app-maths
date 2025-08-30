import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(request: NextRequest) {
  try {
    console.log("🔍 Récupération des données étudiantes pour le teacher")
    
    // Récupérer tous les étudiants avec leurs réponses
    const students = await prisma.student.findMany({
      include: {
        exercise: {
          select: {
            id: true,
            title: true,
            className: true,
            chapter: true,
            code: true,
            level: true,
            questions: {
              select: {
                id: true,
                content: true,
                expectedAnswer: true,
                order: true,
              }
            }
          }
        },
        answers: {
          include: {
            question: {
              select: {
                id: true,
                content: true,
                expectedAnswer: true,
                order: true,
              }
            }
          }
        }
      },
      orderBy: {
        lastActiveAt: 'desc'
      }
    })

    // Formater les données pour le frontend
    const formattedStudents = students.map(student => {
      const totalQuestions = student.exercise?.questions?.length || 0
      const answeredQuestions = student.answers.filter(answer => 
        answer.content && answer.content.trim().length > 0
      ).length
      
      const completionRate = totalQuestions > 0 ? Math.round((answeredQuestions / totalQuestions) * 100) : 0
      
      let status: 'completed' | 'in-progress' | 'not-started'
      if (completionRate === 100) {
        status = 'completed'
      } else if (completionRate > 0) {
        status = 'in-progress'
      } else {
        status = 'not-started'
      }

      return {
        id: student.id,
        nickname: student.nickname,
        className: student.className,
        exerciseId: student.exerciseId,
        exerciseTitle: student.exercise?.title || 'Exercice supprimé',
        exerciseChapter: student.exercise?.chapter || 'N/A',
        exerciseCode: student.exercise?.code || 'N/A',
        lastActiveAt: student.lastActiveAt?.toISOString() || student.createdAt.toISOString(),
        answers: student.answers.map(answer => ({
          id: answer.id,
          questionId: answer.questionId,
          content: answer.content,
          createdAt: answer.createdAt.toISOString(),
          updatedAt: answer.updatedAt.toISOString(),
          question: answer.question
        })),
        completionRate,
        status,
        totalQuestions,
        answeredQuestions
      }
    })

    console.log(`✅ ${formattedStudents.length} étudiants récupérés`)
    return NextResponse.json(formattedStudents)
    
  } catch (error) {
    console.error("❌ Erreur lors de la récupération des données étudiantes:", error)
    return NextResponse.json(
      { error: "Erreur lors de la récupération des données" },
      { status: 500 }
    )
  }
}