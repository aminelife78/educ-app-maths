import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient({
  log: ["query", "error", "warn", "info"],
})

async function createTestExercise() {
  try {
    console.log("🎯 Creating test exercise...")
    console.log("=".repeat(40))

    await prisma.$connect()
    console.log("✅ Connected to database")

    // Générer un code unique
    const generateCode = () => {
      return Math.random().toString(36).substring(2, 8).toUpperCase()
    }

    let code = generateCode()
    let existingExercise = await prisma.exercise.findUnique({ where: { code } })

    while (existingExercise) {
      code = generateCode()
      existingExercise = await prisma.exercise.findUnique({ where: { code } })
    }

    console.log(`🔑 Generated unique code: ${code}`)

    // Créer l'exercice de test
    const testExercise = await prisma.exercise.create({
      data: {
        title: "Test - Mathématiques Appliquées",
        className: "2ASSP1",
        professionalSituation: `
          <p><strong>Situation professionnelle :</strong></p>
          <p>Vous travaillez dans un laboratoire d'analyses médicales. Votre responsable vous demande de préparer différentes solutions pour les analyses de routine.</p>
          <p>Vous devez maîtriser les calculs de concentration et de dilution pour garantir la précision des résultats.</p>
        `,
        code,
        questions: {
          create: [
            {
              content: `
                <p><strong>Question 1 :</strong></p>
                <p>Vous devez préparer 200mL d'une solution à 8% en mélangeant :</p>
                <ul>
                  <li>Une solution A à 15%</li>
                  <li>Une solution B à 3%</li>
                </ul>
                <p>Calculez les volumes nécessaires de chaque solution.</p>
              `,
              expectedAnswer: `
                <p><strong>Réponse :</strong></p>
                <p>Soit x le volume de solution A (15%) et y le volume de solution B (3%)</p>
                <p><strong>Équations :</strong></p>
                <ul>
                  <li>x + y = 200 (volume total)</li>
                  <li>0,15x + 0,03y = 0,08 × 200 = 16 (quantité de soluté)</li>
                </ul>
                <p><strong>Résolution :</strong></p>
                <p>De la première équation : y = 200 - x</p>
                <p>En substituant : 0,15x + 0,03(200 - x) = 16</p>
                <p>0,15x + 6 - 0,03x = 16</p>
                <p>0,12x = 10</p>
                <p>x = 83,33 mL de solution A</p>
                <p>y = 116,67 mL de solution B</p>
              `,
              showAnswer: true,
              order: 0,
            },
            {
              content: `
                <p><strong>Question 2 :</strong></p>
                <p>Expliquez l'importance de la précision dans les calculs de concentration en laboratoire médical.</p>
                <p>Donnez deux exemples concrets de conséquences d'une erreur de calcul.</p>
              `,
              expectedAnswer: `
                <p><strong>Importance de la précision :</strong></p>
                <p>La précision des calculs de concentration est cruciale car elle impacte directement :</p>
                <ul>
                  <li>La fiabilité des résultats d'analyses</li>
                  <li>La sécurité des patients</li>
                  <li>La qualité des soins</li>
                </ul>
                <p><strong>Exemples de conséquences :</strong></p>
                <ol>
                  <li><strong>Faux négatif :</strong> Une solution trop diluée peut ne pas détecter une pathologie présente</li>
                  <li><strong>Faux positif :</strong> Une solution trop concentrée peut donner un résultat anormalement élevé</li>
                </ol>
              `,
              showAnswer: false,
              order: 1,
            },
            {
              content: `
                <p><strong>Question 3 :</strong></p>
                <p>Vous devez diluer 50mL d'une solution mère à 25% pour obtenir une solution fille à 5%.</p>
                <p>Quel volume d'eau distillée devez-vous ajouter ?</p>
              `,
              expectedAnswer: `
                <p><strong>Calcul de dilution :</strong></p>
                <p>Formule : C₁ × V₁ = C₂ × V₂</p>
                <p>Où :</p>
                <ul>
                  <li>C₁ = 25% (concentration initiale)</li>
                  <li>V₁ = 50 mL (volume initial)</li>
                  <li>C₂ = 5% (concentration finale)</li>
                  <li>V₂ = ? (volume final)</li>
                </ul>
                <p><strong>Calcul :</strong></p>
                <p>25 × 50 = 5 × V₂</p>
                <p>1250 = 5 × V₂</p>
                <p>V₂ = 250 mL</p>
                <p><strong>Volume d'eau à ajouter :</strong> 250 - 50 = 200 mL</p>
              `,
              showAnswer: true,
              order: 2,
            },
          ],
        },
      },
      include: {
        questions: {
          orderBy: { order: "asc" },
        },
      },
    })

    console.log("✅ Test exercise created successfully!")
    console.log(`📝 Title: ${testExercise.title}`)
    console.log(`🔑 Code: ${testExercise.code}`)
    console.log(`🏫 Class: ${testExercise.className}`)
    console.log(`❓ Questions: ${testExercise.questions.length}`)
    console.log(`📅 Created: ${testExercise.createdAt}`)

    console.log("\n🎯 Test this exercise:")
    console.log(`1. Go to teacher exercises page to see it listed`)
    console.log(`2. Use code "${testExercise.code}" in student page`)
    console.log(`3. Check if it appears in display exercises`)

    return testExercise
  } catch (error) {
    console.error("❌ Failed to create test exercise:", error)
    return { error: error instanceof Error ? error.message : "Unknown error" }
  } finally {
    await prisma.$disconnect()
  }
}

// Exécuter la création si ce script est appelé directement
if (require.main === module) {
  createTestExercise()
}

export { createTestExercise }
