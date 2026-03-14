import { useEffect, useState } from "react"
import type { Photo } from "../types/photo"
import { PHOTOS_API } from "../constants/api"

export const useFetchPhotos = () => {

  const [photos, setPhotos] = useState<Photo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {

    const fetchPhotos = async () => {

      try {

        const response = await fetch(PHOTOS_API)
        //if we dont get any response it throws error 
        if (!response.ok) {
          throw new Error("Failed to fetch photos");
        
        }
        //it fetches the data if there is no error
        const data = await response.json()
        
        setPhotos(data)

      } catch (err) {

        setError("Failed to load photos")

      } finally {

        setLoading(false)

      }
    }

    fetchPhotos()

  }, []) //render one time when the component mounts

  return { photos, loading, error }
}