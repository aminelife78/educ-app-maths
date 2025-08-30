"use client";

import type React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RichTextEditor } from "@/components/editor/rich-text-editor";
import { ArrowLeft, Plus, Trash2, Save, Home } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Sidebar } from "@/components/teacher/sidebar";

interface Question {
  id: string;
  content: string;
  expectedAnswer: string;
  order: number;
}

export default function CreateExercisePage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("create");
  const [title, setTitle] = useState("");
  const [className, setClassName] = useState("");
  const [level, setLevel] = useState("");
  const [chapter, setChapter] = useState("");
  const [professionalSituation, setProfessionalSituation] = useState("");
  const [questions, setQuestions] = useState<Question[]>([
    { id: "1", content: "", expectedAnswer: "", order: 1 },
  ]);
  const [saving, setSaving] = useState(false);

  const addQuestion = () => {
    const newQuestion: Question = {
      id: Date.now().toString(),
      content: "",
      expectedAnswer: "",
      order: questions.length + 1,
    };
    setQuestions([...questions, newQuestion]);
  };

  const removeQuestion = (id: string) => {
    if (questions.length > 1) {
      setQuestions(questions.filter((q) => q.id !== id));
    }
  };

  const updateQuestion = (id: string, field: keyof Question, value: string) => {
    setQuestions(
      questions.map((q) => (q.id === id ? { ...q, [field]: value } : q))
    );
  };

  // Vérifie si un contenu HTML contient du texte utile, une image ou un tableau
  const validateContent = (html: string) => {
    if (!html || html.trim() === '') {
      return false;
    }
    
    // Vérifier s'il y a des images
    if (/<img\s+[^>]*>/i.test(html)) {
      return true;
    }
    
    // Vérifier s'il y a des tableaux
    if (/<table\s*[^>]*>/i.test(html)) {
      return true;
    }
    
    // Enlever toutes les balises HTML et vérifier s'il reste du texte
    const textOnly = html.replace(/<[^>]*>/g, '').trim();
    
    // Retourner true s'il y a du texte (même un seul caractère)
    return textOnly.length > 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Vérifier si la soumission vient du bon endroit
    const submitter = (e.nativeEvent as SubmitEvent).submitter;
    
    // Si ce n'est pas notre bouton de soumission, ignorer
    if (submitter && !submitter.closest('[type="submit"]')) {
      return;
    }

    // Validation côté front
    for (let i = 0; i < questions.length; i++) {
      if (!validateContent(questions[i].content)) {
        alert(`La question ${i + 1} doit contenir du texte, une image ou un tableau.`);
        return;
      }
      if (!validateContent(questions[i].expectedAnswer)) {
        alert(`La réponse attendue de la question ${i + 1} doit contenir du texte, une image ou un tableau.`);
        return;
      }
    }

    setSaving(true);
    try {
      const response = await fetch("/api/exercises", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          className,
          level,
          chapter,
          professionalSituation,
          questions: questions.map((q, index) => ({
            content: q.content,
            expectedAnswer: q.expectedAnswer,
            order: index + 1,
          })),
        }),
      });

      if (response.ok) {
        const data = await response.json();
        router.push(`/teacher/exercises/${data.id}`);
      } else {
        alert("Erreur lors de la création de l'exercice");
      }
    } catch (error) {
      console.error("Erreur:", error);
      alert("Erreur lors de la création de l'exercice");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="flex-1 ml-64">
        <header className="bg-white shadow-sm border-b">
          <div className="px-6 py-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-4">
                <Link href="/teacher/exercises">
                  <Button type="button" variant="outline" size="sm">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Retour
                  </Button>
                </Link>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">
                    Créer un exercice
                  </h1>
                  <p className="text-gray-600 mt-1">
                    Créez un nouvel exercice pour vos élèves
                  </p>
                </div>
              </div>
              <Link href="/">
                <Button type="button" variant="outline" size="sm">
                  <Home className="w-4 h-4 mr-2" />
                  Accueil
                </Button>
              </Link>
            </div>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Informations générales */}
            <Card>
              <CardHeader>
                <CardTitle>Informations générales</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="title">Titre de l'exercice *</Label>
                    <Input
                      id="title"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="Ex: Analyse de circuit électrique"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="className">Classe *</Label>
                    <Input
                      id="className"
                      value={className}
                      onChange={(e) => setClassName(e.target.value)}
                      placeholder="Ex: 1MELEC, TMELEC..."
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="level">Niveau *</Label>
                    <select
                      id="level"
                      aria-label="Niveau"
                      value={level}
                      onChange={(e) => setLevel(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      required
                    >
                      <option value="">Sélectionner un niveau</option>
                      <option value="seconde">Seconde</option>
                      <option value="premiere">Première</option>
                      <option value="terminale">Terminale</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="chapter">Chapitre *</Label>
                    <Input
                      id="chapter"
                      value={chapter}
                      onChange={(e) => setChapter(e.target.value)}
                      placeholder="Ex: Électricité, Mécanique..."
                      required
                    />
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
                <div className="table-wrapper">
                  <RichTextEditor
                    content={professionalSituation}
                    onChange={setProfessionalSituation}
                    placeholder="Décrivez le contexte professionnel de l'exercice..."
                  />
                </div>
              </CardContent>
            </Card>

            {/* Questions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  Questions
                  <Button type="button" onClick={addQuestion} size="sm">
                    <Plus className="w-4 h-4 mr-2" />
                    Ajouter une question
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {questions.map((question, index) => (
                  <div
                    key={question.id}
                    className="border rounded-lg p-4 space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-medium">
                        Question {index + 1}
                      </h3>
                      {questions.length > 1 && (
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => removeQuestion(question.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                    <div>
                      <Label>Énoncé de la question *</Label>
                      <div className="table-wrapper">
                        <RichTextEditor
                          content={question.content}
                          onChange={(content) =>
                            updateQuestion(question.id, "content", content)
                          }
                          placeholder="Saisissez l'énoncé de la question..."
                        />
                      </div>
                    </div>
                    <div>
                      <Label>Réponse attendue *</Label>
                      <div className="table-wrapper">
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
              </CardContent>
            </Card>

            {/* Boutons d'action */}
            <div className="flex justify-end gap-4">
              <Link href="/teacher/exercises">
                <Button type="button" variant="outline">
                  Annuler
                </Button>
              </Link>
              <Button type="submit" disabled={saving}>
                {saving ? (
                  <>
                    <div className="w-4 h-4 mr-2 animate-spin rounded-full border-2 border-current border-t-transparent" />
                    Création...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    Créer l'exercice
                  </>
                )}
              </Button>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
}