import { HeartPlus, HeartMinus } from "lucide-react"
import '../styles/addFavourite.css'
import { useState } from "react"
import { useAutoAnimate } from "@formkit/auto-animate/react"


export default function AddFavourite({ toList, isFavorite = false }) {

    const [addToList, setAddToList] = useState(isFavorite)
    const [parent] = useAutoAnimate({duration: 300})
    const [animateClick, setAnimateClick] = useState(false)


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
            aria-label='Añadir a favoritos'
            className={`btn-fav ${animateClick ? 'animate' : ''}`}
            
        >
            <div ref={parent} className="btn-fav-icon">
                {addToList ? <HeartMinus /> : <HeartPlus />}
            </div>
        </button>
        </>
    )

}