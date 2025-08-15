// simple localStorage-backed "API" to keep the frontend self-contained
import { v4 as uuidv4 } from 'uuid'

const KEYS = {
  inventories: 'smartshelf_inventories',
  categories: 'smartshelf_categories',
  locations: 'smartshelf_locations'
}

function read(key) {
  const raw = localStorage.getItem(key)
  return raw ? JSON.parse(raw) : []
}
function write(key, arr) {
  localStorage.setItem(key, JSON.stringify(arr))
}

export async function getAll() {
  const inventories = read(KEYS.inventories)
  const categories = read(KEYS.categories)
  const locations = read(KEYS.locations)
  // ensure IDs exist
  return { inventories, categories, locations }
}

/* Inventories */
export async function addInventory(item) {
  const list = read(KEYS.inventories)
  const newItem = { ...item, id: uuidv4(), createdAt: Date.now() }
  list.unshift(newItem)
  write(KEYS.inventories, list)
  return newItem
}
export async function updateInventory(id, patch) {
  const list = read(KEYS.inventories)
  const idx = list.findIndex(i => i.id === id)
  if (idx === -1) throw new Error('Not found')
  list[idx] = { ...list[idx], ...patch, updatedAt: Date.now() }
  write(KEYS.inventories, list)
  return list[idx]
}
export async function deleteInventory(id) {
  const list = read(KEYS.inventories)
  write(KEYS.inventories, list.filter(i => i.id !== id))
}

/* Categories */
export async function addCategory({ name }) {
  const list = read(KEYS.categories)
  const newItem = { id: uuidv4(), name }
  list.unshift(newItem)
  write(KEYS.categories, list)
  return newItem
}
export async function updateCategory(id, patch) {
  const list = read(KEYS.categories)
  const idx = list.findIndex(x => x.id === id)
  if (idx === -1) throw new Error('Not found')
  list[idx] = { ...list[idx], ...patch }
  write(KEYS.categories, list)
  return list[idx]
}
export async function deleteCategory(id) {
  const list = read(KEYS.categories)
  write(KEYS.categories, list.filter(c => c.id !== id))
}

/* Locations */
export async function addLocation({ name }) {
  const list = read(KEYS.locations)
  const newItem = { id: uuidv4(), name }
  list.unshift(newItem)
  write(KEYS.locations, list)
  return newItem
}
export async function updateLocation(id, patch) {
  const list = read(KEYS.locations)
  const idx = list.findIndex(x => x.id === id)
  if (idx === -1) throw new Error('Not found')
  list[idx] = { ...list[idx], ...patch }
  write(KEYS.locations, list)
  return list[idx]
}
export async function deleteLocation(id) {
  const list = read(KEYS.locations)
  write(KEYS.locations, list.filter(l => l.id !== id))
}
