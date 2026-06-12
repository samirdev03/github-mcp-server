# GitHub MCP Server - Beispielszenarien

## 1️⃣ Code-Review durch Claude

**Dein Prompt an Claude:**
```
Analysiere die Datei src/api/handlers.ts aus meinem Repo acme/backend.
Gib mir detailliertes Feedback zu:
- Code-Qualität
- Performance-Probleme
- Sicherheitslücken
- Verbesserungsvorschläge
```

**Was passiert:**
1. Claude liest die Datei aus deinem Repo
2. Analysiert den Code
3. Gibt dir detailliertes Feedback

---

## 2️⃣ Automatische Dokumentation generieren

**Dein Prompt an Claude:**
```
Schau dir die Datei src/utils/math.ts in meinem Repo mycompany/utils an.
Erstelle eine ausführliche README.md Dokumentation für diese Utility-Funktionen
und pushe die neue README.md in das Repo mit der Commit-Message "Add comprehensive math utilities documentation"
```

**Was passiert:**
1. Claude liest die Datei
2. Analysiert die Funktionen
3. Generiert Dokumentation
4. Pushed die neue Datei direkt ins Repo

---

## 3️⃣ Code-Snippets aus verschiedenen Repos sammeln

**Dein Prompt an Claude:**
```
Ich möchte eine Sammlung von Best-Practices erstellen.

Schau dir folgende Dateien an:
1. src/middleware/auth.ts aus repo1/backend
2. src/utils/validation.ts aus repo2/utils
3. src/config/environment.ts aus repo3/config

Erstelle dann eine neue Datei best-practices.md in repo1/backend mit den wertvollsten Patterns aus allen drei Dateien.
```

**Was passiert:**
1. Claude liest alle 3 Dateien
2. Extrahiert Best-Practices
3. Erstellt eine neue Datei mit Beispielen
4. Pushed sie automatisch

---

## 4️⃣ Dateien aktualisieren basierend auf Anforderungen

**Dein Prompt an Claude:**
```
Die Datei config.json in mycompany/api braucht ein Update:
- Neue API-Endpoint: /api/v2/users
- Neue Datenbank: postgresql://prod-db.internal:5432
- Erhöhe den Timeout von 30s auf 60s

Lese die aktuelle config.json, aktualisiere sie entsprechend und pushe mit der Nachricht "Update API configuration for v2 endpoints"
```

**Was passiert:**
1. Claude liest die aktuelle Konfiguration
2. Macht die erforderlichen Updates
3. Pushed die neue Version automatisch

---

## 5️⃣ Boilerplate/Template automatisch erstellen

**Dein Prompt an Claude:**
```
Erstelle ein neues TypeScript React Component Boilerplate in meinem Repo website/components.

Die Datei soll heißen: src/components/Modal.tsx

Nutze folgende Best-Practices:
- TypeScript mit vollständigen Types
- React Hooks (useState, useEffect)
- TailwindCSS für Styling
- Accessibility (ARIA-Labels)
- JSDoc Dokumentation

Commit-Message: "Add Modal component template"
```

**Was passiert:**
1. Claude generiert ein professionelles Component
2. Mit Best-Practices
3. Pushed direkt in dein Repo

---

## 6️⃣ Mehrere Repos synchronisieren

**Dein Prompt an Claude:**
```
Ich möchte eine gemeinsame CONTRIBUTING.md Datei in mehreren Repositories haben.

Erstelle eine CONTRIBUTING.md mit:
- Wie man die Entwicklungsumgebung aufbaut
- Pull Request Process
- Code Style Guidelines
- Testing Requirements

Dann pushe diese Datei mit der Nachricht "Add standardized CONTRIBUTING guidelines" in:
1. mycompany/backend
2. mycompany/frontend
3. mycompany/utils
```

**Was passiert:**
1. Claude erstellt eine professionelle CONTRIBUTING.md
2. Pushed sie in alle 3 Repositories
3. Alles mit aussagekräftigen Commits

---

## 7️⃣ Dependency Updates dokumentieren

**Dein Prompt an Claude:**
```
Schau dir die package.json aus mycompany/api an.

Erstelle dann ein CHANGELOG-Update (update-log.md) mit:
- Alle Dependencies die älter als 6 Monate sind
- Verfügbare Major Updates
- Sicherheitsupdates
- Empfohlene Update-Strategie

Pushe die update-log.md mit der Message "Document dependency update recommendations"
```

**Was passiert:**
1. Claude analysiert alle Dependencies
2. Identifiziert Updates
3. Erstellt Dokumentation
4. Pushed ins Repo

---

## 8️⃣ Fehler-Fixes in mehreren Dateien

**Dein Prompt an Claude:**
```
Der Fehler "TypeError: Cannot read property 'name' of undefined" tritt in mehreren Dateien auf.

Lese die folgenden Dateien aus mycompany/backend:
- src/models/User.ts
- src/models/Post.ts  
- src/models/Comment.ts

Implementiere null-checks an allen kritischen Stellen um diesen Fehler zu verhindern.
Aktualisiere dann alle drei Dateien mit der Commit-Message "Add null-safety checks to prevent TypeError"
```

**Was passiert:**
1. Claude liest alle Dateien
2. Identifiziert die problematischen Stellen
3. Fügt Null-Checks ein
4. Pushed alle Updates mit einem Commit

---

## 9️⃣ Performance-Optimierungen implementieren

**Dein Prompt an Claude:**
```
Lese die Datei src/utils/dataProcessor.ts aus mycompany/analytics

Diese Funktion iteriert 3x über ein großes Array. Das ist ineffizient.

Optimiere den Code um:
- Nur 1x über das Array zu iterieren
- Caching zu nutzen falls möglich
- Die Performance-Charakteristiken dokumentieren

Pushe dann mit der Message "Optimize dataProcessor to reduce array iterations from 3 to 1"
```

**Was passiert:**
1. Claude liest und analysiert den Code
2. Refaktoriert ihn für bessere Performance
3. Pusht die optimierte Version

---

## 🔟 Neue Features implementieren

**Dein Prompt an Claude:**
```
Ich möchte ein neues Feature in meinem mycompany/utils Repository hinzufügen:

Ein utility für String-Manipulation mit folgenden Funktionen:
- slugify(string) - Konvertiert zu URL-safe Format
- truncate(string, length) - Schneidet String ab mit Ellipsis
- camelCase(string) - Konvertiert zu camelCase
- pascalCase(string) - Konvertiert zu PascalCase

Erstelle die Dateien:
1. src/string-utils.ts (mit allen Funktionen + TypeDoc)
2. tests/string-utils.test.ts (mit Unit Tests)

Pushe mit der Message "Add comprehensive string utility functions with tests"
```

**Was passiert:**
1. Claude erstellt das Feature mit Best-Practices
2. Schreibt auch Tests
3. Pusht beides ins Repo

---

## Pro-Tipps 💡

### 1. Spezifische Anweisungen geben
```
❌ "Verbessere diesen Code"
✅ "Refaktoriere diesen Code für bessere Lesbarkeit und füge JSDoc-Kommentare hinzu"
```

### 2. Context geben
```
❌ "Erstelle eine Datei"
✅ "Erstelle eine Datei, die zu unserem bestehenden Architecture Pattern passt"
```

### 3. Mehrere Files kombinieren
```
Claude kann aus mehreren Repos lesen und dann eine neue Datei erstellen,
die alles kombiniert - nutze das!
```

### 4. Iteration ist okay
```
1. Claude liest eine Datei
2. Du gibst Feedback: "Das ist gut, aber ändere noch X"
3. Claude aktualisiert die Datei basierend auf deinem Feedback
```

---

## Fehlerbehandlung

Falls etwas schiefgeht:

### Datei nicht gefunden?
```
Claude: "Zeige mir alle Dateien in mycompany/backend/src"
```

### Token ungültig?
```
- Regeneriere einen neuen GitHub Token
- Aktualisiere claude_desktop_config.json
- Starte Claude Desktop neu
```

### Commit fehlgeschlagen?
```
- Überprüfe ob die Datei existiert (create_file vs update_file)
- Stelle sicher dass keine Merge-Konflikte existieren
- Versuche es von einem frischen Branch
```

---

Viel Spaß mit automatisierter GitHub-Integration! 🚀
