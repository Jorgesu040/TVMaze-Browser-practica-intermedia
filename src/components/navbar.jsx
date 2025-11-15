import '../styles/navbar.css'
import { Heart } from 'lucide-react'
import { useState } from 'react'
import Logo from './logo'

export default function Navbar({ filtrarFavoritos }) {


  const [favIsActive, setFavIsActive] = useState(false);

  const handleFavoritosClick = () => {
    setFavIsActive(!favIsActive);

    filtrarFavoritos(!favIsActive);
  }

  return (
    <nav className="navbar">
      <div className='logo-y-frase'>
        <Logo text1="TV" text2="Maze" colour1="#ad3e25ff" colour2="#1e8967ff" />
        <span className="divider" aria-hidden>|</span>
        <p className="frase-navbar">Tu guía en el mundo de las series</p>
      </div>

      <aside className="favoritos-navbar">
        <button
          className="btn-favoritos"
          onClick={handleFavoritosClick}
          aria-label="Mostrar favoritos"

        >
         <Heart {...(favIsActive ? { color: '#ff2c2cff', fill: '#ff2c2cff' } : {})} /> Favoritos
        </button>
      </aside>
    </nav>
  )
}