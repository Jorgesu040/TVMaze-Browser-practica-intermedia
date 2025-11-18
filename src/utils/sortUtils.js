export const sortResults = (results, order) => {
  if (!order || order === 'none') return results

  const sorted = [...results]
  
  switch (order) {
    case 'premiered-asc':
      return sorted.sort((a, b) => {
        const dateA = a.premiered ? new Date(a.premiered) : new Date(0)
        const dateB = b.premiered ? new Date(b.premiered) : new Date(0)
        return dateA - dateB
      })
    case 'premiered-desc':
      return sorted.sort((a, b) => {
        const dateA = a.premiered ? new Date(a.premiered) : new Date(0)
        const dateB = b.premiered ? new Date(b.premiered) : new Date(0)
        return dateB - dateA
      })
    case 'rating-desc':
      return sorted.sort((a, b) => {
        const ratingA = a.rating?.average || 0
        const ratingB = b.rating?.average || 0
        return ratingB - ratingA
      })
    default:
      return results
  }
}
