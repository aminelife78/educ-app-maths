"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function SignInPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // Simulation d'une connexion (remplacez par votre logique d'authentification)
    setTimeout(() => {
      if (email && password) {
        // Stocker une session simple
        localStorage.setItem(
          "teacherSession",
          JSON.stringify({
            email,
            name: "Enseignant",
            signedInAt: new Date().toISOString(),
          }),
        )
        router.push("/teacher")
      } else {
        alert("Veuillez remplir tous les champs")
      }
      setLoading(false)
    }, 1000)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">Connexion Enseignant</h2>
          <p className="mt-2 text-sm text-gray-600">Connectez-vous pour accéder à votre espace enseignant</p>
        </div>
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-center">Se connecter</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSignIn} className="space-y-4">
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="votre@email.com"
                  required
                />
              </div>
              <div>
                <Label htmlFor="password">Mot de passe</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                />
              </div>
              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700" disabled={loading}>
                {loading ? "Connexion..." : "Se connecter"}
              </Button>
            </form>
            <div className="mt-4 text-center">
              <Link href="/sign-up" className="text-blue-600 hover:text-blue-700 text-sm">
                Pas encore de compte ? S'inscrire
              </Link>
            </div>
            <div className="mt-4 text-center">
              <Link href="/" className="text-gray-600 hover:text-gray-700 text-sm">
                Retour à l'accueil
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
