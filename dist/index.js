#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { CallToolRequestSchema, ListToolsRequestSchema, } from "@modelcontextprotocol/sdk/types.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
// GitHub API Konfiguration
const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const GITHUB_API = "https://api.github.com";
if (!GITHUB_TOKEN) {
    throw new Error("GITHUB_TOKEN Umgebungsvariable ist erforderlich");
}
// GitHub API Helper Funktionen
async function githubFetch(endpoint, options = {}) {
    const url = `${GITHUB_API}${endpoint}`;
    const headers = {
        Authorization: `Bearer ${GITHUB_TOKEN}`,
        Accept: "application/vnd.github.v3+json",
        "User-Agent": "GitHub-MCP-Server",
        ...options.headers,
    };
    const response = await fetch(url, {
        ...options,
        headers,
    });
    if (!response.ok) {
        const error = await response.text();
        throw new Error(`GitHub API Error: ${response.status} - ${error}`);
    }
    return response.json();
}
async function listRepositories() {
    const repos = await githubFetch("/user/repos?per_page=100");
    return repos
        .map((r) => `${r.full_name} (${r.description || "Keine Beschreibung"})`)
        .join("\n");
}
async function listFiles(repo, path = "", branch = "main") {
    const endpoint = `/repos/${repo}/contents/${path}?ref=${branch}`;
    const contents = await githubFetch(endpoint);
    if (!Array.isArray(contents)) {
        return `${path} ist eine Datei, nicht ein Verzeichnis`;
    }
    return contents
        .map((item) => `${item.type === "dir" ? "[DIR]" : "[FILE]"} ${item.name}`)
        .join("\n");
}
async function readFile(repo, path, branch = "main") {
    const endpoint = `/repos/${repo}/contents/${path}?ref=${branch}`;
    const response = await githubFetch(endpoint);
    if (response.type === "dir") {
        return `${path} ist ein Verzeichnis, keine Datei`;
    }
    return Buffer.from(response.content, "base64").toString("utf-8");
}
async function getFileSha(repo, path, branch = "main") {
    try {
        const endpoint = `/repos/${repo}/contents/${path}?ref=${branch}`;
        const response = await githubFetch(endpoint);
        return response.sha;
    }
    catch {
        return "";
    }
}
async function createFile(repo, path, content, message, branch = "main") {
    const endpoint = `/repos/${repo}/contents/${path}`;
    const response = await githubFetch(endpoint, {
        method: "PUT",
        body: JSON.stringify({
            message,
            content: Buffer.from(content).toString("base64"),
            branch,
        }),
    });
    return `Datei erstellt: ${response.content.html_url}`;
}
async function updateFile(repo, path, content, message, branch = "main") {
    const sha = await getFileSha(repo, path, branch);
    if (!sha) {
        throw new Error(`Datei ${path} existiert nicht. Nutze create_file stattdessen.`);
    }
    const endpoint = `/repos/${repo}/contents/${path}`;
    const response = await githubFetch(endpoint, {
        method: "PUT",
        body: JSON.stringify({
            message,
            content: Buffer.from(content).toString("base64"),
            sha,
            branch,
        }),
    });
    return `Datei aktualisiert: ${response.content.html_url}`;
}
// MCP Server Setup
const server = new Server({
    name: "github-mcp-server",
    version: "1.0.0",
}, {
    capabilities: {
        tools: {},
    },
});
// Handler für Tool-Liste
server.setRequestHandler(ListToolsRequestSchema, async () => {
    return {
        tools: [
            {
                name: "list_repositories",
                description: "Listet alle GitHub Repositories des authentifizierten Benutzers auf",
                inputSchema: {
                    type: "object",
                    properties: {},
                    required: [],
                },
            },
            {
                name: "list_files",
                description: "Listet alle Dateien in einem Repository (mit Pfad-Filterung möglich)",
                inputSchema: {
                    type: "object",
                    properties: {
                        repo: {
                            type: "string",
                            description: "Repository im Format 'owner/repo'",
                        },
                        path: {
                            type: "string",
                            description: "Optionaler Dateipfad zum Filtern (z.B. 'src/' für nur src-Verzeichnis)",
                        },
                        branch: {
                            type: "string",
                            description: "Branch zum Abfragen (default: main)",
                        },
                    },
                    required: ["repo"],
                },
            },
            {
                name: "read_file",
                description: "Liest den Inhalt einer Datei aus einem Repository",
                inputSchema: {
                    type: "object",
                    properties: {
                        repo: {
                            type: "string",
                            description: "Repository im Format 'owner/repo'",
                        },
                        path: {
                            type: "string",
                            description: "Pfad zur Datei",
                        },
                        branch: {
                            type: "string",
                            description: "Branch zum Abfragen (default: main)",
                        },
                    },
                    required: ["repo", "path"],
                },
            },
            {
                name: "create_file",
                description: "Erstellt eine neue Datei in einem Repository und committed sie",
                inputSchema: {
                    type: "object",
                    properties: {
                        repo: {
                            type: "string",
                            description: "Repository im Format 'owner/repo'",
                        },
                        path: {
                            type: "string",
                            description: "Pfad für die neue Datei",
                        },
                        content: {
                            type: "string",
                            description: "Dateiinhalt",
                        },
                        message: {
                            type: "string",
                            description: "Commit-Nachricht",
                        },
                        branch: {
                            type: "string",
                            description: "Branch zum Committen (default: main)",
                        },
                    },
                    required: ["repo", "path", "content", "message"],
                },
            },
            {
                name: "update_file",
                description: "Aktualisiert eine bestehende Datei in einem Repository und committed die Änderung",
                inputSchema: {
                    type: "object",
                    properties: {
                        repo: {
                            type: "string",
                            description: "Repository im Format 'owner/repo'",
                        },
                        path: {
                            type: "string",
                            description: "Pfad zur zu aktualisierenden Datei",
                        },
                        content: {
                            type: "string",
                            description: "Neuer Dateiinhalt",
                        },
                        message: {
                            type: "string",
                            description: "Commit-Nachricht",
                        },
                        branch: {
                            type: "string",
                            description: "Branch zum Committen (default: main)",
                        },
                    },
                    required: ["repo", "path", "content", "message"],
                },
            },
        ],
    };
});
// Handler für Tool-Calls
server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;
    try {
        let result;
        switch (name) {
            case "list_repositories":
                result = await listRepositories();
                break;
            case "list_files":
                result = await listFiles(args.repo, args.path || "", args.branch || "main");
                break;
            case "read_file":
                result = await readFile(args.repo, args.path, args.branch || "main");
                break;
            case "create_file":
                result = await createFile(args.repo, args.path, args.content, args.message, args.branch || "main");
                break;
            case "update_file":
                result = await updateFile(args.repo, args.path, args.content, args.message, args.branch || "main");
                break;
            default:
                result = `Unbekanntes Tool: ${name}`;
        }
        return {
            content: [
                {
                    type: "text",
                    text: result,
                },
            ],
        };
    }
    catch (error) {
        return {
            content: [
                {
                    type: "text",
                    text: `Fehler: ${error instanceof Error ? error.message : String(error)}`,
                },
            ],
            isError: true,
        };
    }
});
// Server starten
async function main() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error("GitHub MCP Server läuft...");
}
main().catch(console.error);
//# sourceMappingURL=index.js.map