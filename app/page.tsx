"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, GraduationCap, Users, Target, FileText, Settings } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                EduPlatform
              </h1>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="#features" className="text-gray-600 hover:text-gray-900 transition-colors">
                Fonctionnalités
              </Link>
              <Link href="#about" className="text-gray-600 hover:text-gray-900 transition-colors">
                À propos
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Plateforme Éducative
            <span className="block text-3xl text-gray-600 mt-2">Interactive et Moderne</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Créez des exercices interactifs avec du contenu enrichi, gérez vos classes et suivez les progrès de vos
            élèves en temps réel.
          </p>
        </div>

        {/* Main Navigation Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <Card className="group hover:shadow-2xl transition-all duration-300 border-0 bg-gradient-to-br from-blue-50 to-blue-100 hover:from-blue-100 hover:to-blue-200">
            <CardHeader className="text-center pb-4">
              <div className="mx-auto w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <GraduationCap className="w-10 h-10 text-white" />
              </div>
              <CardTitle className="text-3xl text-gray-900 mb-3">Espace Enseignant</CardTitle>
              <CardDescription className="text-lg text-gray-600">
                Créez des exercices avec éditeur enrichi, tableaux, images et formules. Gérez vos classes et suivez les
                réponses des élèves.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center pt-4">
              <Link href="/teacher">
                <Button
                  size="lg"
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-lg py-6"
                >
                  Accéder à l'espace enseignant
                </Button>
              </Link>
              <div className="flex justify-center gap-4 mt-4 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <FileText className="w-4 h-4" />
                  Exercices
                </span>
                <span className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  Classes
                </span>
                <span className="flex items-center gap-1">
                  <Target className="w-4 h-4" />
                  Suivi
                </span>
              </div>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-2xl transition-all duration-300 border-0 bg-gradient-to-br from-green-50 to-green-100 hover:from-green-100 hover:to-green-200">
            <CardHeader className="text-center pb-4">
              <div className="mx-auto w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <BookOpen className="w-10 h-10 text-white" />
              </div>
              <CardTitle className="text-3xl text-gray-900 mb-3">Espace Élève</CardTitle>
              <CardDescription className="text-lg text-gray-600">
                Accédez aux exercices avec un code, répondez avec des outils avancés et consultez les corrections.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center pt-4">
              <Link href="/student">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full border-2 border-green-600 text-green-700 hover:bg-green-600 hover:text-white text-lg py-6 bg-transparent"
                >
                  Accéder à l'espace élève
                </Button>
              </Link>
              <div className="flex justify-center gap-4 mt-4 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <Settings className="w-4 h-4" />
                  Code d'accès
                </span>
                <span className="flex items-center gap-1">
                  <FileText className="w-4 h-4" />
                  Réponses
                </span>
                <span className="flex items-center gap-1">
                  <Target className="w-4 h-4" />
                  Corrections
                </span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Features Section */}
        <section id="features" className="mb-16">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Fonctionnalités Principales</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 bg-white/60 backdrop-blur-sm hover:bg-white/80 transition-all duration-300">
              <CardHeader className="text-center">
                <div className="mx-auto w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center mb-4">
                  <FileText className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl">Éditeur Enrichi</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-center">
                  Créez du contenu avec Tiptap : tableaux avancés, listes, images redimensionnables, formules
                  mathématiques et bien plus.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 bg-white/60 backdrop-blur-sm hover:bg-white/80 transition-all duration-300">
              <CardHeader className="text-center">
                <div className="mx-auto w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center mb-4">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl">Gestion des Classes</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-center">
                  Organisez vos exercices par filière, suivez les réponses des élèves et gérez la visibilité des
                  corrections.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 bg-white/60 backdrop-blur-sm hover:bg-white/80 transition-all duration-300">
              <CardHeader className="text-center">
                <div className="mx-auto w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-600 rounded-full flex items-center justify-center mb-4">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl">Suivi en Temps Réel</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-center">
                  Consultez les réponses des élèves en temps réel, affichez ou masquez les corrections selon vos
                  besoins.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="text-center">
          <Card className="border-0 bg-gradient-to-r from-gray-50 to-gray-100 p-8">
            <CardContent>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Une Plateforme Moderne</h3>
              <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
                EduPlatform révolutionne la création et la gestion d'exercices pédagogiques. Avec son interface
                intuitive et ses outils avancés, créez des contenus riches et interactifs qui engagent vos élèves et
                facilitent l'apprentissage.
              </p>
            </CardContent>
          </Card>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white/80 backdrop-blur-sm border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600">
            <p>&copy; 2024 EduPlatform. Plateforme éducative moderne et interactive.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
