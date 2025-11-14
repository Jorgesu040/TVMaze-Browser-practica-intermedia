import { Search } from 'lucide-react'
import { useState } from 'react'
import '../styles/searchBar.css'



function SearchBar({ dinamicSearch , selectSearchType }) {

    const [input, setInput] = useState('')

    const handleChange = (event) => {

        const text = event.target.value

        setInput(text)
        dinamicSearch(text)
    }


    return (
        <div className="search-bar" role="search">
            <Search className="icon" aria-hidden size={18} />
            <span className="divider" aria-hidden>|</span>
            <input
                onChange={handleChange}
                type='text'
                value={input}
                placeholder="Escribe para empezar a buscar"
                name="text"
                aria-label="Busqueda"
            />
            <span className="divider" aria-hidden>|</span>
            <aside className="search-types">
                <p>Filtrar por:</p>
                <select name="search-type" id="search-type" aria-label="Tipo de búsqueda" onChange={(e) => selectSearchType(e.target.value)}>
                    <option value="all">Todo</option>
                    <option value="name">Nombre</option>
                    <option value="genre">Género</option>
                    <option value="summary">Resumen</option>
                </select>
            </aside>
        </div>
    )




}

export default SearchBar