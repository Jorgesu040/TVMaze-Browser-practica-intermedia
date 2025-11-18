import { useState, useEffect } from 'react'

export function useTVMazeData() {
  const [tvMazeList, setTvMazeList] = useState([])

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

  return tvMazeList
}
