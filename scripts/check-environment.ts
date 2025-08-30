async function checkEnvironment() {
  console.log("🔍 Environment Check")
  console.log("=".repeat(40))

  // Vérifier les variables d'environnement
  const databaseUrl = process.env.DATABASE_URL

  console.log("\n📋 Environment Variables:")
  console.log(`   DATABASE_URL: ${databaseUrl ? "✅ Set" : "❌ Missing"}`)

  if (databaseUrl) {
    console.log(`   URL Preview: ${databaseUrl.substring(0, 20)}...`)

    // Analyser l'URL
    try {
      const url = new URL(databaseUrl)
      console.log(`   Protocol: ${url.protocol}`)
      console.log(`   Host: ${url.hostname}`)
      console.log(`   Port: ${url.port || "default"}`)
      console.log(`   Database: ${url.pathname.substring(1)}`)
    } catch (error) {
      console.log("   ⚠️ Invalid DATABASE_URL format")
    }
  } else {
    console.log("\n💡 To set DATABASE_URL:")
    console.log("   1. Create a .env file in your project root")
    console.log('   2. Add: DATABASE_URL="postgresql://user:password@localhost:5432/dbname"')
    console.log("   3. Replace with your actual database credentials")
  }

  console.log("\n🔧 Next Steps:")
  console.log("   1. Ensure DATABASE_URL is set")
  console.log("   2. Run: npx prisma generate")
  console.log("   3. Run: npx prisma db push")
  console.log("   4. Test with: npm run db:init")

  return {
    databaseUrl: !!databaseUrl,
    ready: !!databaseUrl,
  }
}

// Exécuter la vérification
if (require.main === module) {
  checkEnvironment()
}

export { checkEnvironment }
