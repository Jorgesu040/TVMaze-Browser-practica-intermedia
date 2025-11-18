import { useState } from 'react'

export function useFavorites() {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('favorites')
    return saved ? JSON.parse(saved) : []
  })

  const updateFavorites = (tvItemId, isFavorite) => {
    const updated = isFavorite
      ? [...favorites, tvItemId]
      : favorites.filter(id => id !== tvItemId)
    setFavorites(updated) 
    localStorage.setItem('favorites', JSON.stringify(updated))
  }

  return { favorites, updateFavorites }
}
