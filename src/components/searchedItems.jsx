import ItemTV from './itemTV'
import '../styles/searchedItems.css'

function SearchedItems({ found, isSearchBoxEmpty }) {

    return (
        <>
            {found.length > 0 ? (

                <><p>Resultados de búsqueda: <strong>{found.length}</strong></p><div className="searched-items">
                    {found.map(
                        element => (<ItemTV key={element.id} tvItem={element} />)
                    )}
                </div></>

            ) : (
                !isSearchBoxEmpty && found.length === 0 && <p>No se encontraron resultados :(</p>
            )}
        </>
    )

}

export default SearchedItems