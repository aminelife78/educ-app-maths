const { execFile } = require("child_process");
const fs = require("fs");
const zlib = require("zlib");
const path = require("path");

const user = "postgres";
const password = "Moimoi22";
const host = "localhost";
const port = "5432"; // bien en chaîne
const database = "mathseducs";

// Chemin complet vers pg_dump.exe
const pgDumpPath = "C:\\Program Files\\PostgreSQL\\17\\bin\\pg_dump.exe";

// Dossier de sauvegarde
const backupDir = path.join(__dirname, "..", "backups");
if (!fs.existsSync(backupDir)) fs.mkdirSync(backupDir);

// Nom fichier SQL temporaire
const rawFileName = `backup_${Date.now()}.sql`;
const rawFilePath = path.join(backupDir, rawFileName);

console.log("⏳ Sauvegarde en cours...");

const child = execFile(
  pgDumpPath,
  ["-U", user, "-h", host, "-p", port, database],
  { env: { ...process.env, PGPASSWORD: password } },
  (error, stdout, stderr) => {
    if (error) {
      console.error("❌ Erreur pendant la sauvegarde :", error);
      return;
    }

    // Sauvegarde SQL
    fs.writeFileSync(rawFilePath, stdout);
    console.log(`✅ Sauvegarde SQL créée : ${rawFilePath}`);

    // Compression .gz
    const compressedFilePath = `${rawFilePath}.gz`;
    fs.createReadStream(rawFilePath)
      .pipe(zlib.createGzip())
      .pipe(fs.createWriteStream(compressedFilePath))
      .on("finish", () => {
        fs.unlinkSync(rawFilePath);
        console.log(`🗜️ Sauvegarde compressée : ${compressedFilePath}`);
      });
  }
);
