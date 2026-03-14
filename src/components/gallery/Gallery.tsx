import type { Photo } from "../../types/photo"
import PhotoCard from "./PhotoCard"

interface Props {
  photos: Photo[]
  favourites: Photo[]
  onToggleFavourite: (photo: Photo) => void
}

/**
 * The Gallery component renders a grid of PhotoCard components.
 * It takes in an array of photos, an array of favourites and an onToggleFavourite function.
 * If the photos array is empty, it renders a message indicating that no photos were found.
 * Otherwise, it renders a grid of PhotoCard components.
 * Each PhotoCard component is passed the photo object, a boolean indicating whether the photo is a favourite and the onToggleFavourite function.
 */
const Gallery = ({
  photos,
  favourites,
  onToggleFavourite
}: Props) => {

//* If the photos array is empty, it renders a message indicating that no photos were found.
  if (photos.length === 0) {
    return (
      <div className="text-center py-10 text-gray-500">
        <p className="text-xl font-semibold mb-2">No photos found</p>
        <p>Try adjusting your search criteria.</p>
      </div>
    )
  }

  return (

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

      {photos.map(photo => {

        // Check if the photo is a favourite by checking if it exists in the favourites array
        const isFavourite =
          favourites.some(f => f.id === photo.id)

        // Render a PhotoCard component for each photo
        return (
          <PhotoCard
            key={photo.id}
            photo={photo}
            isFavourite={isFavourite}
            onToggle={onToggleFavourite}
          />
        )

      })}

    </div>

  )

}

export default Gallery
