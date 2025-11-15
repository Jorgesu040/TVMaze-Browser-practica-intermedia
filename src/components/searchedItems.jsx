import ItemTV from './itemTV'
import '../styles/searchedItems.css'
import { motion, AnimatePresence } from 'framer-motion'

function SearchedItems({ found, isSearchBoxEmpty, favorites, updateFavorites }) {

    return (
        <>
            {!isSearchBoxEmpty && (
                <>
                    {found.length > 0 && (
                        <p>Resultados de búsqueda: <strong>{found.length}</strong></p>
                    )}
                    {found.length === 0 && <p>No se encontraron resultados :(</p>}
                    <div className="searched-items">
                        <AnimatePresence mode="popLayout">
                            {found.map(
                                element => (
                                    <motion.div
                                        key={element.id}
                                        layout
                                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                                        animate={{ opacity: 1, scale: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.9, y: -20 }}
                                        transition={{ 
                                            duration: 0.3,
                                            ease: "easeInOut"
                                        }}
                                    >
                                        <ItemTV 
                                            tvItem={element} 
                                            isFavorite={favorites.includes(element.id)} 
                                            updateFavorites={updateFavorites} 
                                        />
                                    </motion.div>
                                )
                            )}
                        </AnimatePresence>
                    </div>
                    
                </>
            )}
        </>
    )

}

export default SearchedItems