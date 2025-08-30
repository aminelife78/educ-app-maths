"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertCircle, CheckCircle, Loader2 } from "lucide-react"

export default function MigratePage() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<{
    success: boolean
    message: string
    migratedCount?: number
  } | null>(null)

  const runMigration = async () => {
    setLoading(true)
    setResult(null)

    try {
      const response = await fetch("/api/migrate", {
        method: "POST",
      })

      const data = await response.json()
      setResult(data)
    } catch (error) {
      setResult({
        success: false,
        message: "Erreur de connexion lors de la migration",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-orange-500" />
              Migration des codes d'exercices
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <p className="text-sm text-yellow-800">
                <strong>Attention :</strong> Cette migration va générer des codes uniques pour tous les exercices qui
                n'en ont pas. Cette opération est sûre et peut être exécutée plusieurs fois.
              </p>
            </div>

            <Button onClick={runMigration} disabled={loading} className="w-full">
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Migration en cours...
                </>
              ) : (
                "Lancer la migration"
              )}
            </Button>

            {result && (
              <div
                className={`border rounded-lg p-4 ${
                  result.success ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  {result.success ? (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-red-600" />
                  )}
                  <span className={`font-medium ${result.success ? "text-green-800" : "text-red-800"}`}>
                    {result.success ? "Migration réussie" : "Erreur de migration"}
                  </span>
                </div>
                <p className={`text-sm ${result.success ? "text-green-700" : "text-red-700"}`}>{result.message}</p>
                {result.migratedCount !== undefined && (
                  <p className="text-sm text-green-600 mt-1">{result.migratedCount} exercice(s) mis à jour</p>
                )}
              </div>
            )}

            <div className="text-sm text-gray-600">
              <p>
                <strong>Que fait cette migration ?</strong>
              </p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>Trouve tous les exercices sans code de partage</li>
                <li>Génère des codes uniques de 6 caractères</li>
                <li>Met à jour la base de données</li>
                <li>Vérifie l'unicité de chaque code</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
