import { Search } from 'lucide-react'
import { useState } from 'react'
import '../styles/searchBar.css'



function SearchBar( { dinamicSearch } ) {

    const [input, setInput] = useState('')

    const handleChange = (event) => {
        
        const text = event.target.value

        setInput(text)

        if (text.length > 2) {
            dinamicSearch(text)
        }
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
        </div>
    )




}

export default SearchBar