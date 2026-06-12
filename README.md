# GitHub MCP Server für Claude

Ein **Model Context Protocol (MCP) Server** für nahtlose Integration zwischen Claude und deinen GitHub Repositories. Claude kann direkt auf deine Repos zugreifen, Code lesen, neue Dateien erstellen und bestehende Dateien aktualisieren.

## Features

✅ **Code lesen** - Dateien aus deinen Repos anschauen  
✅ **Neue Dateien erstellen** - Von Claude generierte Dateien direkt pushen  
✅ **Dateien editieren** - Bestehende Dateien aktualisieren  
✅ **Repos verwalten** - Alle deine Repos anzeigen und navigieren  
✅ **Automatische Commits** - Mit aussagekräftigen Commit-Nachrichten  

## Installation & Setup

### 1. GitHub Personal Access Token erstellen

1. Gehe zu [GitHub Settings → Developer Settings → Personal Access Tokens](https://github.com/settings/tokens)
2. Klicke auf "Generate new token (classic)"
3. Gib einem Namen ein (z.B. "Claude MCP")
4. Wähle folgende Scopes:
   - ✅ `repo` (Vollzugriff auf Repositories)
   - ✅ `user` (Benutzerinformationen)
5. Klicke "Generate token"
6. **Kopiere den Token sofort** (du kannst ihn später nicht mehr sehen!)

### 2. Repository klonen und abhängigkeiten installieren

```bash
git clone https://github.com/dein-username/github-mcp-server.git
cd github-mcp-server
npm install
```

### 3. Build

```bash
npm run build
```

### 4. In Claude Desktop integrieren

**macOS/Linux:**
Bearbeite `~/.claude/claude_desktop_config.json`:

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

**Windows:**
Bearbeite `%APPDATA%\Claude\claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "github": {
      "command": "node",
      "args": ["C:\\path\\to\\github-mcp-server\\dist\\index.js"],
      "env": {
        "GITHUB_TOKEN": "ghp_xxxxxxxxxxxxxxxxxxxx"
      }
    }
  }
}
```

5. Starte Claude Desktop neu

## Verwendungsbeispiele

### Alle Repos auflisten
```
Zeige mir alle meine GitHub Repositories
```

### Datei lesen
```
Lies die Datei src/App.tsx aus meinem Repo acme/website
```

### Neue Datei erstellen
```
Erstelle eine neue Datei docs/CHANGELOG.md in acme/website mit folgendem Inhalt:
# Changelog
...
```

### Datei aktualisieren
```
Aktualisiere die Datei README.md in acme/website mit neuem Inhalt
```

### Code-Review durchführen
```
Analysiere die Datei src/utils/auth.ts aus acme/api und gib mir Verbesserungsvorschläge
```

## Tools

### `list_repositories`
Zeigt alle deine GitHub Repositories.

**Beispiel:**
```
list_repositories()
```

### `list_files`
Listet Dateien/Verzeichnisse in einem Repo.

**Parameter:**
- `repo` (erforderlich): `owner/repo`
- `path` (optional): Pfad zum Filtern, z.B. `src/`
- `branch` (optional): Branch-Name (default: main)

**Beispiel:**
```
list_files(repo="acme/website", path="src/")
```

### `read_file`
Liest den Inhalt einer Datei.

**Parameter:**
- `repo` (erforderlich): `owner/repo`
- `path` (erforderlich): Dateipfad
- `branch` (optional): Branch-Name (default: main)

**Beispiel:**
```
read_file(repo="acme/website", path="src/App.tsx")
```

### `create_file`
Erstellt eine neue Datei und committed sie.

**Parameter:**
- `repo` (erforderlich): `owner/repo`
- `path` (erforderlich): Dateipfad
- `content` (erforderlich): Dateiinhalt
- `message` (erforderlich): Commit-Nachricht
- `branch` (optional): Branch-Name (default: main)

**Beispiel:**
```
create_file(
  repo="acme/website",
  path="src/components/Button.tsx",
  content="export const Button = () => ...",
  message="Add Button component"
)
```

### `update_file`
Aktualisiert eine bestehende Datei.

**Parameter:**
- `repo` (erforderlich): `owner/repo`
- `path` (erforderlich): Dateipfad
- `content` (erforderlich): Neuer Dateiinhalt
- `message` (erforderlich): Commit-Nachricht
- `branch` (optional): Branch-Name (default: main)

**Beispiel:**
```
update_file(
  repo="acme/website",
  path="src/App.tsx",
  content="// Updated content",
  message="Refactor App component"
)
```

## Sicherheit

⚠️ **Wichtig:**
- Dein GitHub Token hat **vollständigen Zugriff** auf deine Repositories
- Teile den Token **niemals** mit anderen
- Der Token wird nur lokal in der Claude Desktop Config gespeichert
- Wenn du den Token kompromittierst, löschen und regenerieren!

## Troubleshooting

### Token funktioniert nicht
```bash
# Überprüfe, ob der Token korrekt gesetzt ist:
echo $GITHUB_TOKEN
```

### Permission Denied
Stelle sicher, dass dein Token folgende Scopes hat:
- `repo`
- `user`

### Datei nicht gefunden
Verwende `list_files` zuerst, um die exakte Pfade zu sehen.

## Entwicklung

```bash
# Mit ts-node direkt testen:
GITHUB_TOKEN="ghp_xxx" npm run dev

# Oder kompilieren und ausführen:
npm run build
GITHUB_TOKEN="ghp_xxx" npm start
```

## Lizenz

MIT

---

**Viel Spaß mit automatisierter GitHub-Integration in Claude!** 🚀
