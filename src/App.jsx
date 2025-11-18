import { useState, useEffect, useRef } from 'react'
import Fuse from 'fuse.js'
import './App.css'
import SearchBar from './components/searchBar'
import SearchedItems from './components/searchedItems'
import Navbar from './components/Navbar'

function App() {
  const [tvMazeList, setTvMazeList] = useState([])

  const [displayList, setDisplayList] = useState([])
  const [searchBoxEmpty, setSearchBoxEmpty] = useState(true)

  const [filteredList, setfilteredList] = useState([])

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('favorites')
    return saved ? JSON.parse(saved) : []
  })

  const [isSearchingFavorites, setIsSearchingFavorites] = useState(false)

  const fetchTvMazeData = async () => {
    try {
      const response = await fetch('https://api.tvmaze.com/shows')
      const data = await response.json()
      localStorage.setItem('tvMazeList', JSON.stringify(data))
      return data
    } catch (error) {
      console.error('Error fetching TV Maze data:', error)
      return []
    }
  }

  useEffect(() => {
    const loadData = async () => {
      const stored = localStorage.getItem('tvMazeList')
      if (stored) {
        setTvMazeList(JSON.parse(stored))
      } else {
        const data = await fetchTvMazeData()
        setTvMazeList(data)
      }
    }
    loadData()
  }, [])

  // Create an array of refs for the three Fuse instances
  const fuseRefs = useRef([null, null, null])

  useEffect(() => {
    if (!tvMazeList?.length) {
      fuseRefs.current = [null, null, null]
      return
    }

    // Initialize the three Fuse instances with different keys

    fuseRefs.current[0] = new Fuse(tvMazeList, {
      includeScore: true,
      threshold: 0.35, // lower = stricter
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

  const [activeFuseIndex, setActiveFuseIndex] = useState(0)
  const [sortOrder, setSortOrder] = useState(null)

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

  const sortResults = (results, order) => {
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

  const updateFavorites = (tvItemId, isFavorite) => {
    const updated = isFavorite
      ? [...favorites, tvItemId]
      : favorites.filter(id => id !== tvItemId)
    setFavorites(updated) 
    localStorage.setItem('favorites', JSON.stringify(updated))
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
      setIsSearchingFavorites(true)
      setSearchBoxEmpty(false)
    } else {
      const sortedFiltered = sortResults(filteredList, sortOrder)
      setDisplayList(sortedFiltered)
      setSearchBoxEmpty(true)
      setIsSearchingFavorites(false)
    }
  }

  return (
    <>
      <Navbar filtrarFavoritos={filtrarFavoritos} />
      <main className="app-container">
        <SearchBar dinamicSearch={searchDBName} selectSearchType={selectSearchType} selectSortOrder={selectSortOrder}></SearchBar>
        <SearchedItems found={displayList} isSearchBoxEmpty={searchBoxEmpty} favorites={favorites} updateFavorites={updateFavorites}></SearchedItems>
      </main>
    </>
  )
}

export default App
