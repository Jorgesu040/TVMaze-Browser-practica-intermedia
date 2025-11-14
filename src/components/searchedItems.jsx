import ItemTV from './itemTV'
import '../styles/searchedItems.css'

function SearchedItems({ found }) {

    return (
        <>
            <p>Resultados de búsqueda: <strong>{found.length}</strong></p>
            <div className="searched-items">
            
            {found.map(
                element => (<ItemTV key={element.id} tvItem={element} /> )
            )}
        </div>
        </>
    )

}

export default SearchedItems