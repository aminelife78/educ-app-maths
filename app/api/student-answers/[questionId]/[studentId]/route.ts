// import { type NextRequest, NextResponse } from "next/server"
// import { prisma } from "@/lib/prisma"

// export async function GET(request: NextRequest) {
//   try {
//     const { searchParams } = new URL(request.url)
//     const studentId = searchParams.get("studentId")
//     const exerciseId = searchParams.get("exerciseId")

//     // Si on a un studentId, on récupère toutes ses réponses
//     if (studentId) {
//       const student = await prisma.student.findUnique({
//         where: { sessionId: studentId },
//         include: {
//           answers: exerciseId ? {
//             where: {
//               question: {
//                 exerciseId: exerciseId
//               }
//             }
//           } : true,
//         },
//       })

//       if (!student) {
//         return NextResponse.json([])
//       }

//       return NextResponse.json(student.answers)
//     }

//     // Si on a seulement un exerciseId, on a besoin de créer/trouver un étudiant temporaire
//     if (exerciseId) {
//       const tempStudentId = "student-temp-id"
      
//       // Vérifier si l'étudiant temporaire existe déjà pour cet exercice
//       let student = await prisma.student.findUnique({
//         where: { sessionId: tempStudentId },
//         include: {
//           answers: {
//             where: {
//               question: {
//                 exerciseId: exerciseId
//               }
//             }
//           },
//         },
//       })

//       if (!student) {
//         // Récupérer l'exercice pour avoir les infos nécessaires
//         const exercise = await prisma.exercise.findUnique({
//           where: { id: exerciseId }
//         })

//         if (!exercise) {
//           return NextResponse.json({ error: "Exercise not found" }, { status: 404 })
//         }

//         // Créer l'étudiant temporaire
//         student = await prisma.student.create({
//           data: {
//             sessionId: tempStudentId,
//             nickname: "Étudiant Temporaire",
//             className: exercise.className, // Utiliser la classe de l'exercice
//             exerciseId: exerciseId,
//           },
//           include: {
//             answers: true,
//           },
//         })
//       }

//       return NextResponse.json(student.answers)
//     }

//     return NextResponse.json({ error: "studentId or exerciseId is required" }, { status: 400 })
//   } catch (error) {
//     console.error("Error fetching student answers:", error)
//     return NextResponse.json({ error: "Failed to fetch answers" }, { status: 500 })
//   }
// }