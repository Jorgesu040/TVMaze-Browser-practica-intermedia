import { useState, useEffect, useRef } from 'react'
import Fuse from 'fuse.js'
import './App.css'
import SearchBar from './components/searchBar'
import SearchedItems from './components/searchedItems'

function App() {
  const [tvMazeList, setTvMazeList] = useState([])
  const [filteredList, setfilteredList] = useState([])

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

  // Build Fuse index when data changes, stored in a ref (no useMemo)
  const fuseRef = useRef(null)
  useEffect(() => {
    if (!tvMazeList?.length) {
      fuseRef.current = null
      return
    }
    fuseRef.current = new Fuse(tvMazeList, {
      includeScore: true,
      threshold: 0.35, // lower = stricter
      ignoreLocation: true,
      keys: [
        { name: 'name', weight: 0.6 },
        { name: 'genres', weight: 0.25 },
        { name: 'summary', weight: 0.15 }
      ]
    })
  }, [tvMazeList])

  const searchDBName = (text) => {
    const searchText = text.trim()
    if (!searchText) {
      setfilteredList([])
      return
    }

    // If we have an index, use fuzzy search; fallback to includes
    if (fuseRef.current) {
      const results = fuseRef.current.search(searchText).map(r => r.item)
      setfilteredList(results)
    } else {
      const lt = searchText.toLowerCase()
      setfilteredList(
        tvMazeList.filter(el => el.name?.toLowerCase().includes(lt))
      )
    }
  }

  return (
    <>
      <SearchBar dinamicSearch={searchDBName}></SearchBar>
      <SearchedItems found={filteredList}></SearchedItems>
    </>
  )
}

export default App
