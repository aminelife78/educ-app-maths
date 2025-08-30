"use client";

import type React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Users, ArrowRight, AlertCircle, Home } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function StudentPage() {
  const router = useRouter();
  const [exerciseCode, setExerciseCode] = useState("");
  const [studentName, setStudentName] = useState("");
  const [className, setClassName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleConnect = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!exerciseCode.trim() || !studentName.trim() || !className.trim()) {
      setError("Veuillez remplir tous les champs");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/student/connect", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          exerciseCode: exerciseCode.trim(),
          studentName: studentName.trim(),
          className: className.trim(),
        }),
      });

      const data = await response.json();
      console.log("Response data:", data);

      if (response.ok) {
        // Sauvegarder la session dans localStorage
        localStorage.setItem(
          "studentSession",
          JSON.stringify({
            exerciseId: data.exerciseId,
            sessionId: data.sessionId,
            studentName: data.studentName,
            className: data.className,
            exerciseTitle: data.exerciseTitle,
            studentId: data.studentId,
          })
        );

        // ✅ Redirection adaptée à votre structure actuelle avec query parameter
        router.push(
          `/student/exercise/${data.exerciseId}?studentId=${data.studentId}`
        );
      } else {
        setError(data.error || "Erreur lors de la connexion");
      }
    } catch (error) {
      console.error("Erreur de connexion:", error);
      setError("Erreur de connexion au serveur");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="shadow-xl border-0">
          <CardHeader className="text-center pb-2">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <BookOpen className="w-8 h-8 text-white" />
            </div>
            <CardTitle className="text-2xl font-bold text-gray-900">
              Connexion Élève
            </CardTitle>
            <p className="text-gray-600 mt-2">
              Accédez à votre exercice en saisissant les informations demandées
            </p>
          </CardHeader>
          <CardContent className="pt-6">
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex items-center gap-2 text-red-800">
                  <AlertCircle className="w-5 h-5" />
                  <span className="font-medium">Erreur</span>
                </div>
                <p className="text-red-700 mt-1 text-sm">{error}</p>
              </div>
            )}

            <form onSubmit={handleConnect} className="space-y-6">
              <div>
                <Label
                  htmlFor="exerciseCode"
                  className="text-sm font-medium text-gray-700"
                >
                  Code de l'exercice *
                </Label>
                <Input
                  id="exerciseCode"
                  type="text"
                  value={exerciseCode}
                  onChange={(e) =>
                    setExerciseCode(e.target.value.toUpperCase())
                  }
                  placeholder="Ex: ABC123"
                  className="mt-2 text-center font-mono text-lg tracking-wider"
                  maxLength={6}
                  required
                />
                <p className="text-xs text-gray-500 mt-1">
                  Code fourni par votre enseignant
                </p>
              </div>

              <div>
                <Label
                  htmlFor="className"
                  className="text-sm font-medium text-gray-700"
                >
                  Votre classe/filière *
                </Label>
                <Input
                  id="className"
                  type="text"
                  value={className}
                  onChange={(e) => setClassName(e.target.value)}
                  placeholder="Ex: 2ASSP1, 1ASSP1, AGORA"
                  className="mt-2"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">
                  Doit correspondre exactement à la classe de l'exercice
                </p>
              </div>

              <div>
                <Label
                  htmlFor="studentName"
                  className="text-sm font-medium text-gray-700"
                >
                  Votre nom/prénom *
                </Label>
                <Input
                  id="studentName"
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="Ex: Marie Dupont"
                  className="mt-2"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">
                  Utilisé pour identifier vos réponses
                </p>
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 h-12"
              >
                {loading ? (
                  <div className="flex items-center gap-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    Connexion...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    Se connecter à l'exercice
                    <ArrowRight className="w-5 h-5" />
                  </div>
                )}
              </Button>
            </form>

            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="text-center">
                <Link href="/">
                  <Button
                    variant="outline"
                    size="sm"
                    className="bg-transparent"
                  >
                    <Home className="w-4 h-4 mr-2" />
                    Retour à l'accueil
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="mt-6 text-center">
          <div className="bg-white/80 backdrop-blur-sm rounded-lg p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-800 mb-2">
              💡 Comment ça marche ?
            </h3>
            <ul className="text-xs text-gray-600 space-y-1 text-left">
              <li>• Demandez le code d'exercice à votre enseignant</li>
              <li>• Saisissez votre classe exactement comme indiqué</li>
              <li>
                • Utilisez votre vrai nom pour que l'enseignant vous reconnaisse
              </li>
              <li>• Vos réponses sont sauvegardées automatiquement</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
