# GitHub MCP Server - Detaillierte Installationsanleitung

## Schritt 1: GitHub Personal Access Token erstellen

### Warum ein Token?
Dein Token ist wie ein Passwort, das Claude nutzt, um auf deine Repositories zugreifen zu dürfen.

### So erstellst du einen Token:

1. **Gehe zu GitHub Einstellungen:**
   - Klick auf dein Profilbild (oben rechts auf github.com)
   - Wähle "Settings"
   - Gehe zu "Developer settings" (linkes Menü, ganz unten)
   - Klick auf "Personal access tokens" → "Tokens (classic)"

2. **Neuen Token erstellen:**
   - Klick "Generate new token (classic)"
   - **Token name:** z.B. "Claude MCP Server"
   - **Expiration:** "90 days" oder "No expiration" (je nach Vorliebe)

3. **Erforderliche Scopes wählen:**
   
   ```
   ✅ repo
      ✅ repo (Vollzugriff auf private Repositories)
      ✅ repo:status
      ✅ repo_deployment
      ✅ public_repo
   
   ✅ user
      ✅ read:user
      ✅ user:email
   ```

4. **Token generieren:**
   - Klick "Generate token"
   - 🔴 **WICHTIG:** Kopiere den Token SOFORT und speichere ihn sicher!
   - Du kannst ihn nachher nicht mehr sehen!

### Token-Format:
Der Token sieht so aus:
```
ghp_1234567890abcdefghijklmnopqrstuvwxyz
```

---

## Schritt 2: Repository herunterladen

Wähle einen Ort auf deinem Computer, wo du das Repository speichern möchtest:

```bash
# Beispiel: Im Documents Verzeichnis
cd ~/Documents

# Repository klonen
git clone https://github.com/dein-username/github-mcp-server.git
cd github-mcp-server
```

---

## Schritt 3: Abhängigkeiten installieren

```bash
# Node.js Abhängigkeiten installieren
npm install

# Kompilieren
npm run build
```

**Überprüfen, ob es funktioniert hat:**
```bash
ls dist/
# sollte "index.js" zeigen
```

---

## Schritt 4: Claude Desktop konfigurieren

Die Konfiguration unterscheidet sich je nach Betriebssystem:

### 🍎 macOS / 🐧 Linux

1. **Öffne die Konfigurationsdatei:**
   ```bash
   nano ~/.claude/claude_desktop_config.json
   ```
   
   Falls die Datei nicht existiert:
   ```bash
   mkdir -p ~/.claude
   touch ~/.claude/claude_desktop_config.json
   ```

2. **Füge GitHub MCP Server hinzu:**
   
   Wenn die Datei leer ist, kopiere das hier:
   ```json
   {
     "mcpServers": {
       "github": {
         "command": "node",
         "args": ["/path/to/github-mcp-server/dist/index.js"],
         "env": {
           "GITHUB_TOKEN": "ghp_xxxxxxxxxxxxxxxxxxxx"
         }
       }
     }
   }
   ```

3. **Werte ersetzen:**
   - `/path/to/github-mcp-server` → **Pfad wo du das Repo geklont hast**
     
     Beispiel:
     ```
     /Users/deinname/Documents/github-mcp-server
     /home/deinname/Documents/github-mcp-server
     ```
   
   - `ghp_xxxxxxxxxxxxxxxxxxxx` → **Dein GitHub Token**

4. **Speichern und beenden:**
   - Drücke `Ctrl+X`
   - Drücke `Y` zum Speichern
   - Drücke `Enter`

### 🪟 Windows

1. **Öffne die Konfigurationsdatei:**
   - Drücke `Win + R`
   - Tippe: `notepad %APPDATA%\Claude\claude_desktop_config.json`
   - Falls die Datei nicht existiert, öffne den Editor und speichere die Datei dort

2. **Füge GitHub MCP Server hinzu:**
   ```json
   {
     "mcpServers": {
       "github": {
         "command": "node",
         "args": ["C:\\Pfad\\Zu\\github-mcp-server\\dist\\index.js"],
         "env": {
           "GITHUB_TOKEN": "ghp_xxxxxxxxxxxxxxxxxxxx"
         }
       }
     }
   }
   ```

3. **Werte ersetzen:**
   - `C:\Pfad\Zu\github-mcp-server` → **Vollständiger Windows-Pfad zu deinem Repository**
     
     Beispiel:
     ```
     C:\Users\DeinName\Documents\github-mcp-server
     ```
   
   - `ghp_xxxxxxxxxxxxxxxxxxxx` → **Dein GitHub Token**

4. **Speichern:**
   - `Ctrl+S`

---

## Schritt 5: Claude Desktop neu starten

1. Claude Desktop komplett schließen
2. Starten Sie Claude Desktop erneut
3. Öffne ein neues Chat-Fenster

---

## Schritt 6: Testen, ob es funktioniert

Schreibe in Claude folgende Nachricht:

```
Zeige mir alle meine GitHub Repositories
```

Wenn alles richtig konfiguriert ist, solltest du eine Liste deiner Repos sehen!

---

## Häufige Probleme und Lösungen

### ❌ "GITHUB_TOKEN Umgebungsvariable ist erforderlich"

**Problem:** Der Token ist nicht richtig in der Konfiguration gesetzt.

**Lösung:**
1. Überprüfe nochmal die `claude_desktop_config.json`
2. Stelle sicher, dass der Token zwischen den Anführungszeichen ist: `"GITHUB_TOKEN": "ghp_xxx"`
3. Starte Claude Desktop neu
4. Versuche es erneut

### ❌ "node: command not found"

**Problem:** Node.js ist nicht installiert.

**Lösung:**
1. Installiere Node.js von https://nodejs.org/
2. Wähle die LTS-Version (Long Term Support)
3. Nach Installation, starte Terminal neu
4. Versuche `npm install` erneut

### ❌ "Command failed"

**Problem:** Der Pfad zu `index.js` ist falsch.

**Lösung:**
1. Überprüfe den exakten Pfad:
   
   **macOS/Linux:**
   ```bash
   pwd  # Zeigt aktuellen Pfad
   ls dist/index.js  # Überprüfe ob Datei existiert
   ```
   
   **Windows:**
   ```cmd
   cd /d C:\path\to\github-mcp-server
   dir dist\index.js
   ```

2. Kopiere den Pfad aus dem Terminal in die Konfiguration

### ❌ "401 Unauthorized"

**Problem:** Der GitHub Token ist ungültig oder abgelaufen.

**Lösung:**
1. Gehe zu https://github.com/settings/tokens
2. Kontrolliere, dass der Token nicht abgelaufen ist
3. Falls abgelaufen, generiere einen neuen Token
4. Ersetze den Token in `claude_desktop_config.json`
5. Starte Claude Desktop neu

### ❌ "404 Not Found"

**Problem:** Ein Repository mit dem eingegebenen Namen existiert nicht.

**Lösung:**
1. Verwende den exakten Repo-Namen (case-sensitive)
2. Probiere zuerst: `Zeige mir alle meine GitHub Repositories`
3. Nutze dann den exakten Namen aus der Liste

---

## Was wird mit deinen Daten gemacht?

✅ **Sicher:**
- Der Token wird nur lokal auf deinem Computer gespeichert
- Claude greift nur auf GitHub zu, wenn du es anforderst
- Keine Daten gehen an Dritte

⚠️ **Beachte:**
- Mit dem Token können alle deine Repositories gelesen/geschrieben werden
- Behandle den Token wie ein Passwort

---

## Nächste Schritte

Nach erfolgreicher Installation kannst du Claude folgende Dinge sagen:

```
Lies die Datei README.md aus meinem Repo username/repo-name
```

```
Erstelle eine neue Datei test.py in username/repo-name mit diesem Code:
print("Hello World")
```

```
Aktualisiere die Datei config.json mit neuen Einstellungen
```

Viel Spaß! 🚀
