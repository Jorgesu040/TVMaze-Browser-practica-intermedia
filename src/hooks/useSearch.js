import { useState, useEffect, useRef } from 'react'
import Fuse from 'fuse.js'
import { sortResults } from '../utils/sortUtils'

export function useSearch(tvMazeList, favorites, isSearchingFavorites) {
  const [displayList, setDisplayList] = useState([])
  const [searchBoxEmpty, setSearchBoxEmpty] = useState(true)
  const [filteredList, setfilteredList] = useState([])
  const [activeFuseIndex, setActiveFuseIndex] = useState(0)
  const [sortOrder, setSortOrder] = useState(null)

  // Create an array of refs for the three Fuse instances
  const fuseRefs = useRef([null, null, null, null])

  useEffect(() => {
    if (!tvMazeList?.length) {
      fuseRefs.current = [null, null, null, null]
      return
    }

    // Initialize the three Fuse instances with different keys

    fuseRefs.current[0] = new Fuse(tvMazeList, {
      includeScore: true,
      threshold: 0.2, // lower = stricter
      ignoreLocation: true,
      keys: [
        { name: 'name', weight: 0.6 },
        { name: 'genres', weight: 0.25 },
        { name: 'summary', weight: 0.15 }
      ]
    })

    fuseRefs.current[1] = new Fuse(tvMazeList, {
      includeScore: true,
      threshold: 0.35,
      ignoreLocation: true,
      keys: [{ name: 'name', weight: 1 }],
    })

    fuseRefs.current[2] = new Fuse(tvMazeList, {
      includeScore: true,
      threshold: 0.35,
      ignoreLocation: true,
      keys: [{ name: 'genres', weight: 1 }],
    })

    fuseRefs.current[3] = new Fuse(tvMazeList, {
      includeScore: true,
      threshold: 0.35,
      ignoreLocation: true,
      keys: [{ name: 'summary', weight: 1 }],
    })
  }, [tvMazeList])

  const selectSearchType = (type) => {
    switch (type) {
      case 'name':
        setActiveFuseIndex(1)
        break
      case 'genre':
        setActiveFuseIndex(2)
        break
      case 'summary':
        setActiveFuseIndex(3)
        break
      default:
        setActiveFuseIndex(0)
        break
    }

    
  }

  const selectSortOrder = (order) => {
    setSortOrder(order)
    // Reordenar displayList inmediatamente
    if (displayList.length > 0) {
      const sorted = sortResults(displayList, order)
      setDisplayList(sorted)
    }
  }

  const searchDBName = (text) => {
    const searchText = text.trim()
    
    // When searchbox is empty
    if (!searchText) {
      if (isSearchingFavorites) {
        // Show all favorites when searchbox is empty and in favorites mode
        const favItems = tvMazeList.filter(item => favorites.includes(item.id))
        setDisplayList(favItems)
        setSearchBoxEmpty(false)
      } else {
        // Clear results when searchbox is empty and in normal mode
        setDisplayList([])
        setSearchBoxEmpty(true)
      }
      return
    }

    // Normal search: require at least 3 characters
    if (!isSearchingFavorites && searchText.length < 3) {
      setDisplayList([])
      setSearchBoxEmpty(true)
      return
    }

    // Perform search (works for both normal and favorites mode)
    const searchList = isSearchingFavorites 
      ? tvMazeList.filter(item => favorites.includes(item.id))
      : tvMazeList

    const activeFuse = fuseRefs.current[activeFuseIndex]
    let results

    if (activeFuse) {
      // Search using Fuse
      if (isSearchingFavorites) {
        const fuseForFavs = new Fuse(searchList, activeFuse.options)
        results = fuseForFavs.search(searchText).map((r) => r.item)
      } else {
        results = activeFuse.search(searchText).map((r) => r.item)
      }
    } else {
      // Fallback search
      const lt = searchText.toLowerCase()
      results = searchList.filter(
        (el) =>
          el.name?.toLowerCase().includes(lt) ||
          el.genres?.some((genre) => genre.toLowerCase().includes(lt)) ||
          el.summary?.toLowerCase().includes(lt)
      )
    }

    const sortedResults = sortResults(results, sortOrder)
    setDisplayList(sortedResults)
    if (!isSearchingFavorites) {
      setfilteredList(sortedResults)
    }
    setSearchBoxEmpty(false)
  }

  const filtrarFavoritos = (onlyFavorites) => {
    if (onlyFavorites) {
      const favItems = tvMazeList.filter(item => favorites.includes(item.id))
      const sortedFavs = sortResults(favItems, sortOrder)
      setDisplayList(sortedFavs)
      setSearchBoxEmpty(false)
    } else {
      const sortedFiltered = sortResults(filteredList, sortOrder)
      setDisplayList(sortedFiltered)
      setSearchBoxEmpty(true)
    }
  }

  return {
    displayList,
    searchBoxEmpty,
    searchDBName,
    selectSearchType,
    selectSortOrder,
    filtrarFavoritos
  }
}
