import { openDB } from 'idb'
import type { DBSchema } from 'idb'
import { durations, isValidRange, operations, presets } from './drill'
import type { Result, Setup } from './drill'

interface MentalistDB extends DBSchema {
  rounds: { key: string; value: Result; indexes: { 'by-drill': string } }
}

let database: ReturnType<typeof openDB<MentalistDB>> | undefined
function connect() {
  database ??= openDB<MentalistDB>('mentalist', 1, {
    upgrade(db) {
      db.createObjectStore('rounds', { keyPath: 'id' }).createIndex('by-drill', 'drillKey')
    },
    blocking() {
      void database?.then(db => db.close())
      database = undefined
    },
    terminated() { database = undefined },
  }).catch(error => {
    database = undefined
    throw error
  })
  return database
}

export async function saveResult(result: Result) {
  await (await connect()).put('rounds', result)
}

export async function listResults(key?: string) {
  const db = await connect()
  return key ? db.getAllFromIndex('rounds', 'by-drill', key) : db.getAll('rounds')
}

const preferenceKey = 'mentalist.setup.v1'

export function lastSetup(): Setup | undefined {
  try {
    const value = localStorage.getItem(preferenceKey)
    if (!value) return undefined
    const stored = JSON.parse(value) as Setup | null
    if (!stored || !durations.includes(stored.duration) ||
      !Array.isArray(stored.ops) || stored.ops.length === 0 ||
      new Set(stored.ops).size !== stored.ops.length ||
      !stored.ops.every(op => operations.some(({ id }) => id === op)) ||
      (stored.preset !== 'Custom' && !Object.hasOwn(presets, stored.preset)) ||
      !Array.isArray(stored.ranges) || stored.ranges.length !== 4 ||
      !stored.ranges.every(range => Array.isArray(range) && range.length === 2 && isValidRange(range))) {
      return undefined
    }
    return stored
  } catch {
    return undefined
  }
}

export function rememberSetup(setup: Setup) {
  try { localStorage.setItem(preferenceKey, JSON.stringify(setup)) } catch { /* Play remains available. */ }
}
