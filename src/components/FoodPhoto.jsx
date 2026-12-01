import { useEffect, useState } from 'react'
import FoodArt from './FoodArt'

function photoUrl(photo, width, quality) {
  return `https://images.unsplash.com/photo-${photo}?auto=format&fit=crop&q=${quality}&w=${width}`
}

export default function FoodPhoto({
  photo,
  alt,
  motif,
  palette,
  className = '',
  priority = false,
}) {
  const [failedPhoto, setFailedPhoto] = useState(null)
  const [isOnline, setIsOnline] = useState(true)
  const quality = priority ? 85 : 80

  useEffect(() => {
    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)
    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)
    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  const showOnline = photo && !failedPhoto && isOnline

  return (
    <div className={`food-photo ${className}`}>
      {showOnline ? (
        <img
          key={photo}
          src={photoUrl(photo, priority ? 1600 : 1000, quality)}
          srcSet={`${photoUrl(photo, 640, quality)} 640w, ${photoUrl(
            photo,
            1000,
            quality,
          )} 1000w, ${photoUrl(photo, 1600, quality)} 1600w`}
          sizes={
            priority
              ? '(max-width: 1024px) 100vw, 50vw'
              : '(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw'
          }
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          onError={() => setFailedPhoto(photo)}
          className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0">
          <FoodArt
            motif={motif}
            palette={palette}
            label={alt}
            className="size-full"
          />
        </div>
      )}
    </div>
  )
}