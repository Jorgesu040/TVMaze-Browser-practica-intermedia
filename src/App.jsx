import { useState } from 'react'
import './App.css'
import SearchBar from './components/searchBar'
import SearchedItems from './components/searchedItems'
import Navbar from './components/Navbar'
import { useTVMazeData } from './hooks/useTVMazeData'
import { useFavorites } from './hooks/useFavorites'
import { useSearch } from './hooks/useSearch'

function App() {
  const [isSearchingFavorites, setIsSearchingFavorites] = useState(false)

  const tvMazeList = useTVMazeData()
  const { favorites, updateFavorites } = useFavorites()
  const {
    displayList,
    searchBoxEmpty,
    searchDBName,
    selectSearchType,
    selectSortOrder,
    filtrarFavoritos: filtrarFavoritosFromHook
  } = useSearch(tvMazeList, favorites, isSearchingFavorites)

  const filtrarFavoritos = (onlyFavorites) => {
    setIsSearchingFavorites(onlyFavorites)
    filtrarFavoritosFromHook(onlyFavorites)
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
