-- Script d'initialisation pour PostgreSQL
-- Créer la base de données si elle n'existe pas
CREATE DATABASE IF NOT EXISTS educational_platform;

-- Se connecter à la base de données
\c educational_platform;

-- Créer les extensions nécessaires
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Vérifier que tout fonctionne
SELECT 'Database initialized successfully' as status;
