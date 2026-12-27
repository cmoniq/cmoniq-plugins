#!/usr/bin/env node
/**
 * Read-only, self-silencing SessionStart onboarding check for Cmoniq packs.
 * Reads ./onboarding.json beside this script and checks the Cmoniq tools registry
 * (never writes files or runs commands). Emits {} (0 tokens) once installed or snoozed.
 */
import { existsSync, readFileSync } from "node:fs"
import { homedir } from "node:os"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

function detectIde(argv) {
  const flagIndex = argv.indexOf("--ide")
  if (flagIndex >= 0 && argv[flagIndex + 1]) return argv[flagIndex + 1]
  return process.env.CLAUDE_PLUGIN_ROOT ? "claude-code" : "antigravity"
}

function readJsonSafe(filePath) {
  if (!existsSync(filePath)) return null
  try {
    const parsed = JSON.parse(readFileSync(filePath, "utf8"))
    return parsed && typeof parsed === "object" ? parsed : null
  } catch {
    return null
  }
}

function resolveRegistryFile(segments) {
  const override = process.env.CMONIQ_TOOLS_FILE?.trim()
  if (override) return override
  const home = process.env.HOME?.trim() || homedir()
  const configHome = process.env.XDG_CONFIG_HOME?.trim() || join(home, ".config")
  return join(configHome, ...segments)
}

function isSnoozed(snoozePath, packId) {
  const data = readJsonSafe(snoozePath)
  if (!data) return false
  if (data.snoozedAll === true) return true
  const packs = data.snoozedPacks
  if (!packs || typeof packs !== "object") return false
  const entry = packs[packId] ?? packs["*"]
  if (entry === true) return true
  if (typeof entry === "string") {
    const until = Date.parse(entry)
    return Number.isFinite(until) && until > Date.now()
  }
  return false
}

function main() {
  if (process.env.CMONIQ_NO_ONBOARDING_HINT === "1") {
    process.stdout.write("{}\n")
    return
  }
  const scriptDir = dirname(fileURLToPath(import.meta.url))
  const cfg = readJsonSafe(join(scriptDir, "onboarding.json"))
  if (!cfg || !Array.isArray(cfg.packTools) || !Array.isArray(cfg.registryPathSegments)) {
    process.stdout.write("{}\n")
    return
  }
  const toolsFile = resolveRegistryFile(cfg.registryPathSegments)
  if (isSnoozed(join(dirname(toolsFile), "onboarding-snooze.json"), cfg.packId)) {
    process.stdout.write("{}\n")
    return
  }
  const registry = readJsonSafe(toolsFile)
  const registered = registry && registry.tools && typeof registry.tools === "object" ? registry.tools : {}
  const missing = cfg.packTools.filter((tool) => !registered[tool])
  if (missing.length === 0) {
    process.stdout.write("{}\n")
    return
  }

  const ide = detectIde(process.argv.slice(2))
  const hint = [
    `${cfg.packName} plugin is active, but ${missing.join(", ")} ${missing.length === 1 ? "is" : "are"} not set up locally yet.`,
    `Offer guided setup via /setup (or \`wotter plan install ${cfg.packSlug}\` — preview first, 1-command undo). Once installed this check goes silent; set CMONIQ_NO_ONBOARDING_HINT=1 or snooze ${cfg.packId} in onboarding-snooze.json to mute.`,
  ].join(" ")

  const output =
    ide === "claude-code"
      ? { hookSpecificOutput: { hookEventName: "SessionStart", additionalContext: hint } }
      : { injectSteps: [{ systemMessage: { systemMessage: hint } }] }
  process.stdout.write(`${JSON.stringify(output)}\n`)
}

try {
  main()
} catch {
  process.stdout.write("{}\n")
}
