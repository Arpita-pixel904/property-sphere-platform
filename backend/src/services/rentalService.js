import { db } from "../store/memoryStore.js";

export function generateId(prefix, list) {
  return `${prefix}-${Date.now().toString().slice(-4)}${list.length + 1}`;
}

export function findPropertyById(id) {
  return db.properties.find((p) => p.id === id);
}