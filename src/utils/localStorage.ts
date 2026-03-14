import type { Photo } from "../types/photo"

const STORAGE_KEY = "favourite_photos"

export const getFavourites = (): Photo[] => {
  const data = localStorage.getItem(STORAGE_KEY)
  return data ? JSON.parse(data) : []
}

export const saveFavourites = (photos: Photo[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(photos))
}