import { useState, useEffect, useRef } from 'react'
import Fuse from 'fuse.js'
import './App.css'
import SearchBar from './components/searchBar'
import SearchedItems from './components/searchedItems'

function App() {
  const [tvMazeList, setTvMazeList] = useState([])
  const [filteredList, setfilteredList] = useState([])
  const [searchBoxEmpty, setSearchBoxEmpty] = useState(true)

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

  const searchDBName = (text) => {
    const searchText = text.trim()
    if (!searchText) {
      setfilteredList([])
      setSearchBoxEmpty(true)
      return
    }

    if (searchText.length < 3) {
      return
    }

    const activeFuse = fuseRefs.current[activeFuseIndex]
    if (activeFuse) {
      const results = activeFuse.search(searchText).map((r) => r.item)
      setfilteredList(results)
    } else {
      const lt = searchText.toLowerCase()
      setfilteredList(
        tvMazeList.filter(
          (el) =>
            el.name?.toLowerCase().includes(lt) ||
            el.genres?.some((genre) => genre.toLowerCase().includes(lt)) ||
            el.summary?.toLowerCase().includes(lt)
        )
      )
    }
    setSearchBoxEmpty(false)
  }

  return (
    <>
      <SearchBar dinamicSearch={searchDBName} selectSearchType={selectSearchType}></SearchBar>
      <SearchedItems found={filteredList} isSearchBoxEmpty={searchBoxEmpty}></SearchedItems>
    </>
  )
}

export default App
