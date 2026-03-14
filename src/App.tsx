import { useCallback, useMemo, useReducer, useState, useEffect } from "react"


import { useFetchPhotos } from "./hooks/useFetchPhotos"


import { favouritesReducer } from "./reducers/favouritesReducer"


import { getFavourites, saveFavourites } from "./utils/localStorage"

import Gallery from "./components/gallery/Gallery"
import SearchBar from "./components/search/SearchBar"
import Spinner from "./components/ui/Spinner"

import type { Photo } from "./types/photo"


 function App() {

  // We use the useFetchPhotos hook to fetch the photos from the API
  // The hook returns the photos, a loading state and an error state
  const { photos, loading, error } = useFetchPhotos()

  // We use the useState hook to store the search term in the state
  const [search, setSearch] = useState("")

  // We use the useReducer hook to store the favourites in the state
  // The useReducer hook takes the favouritesReducer and an initial state
  // The reducer will handle the state of the favourites
  const [favourites, dispatch] = useReducer(
    favouritesReducer,
    [],
    getFavourites // The initial state is fetched from the localStorage using the getFavourites function
  )

  // We use the useEffect hook to save the favourites in the localStorage when the favourites state changes
  useEffect(() => {
    // We call the saveFavourites function with the current state of the favourites
    saveFavourites(favourites)
  }, [favourites]) // The effect will run when the favourites state changes

  // We use the useCallback hook to memoize the handleSearch function
  // The handleSearch function will be called when the search term changes
  const handleSearch = useCallback((value: string) => {
    // We set the search term in the state
    setSearch(value)
  }, [])

  // We use the useMemo hook to memoize the data in the filteredPhotos array

  const filteredPhotos = useMemo(() => {
    // We filter the photos based on the search term
    const searchTerm = search.toLowerCase().trim()
    return photos.filter(photo =>
      // We check if the author of the photo includes the search term
      photo.author?.toLowerCase().includes(searchTerm)
    )
  }, [photos, search]) // The memo will be recalculated when the photos or search term changes

  // We use the toggleFavourite function to toggle the favourite state of a photo
  const toggleFavourite = (photo: Photo) => {
    // We dispatch an action to the favouritesReducer to toggle the favourite state of the photo
    dispatch({ type: "TOGGLE_FAVOURITE", payload: photo })
  }

  // We use the JSX to render the application
  if (loading) return <div className="flex justify-center items-center w-full min-h-screen"><Spinner /></div> // We render a spinner when the application is loading
  if (error) return <p className="flex justify-center items-center w-full min-h-screen text-red-500 text-4xl">{error}</p> // We render an error message when the application encounters an error
  return (

    <div className="max-w-7xl mx-auto p-6">

      <h1 className="text-2xl font-bold mb-4">
        Photo Gallery
      </h1>

      <SearchBar
        value={search}
        onChange={handleSearch}
      />

      <Gallery
        photos={filteredPhotos}
        favourites={favourites}
        onToggleFavourite={toggleFavourite}
      />
   
    </div>

  )
}

export default App
