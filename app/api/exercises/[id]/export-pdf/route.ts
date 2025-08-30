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

    // Générer le HTML pour l'impression
    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>${exercise.title}</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; line-height: 1.6; }
            .header { border-bottom: 2px solid #333; padding-bottom: 10px; margin-bottom: 20px; }
            .title { font-size: 24px; font-weight: bold; margin: 0; }
            .meta { color: #666; font-size: 14px; margin-top: 5px; }
            .situation { background: #f5f5f5; padding: 15px; border-radius: 5px; margin: 20px 0; }
            .question { margin: 30px 0; padding: 20px; border: 1px solid #ddd; border-radius: 5px; }
            .question-title { font-weight: bold; font-size: 18px; margin-bottom: 10px; }
            .question-content { margin: 15px 0; }
            .answer-space { border: 1px solid #ccc; min-height: 100px; margin: 15px 0; padding: 10px; }
            .expected-answer { background: #e8f5e8; padding: 10px; border-radius: 5px; margin-top: 15px; }
            @media print { body { margin: 0; } }
          </style>
        </head>
        <body>
          <div class="header">
            <h1 class="title">${exercise.title}</h1>
            <div class="meta">
              Classe: ${exercise.className} | Code: ${exercise.code} | 
              Date: ${new Date().toLocaleDateString("fr-FR")}
            </div>
          </div>
          
          ${
            exercise.professionalSituation
              ? `
            <div class="situation">
              <h2>Situation professionnelle</h2>
              ${exercise.professionalSituation}
            </div>
          `
              : ""
          }
          
          ${exercise.questions
            .map(
              (question, index) => `
            <div class="question">
              <div class="question-title">Question ${index + 1}</div>
              <div class="question-content">${question.content}</div>
              <div class="answer-space">
                <em>Espace de réponse</em>
              </div>
              ${
                question.showAnswer
                  ? `
                <div class="expected-answer">
                  <strong>Réponse attendue :</strong><br>
                  ${question.expectedAnswer}
                </div>
              `
                  : ""
              }
            </div>
          `,
            )
            .join("")}
        </body>
      </html>
    `

    return new NextResponse(html, {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
      },
    })
  } catch (error) {
    console.error("Error generating PDF:", error)
    return NextResponse.json({ error: "Failed to generate PDF" }, { status: 500 })
  }
}
