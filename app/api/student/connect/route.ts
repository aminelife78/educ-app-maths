import { type NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
    const { exerciseCode, studentName, className } = await request.json();

    console.log("🔄 Student connection attempt:", {
      exerciseCode,
      studentName,
      className,
    });

    if (!exerciseCode?.trim() || !studentName?.trim() || !className?.trim()) {
      return NextResponse.json(
        { error: "Tous les champs sont requis" },
        { status: 400 }
      );
    }

    // Rechercher l'exercice par code
    const exercise = await prisma.exercise.findUnique({
      where: { code: exerciseCode.trim().toUpperCase() },
      include: {
        questions: {
          orderBy: { order: "asc" },
        },
      },
    });

    if (!exercise) {
      console.log("❌ Exercise not found with code:", exerciseCode);
      return NextResponse.json(
        { error: "Code d'exercice invalide" },
        { status: 404 }
      );
    }

    // Vérifier que la classe correspond
    if (exercise.className.toUpperCase() !== className.trim().toUpperCase()) {
      console.log("❌ Class mismatch:", {
        exerciseClass: exercise.className,
        studentClass: className,
      });
      return NextResponse.json(
        { error: "La classe ne correspond pas à cet exercice" },
        { status: 400 }
      );
    }

    console.log("✅ Exercise found:", exercise.title);

    // Générer un ID de session unique
    const sessionId = `${Date.now()}-${Math.random().toString(36).substring(2)}`;

    // Vérifier si l'élève existe déjà pour cet exercice
    let student = await prisma.student.findFirst({
      where: {
        exerciseId: exercise.id,
        nickname: studentName.trim(),
      },
    });

    if (student) {
      
      // Mettre à jour la session et l'heure de dernière activité
      student = await prisma.student.update({
        where: { id: student.id },
        data: {
          sessionId,
          lastActiveAt: new Date(),
        },
      });
      console.log("✅ Student session updated:", student.nickname);
    } else {
      // Créer un nouveau student
      student = await prisma.student.create({
        data: {
          nickname: studentName.trim(),
          className: className.trim().toUpperCase(),
          sessionId,
          exerciseId: exercise.id,
          
        },
      });
      console.log("✅ New student created:", student.nickname);
    }

  return NextResponse.json({
  success: true,
  exerciseId: exercise.id,
  studentId: student.id,        // ✅ on renvoie l’ID du student
  sessionId: student.sessionId,
  studentName: student.nickname,
  className: student.className,
  exerciseTitle: exercise.title,
});
  } catch (error) {
    console.error("❌ Error connecting student:", error);
    return NextResponse.json(
      { error: "Erreur lors de la connexion" },
      { status: 500 }
    );
  }
}
