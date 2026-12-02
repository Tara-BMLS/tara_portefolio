import { Redis } from '@upstash/redis'
import { createRequire } from 'module'

// require() plutôt qu'un import JSON ESM : évite toute dépendance à la
// version de Node du runtime serverless pour le support de `with { type: "json" }`.
const require = createRequire(import.meta.url)
const initialProfile = require('../../src/data/profile.json')
const initialProjects = require('../../src/data/projects.json')
const initialEducation = require('../../src/data/education.json')
const initialSkills = require('../../src/data/skills.json')
const initialExperience = require('../../src/data/experience.json')

// La base d'origine (préfixe KV) a été archivée par Upstash ; la nouvelle est
// connectée avec le préfixe REDIS. On la privilégie et on garde KV en secours.
const redis = process.env.REDIS_KV_REST_API_URL
  ? new Redis({
      url: process.env.REDIS_KV_REST_API_URL,
      token: process.env.REDIS_KV_REST_API_TOKEN
    })
  : Redis.fromEnv()

const RESOURCES = {
  profile: { key: 'portfolio:profile', seed: initialProfile },
  projects: { key: 'portfolio:projects', seed: initialProjects },
  education: { key: 'portfolio:education', seed: initialEducation },
  skills: { key: 'portfolio:skills', seed: initialSkills },
  experience: { key: 'portfolio:experience', seed: initialExperience }
}

export const RESOURCE_NAMES = Object.keys(RESOURCES)

export function isValidResource(name) {
  return Object.prototype.hasOwnProperty.call(RESOURCES, name)
}

export async function getResource(name) {
  const { key, seed } = RESOURCES[name]
  const value = await redis.get(key)
  return value === null || value === undefined ? seed : value
}

export async function setResource(name, data) {
  const { key } = RESOURCES[name]
  await redis.set(key, data)
  return data
}

export async function getAllData() {
  const entries = await Promise.all(
    RESOURCE_NAMES.map(async (name) => [name, await getResource(name)])
  )
  return Object.fromEntries(entries)
}

export function getSeedData() {
  return Object.fromEntries(RESOURCE_NAMES.map((name) => [name, RESOURCES[name].seed]))
}

export async function resetAllData() {
  await Promise.all(RESOURCE_NAMES.map((name) => redis.del(RESOURCES[name].key)))
  return getAllData()
}
