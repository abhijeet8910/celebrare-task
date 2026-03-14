import type { Photo } from "../../types/photo"

interface Props { //interface defines the shape of an object
  photo: Photo
  isFavourite: boolean
  onToggle: (photo: Photo) => void
}

const PhotoCard = ({
  photo,
  isFavourite,
  onToggle
}: Props) => {

  return (

    <div className="border rounded-2xl overflow-hidden shadow-md shadow-pink-300">

      <img
        src={`https://picsum.photos/id/${photo.id}/400/300`}
        loading="lazy"
        alt={photo.author}
        className="w-full h-60 object-cover"
      />

      <div className="p-3 flex justify-between items-center">

        <p className="text-sm">{photo.author}</p>

        <button
          onClick={() => onToggle(photo)}
          className="text-xl"
        >
          {isFavourite ? "❤️" : "🤍"}
        </button>

      </div>

    </div>

  )
}

export default PhotoCard