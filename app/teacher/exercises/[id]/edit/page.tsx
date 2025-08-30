"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Plus, Save, ArrowLeft, Trash2, Home } from "lucide-react";
import Link from "next/link";
import { RichTextEditor } from "@/components/editor/rich-text-editor";
import { useRouter } from "next/navigation";

interface Question {
  id: string;
  content: string;
  expectedAnswer: string;
  showAnswer: boolean;
  order: number;
}

interface Exercise {
  id: string;
  title: string;
  className: string;
  level: string;
  chapter: string;
  professionalSituation: string;
  questions: Question[];
}

export default function EditExercisePage({
  params,
}: {
  params: { id: string };
}) {
  const router = useRouter();
  const [exercise, setExercise] = useState<Exercise | null>(null);
  const [title, setTitle] = useState("");
  const [className, setClassName] = useState("");
  const [level, setLevel] = useState("");
  const [chapter, setChapter] = useState("");
  const [situation, setSituation] = useState("");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchExercise();
  }, [params.id]);

  const fetchExercise = async () => {
    try {
      const response = await fetch(`/api/exercises/${params.id}`);
      if (response.ok) {
        const data = await response.json();
        setExercise(data);
        setTitle(data.title);
        setClassName(data.className);
        setLevel(data.level);
        setChapter(data.chapter);
        setSituation(data.professionalSituation || "");
        setQuestions(
          data.questions.sort((a: Question, b: Question) => a.order - b.order)
        );
      }
    } catch (error) {
      console.error("Erreur lors du chargement de l'exercice:", error);
    } finally {
      setLoading(false);
    }
  };

  const addQuestion = () => {
    const newQuestion: Question = {
      id: `new-${Date.now()}`,
      content: "",
      expectedAnswer: "",
      showAnswer: false,
      order: questions.length,
    };
    setQuestions([...questions, newQuestion]);
  };

  const updateQuestion = (
    id: string,
    field: keyof Question,
    value: string | boolean
  ) => {
    setQuestions(
      questions.map((q) => (q.id === id ? { ...q, [field]: value } : q))
    );
  };

  const removeQuestion = (id: string) => {
    if (questions.length > 1) {
      setQuestions(questions.filter((q) => q.id !== id));
    }
  };

  const saveExercise = async () => {
    if (!title.trim()) {
      alert("Veuillez saisir un titre pour l'exercice");
      return;
    }

    if (!className.trim()) {
      alert("Veuillez saisir le nom de la classe");
      return;
    }

    if (!level.trim()) {
      alert("Veuillez saisir le niveau");
      return;
    }

    if (!chapter.trim()) {
      alert("Veuillez saisir le chapitre");
      return;
    }

    // Vérifier que toutes les questions ont du contenu
    for (let i = 0; i < questions.length; i++) {
      const question = questions[i];
      if (!question.content.trim()) {
        alert(`Veuillez saisir le contenu de la question ${i + 1}`);
        return;
      }
      if (!question.expectedAnswer.trim()) {
        alert(`Veuillez saisir la réponse attendue de la question ${i + 1}`);
        return;
      }
    }

    setSaving(true);
    try {
      const response = await fetch(`/api/exercises/${params.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          className: className.trim().toUpperCase(),
          level: level.trim().toLowerCase(),
          chapter: chapter.trim(),
          professionalSituation: situation,
          questions: questions.map((q, index) => ({
            content: q.content,
            expectedAnswer: q.expectedAnswer,
            showAnswer: q.showAnswer,
            order: index,
          })),
        }),
      });

      if (response.ok) {
        alert("Exercice modifié avec succès !");
        router.push(`/teacher/exercises/${params.id}`);
      } else {
        const error = await response.json();
        alert("Erreur lors de la sauvegarde : " + error.error);
      }
    } catch (error) {
      alert(
        "Erreur lors de la sauvegarde : " +
          (error instanceof Error ? error.message : "Erreur inconnue")
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement de l'exercice...</p>
        </div>
      </div>
    );
  }

  if (!exercise) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card>
          <CardContent className="text-center py-12">
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Exercice non trouvé
            </h3>
            <p className="text-gray-600 mb-4">
              L'exercice demandé n'existe pas ou a été supprimé
            </p>
            <Link href="/teacher/exercises">
              <Button>Retour aux exercices</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-4">
              <Link href={`/teacher/exercises/${params.id}`}>
                <Button variant="outline" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Retour
                </Button>
              </Link>
              <h1 className="text-2xl font-bold text-gray-900">
                Modifier l'exercice
              </h1>
            </div>
            <div className="flex items-center gap-2">
              <Link href="/">
                <Button variant="outline" size="sm">
                  <Home className="w-4 h-4 mr-2" />
                  Accueil
                </Button>
              </Link>
              <Button onClick={saveExercise} disabled={saving}>
                <Save className="w-4 h-4 mr-2" />
                {saving ? "Sauvegarde..." : "Sauvegarder"}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Informations générales */}
          <Card>
            <CardHeader>
              <CardTitle>Informations générales</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="title">Titre de l'exercice</Label>
                    <Input
                      id="title"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="Saisissez le titre de l'exercice"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="className">Classe</Label>
                    <Input
                      id="className"
                      value={className}
                      onChange={(e) => setClassName(e.target.value)}
                      placeholder="Ex: 2ASSP1, 1ASSP1, AGORA"
                      className="mt-1"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Saisissez le nom de la classe (sera converti en
                      majuscules)
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="level">Niveau</Label>
                    <select
                      aria-label="Sélectionner un niveau"
                      id="level"
                      value={level}
                      onChange={(e) => setLevel(e.target.value)}
                      className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Sélectionner un niveau</option>
                      <option value="premiere">Première</option>
                      <option value="terminale">Terminale</option>
                      <option value="bts">BTS</option>
                      <option value="cap">CAP</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="chapter">Chapitre</Label>
                    <Input
                      id="chapter"
                      value={chapter}
                      onChange={(e) => setChapter(e.target.value)}
                      placeholder="Ex: Communication, Gestion, Sciences..."
                      className="mt-1"
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Situation professionnelle */}
          <Card>
            <CardHeader>
              <CardTitle>Situation professionnelle</CardTitle>
            </CardHeader>
            <CardContent>
              <RichTextEditor
                content={situation}
                onChange={setSituation}
                placeholder="Décrivez la situation professionnelle..."
              />
            </CardContent>
          </Card>

          {/* Questions */}
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Questions</CardTitle>
                <Button onClick={addQuestion} size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  Ajouter une question
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {questions.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <p>Aucune question ajoutée</p>
                  <p className="text-sm">
                    Cliquez sur "Ajouter une question" pour commencer
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  {questions.map((question, index) => (
                    <div key={question.id} className="border rounded-lg p-6">
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-medium">
                          Question {index + 1}
                        </h3>
                        {questions.length > 1 && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => removeQuestion(question.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        )}
                      </div>

                      <div className="space-y-4">
                        <div>
                          <Label>Énoncé de la question</Label>
                          <div className="mt-2">
                            <RichTextEditor
                              content={question.content}
                              onChange={(content) =>
                                updateQuestion(question.id, "content", content)
                              }
                              placeholder="Saisissez l'énoncé de la question..."
                            />
                          </div>
                        </div>

                        <Separator />

                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <Label>Réponse attendue</Label>
                            <div className="flex items-center gap-2">
                              <input
                                aria-label="Afficher la réponse aux élèves"
                                type="checkbox"
                                id={`show-answer-${question.id}`}
                                checked={question.showAnswer}
                                onChange={(e) =>
                                  updateQuestion(
                                    question.id,
                                    "showAnswer",
                                    e.target.checked
                                  )
                                }
                                className="rounded"
                              />
                              <Label
                                htmlFor={`show-answer-${question.id}`}
                                className="text-sm"
                              >
                                Afficher aux élèves
                              </Label>
                            </div>
                          </div>
                          <RichTextEditor
                            content={question.expectedAnswer}
                            onChange={(content) =>
                              updateQuestion(
                                question.id,
                                "expectedAnswer",
                                content
                              )
                            }
                            placeholder="Saisissez la réponse attendue..."
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
