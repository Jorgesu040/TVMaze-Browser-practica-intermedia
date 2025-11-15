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
      threshold: 0.35,
      ignoreLocation: true,
      keys: [{ name: 'name', weight: 1 }],
    })

    fuseRefs.current[1] = new Fuse(tvMazeList, {
      includeScore: true,
      threshold: 0.35,
      ignoreLocation: true,
      keys: [{ name: 'genres', weight: 1 }],
    })

    fuseRefs.current[2] = new Fuse(tvMazeList, {
      includeScore: true,
      threshold: 0.35,
      ignoreLocation: true,
      keys: [{ name: 'summary', weight: 1 }],
    })
  }, [tvMazeList])

  const [activeFuseIndex, setActiveFuseIndex] = useState(0)

  const selectSearchType = (type) => {
    switch (type) {
      case 'name':
        setActiveFuseIndex(0)
        break
      case 'genre':
        setActiveFuseIndex(1)
        break
      case 'summary':
        setActiveFuseIndex(2)
        break
      default:
        setActiveFuseIndex(0)
        break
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

    setDisplayList(results)
    if (!isSearchingFavorites) {
      setfilteredList(results)
    }
    setSearchBoxEmpty(false)
  }


  const filtrarFavoritos = (onlyFavorites) => {
    if (onlyFavorites) {
      const favItems = tvMazeList.filter(item => favorites.includes(item.id))
      setDisplayList(favItems)
      setIsSearchingFavorites(true)
      setSearchBoxEmpty(false)
    } else {
      setDisplayList(filteredList)
      setSearchBoxEmpty(true)
      setIsSearchingFavorites(false)
    }
  }

  return (
    <>
      <Navbar filtrarFavoritos={filtrarFavoritos} />
      <main className="app-container">
        <SearchBar dinamicSearch={searchDBName} selectSearchType={selectSearchType}></SearchBar>
        <SearchedItems found={displayList} isSearchBoxEmpty={searchBoxEmpty} favorites={favorites} updateFavorites={updateFavorites}></SearchedItems>
      </main>
    </>
  )
}

export default App
