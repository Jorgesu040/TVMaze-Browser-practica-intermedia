import { HeartPlus, HeartMinus } from "lucide-react"
import '../styles/addFavourite.css'
import { useState, useEffect } from "react"
import { useAutoAnimate } from "@formkit/auto-animate/react"


export default function AddFavourite({ toList, isFavorite = false }) {

    const [addToList, setAddToList] = useState(isFavorite)
    const [parent] = useAutoAnimate({duration: 300})
    const [animateClick, setAnimateClick] = useState(false)

    // Sincronizar el estado interno cuando cambia la prop isFavorite
    useEffect(() => {
        setAddToList(isFavorite)
    }, [isFavorite])

    const handleClick = () => {

        setTimeout(() => {
            setAnimateClick(false)
        }, 300)

        setAnimateClick(true)

        const next = !addToList
        setAddToList(next)
        toList(next)

    }

    return (
        <>
        <button
            onClick={handleClick}
            aria-label={addToList ? 'Quitar de favoritos' : 'Añadir a favoritos'}
            aria-pressed={addToList}
            className={`btn-fav ${animateClick ? 'animate' : ''}`}
            
        >
            <div ref={parent} className="btn-fav-icon">
                {addToList ? <HeartMinus /> : <HeartPlus />}
            </div>
        </button>
        </>
    )

}