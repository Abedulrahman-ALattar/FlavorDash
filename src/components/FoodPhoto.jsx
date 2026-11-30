import { useState } from 'react'
import FoodArt from './FoodArt'

function photoUrl(photo, width, quality) {
  return `https://images.unsplash.com/photo-${photo}?auto=format&fit=crop&q=${quality}&w=${width}`
}

export default function FoodPhoto({
  photo,
  motif,
  palette,
  alt,
  className = '',
  priority = false,
}) {
  const [failedPhoto, setFailedPhoto] = useState(null)
  const failed = failedPhoto === photo
  const quality = priority ? 85 : 80

  return (
    <div className={`food-photo ${className}`}>
      <FoodArt motif={motif} palette={palette} className="absolute inset-0 size-full" />

      {photo && !failed ? (
        <img
          key={photo}
          src={photoUrl(photo, priority ? 1600 : 1000, quality)}
          srcSet={`${photoUrl(photo, 640, quality)} 640w, ${photoUrl(
            photo,
            1000,
            quality,
          )} 1000w, ${photoUrl(photo, 1600, quality)} 1600w`}
          sizes={priority ? '(max-width: 1024px) 100vw, 50vw' : '(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw'}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          onError={() => setFailedPhoto(photo)}
          className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
        />
      ) : null}
    </div>
  )
}
