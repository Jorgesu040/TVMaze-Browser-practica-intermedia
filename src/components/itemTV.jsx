import '../styles/itemTV.css'
import { useState } from 'react'

import { Rating, StickerStar } from '@smastrom/react-rating'
import '@smastrom/react-rating/style.css'

// Uso de la libreria Headless UI para el modal 
import { Description, Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react'
import AddFavourite from './addFavourite'

function ItemTV({ tvItem, isFavorite, updateFavorites }) {
    const [isOpen, setIsOpen] = useState(false)
    const [isClosing, setIsClosing] = useState(false)

    const closeModal = () => {
        setIsClosing(true)
        setTimeout(() => {
            setIsOpen(false)

        }, 200)

        setTimeout(() => {
            setIsClosing(false)
        }, 250)
    }

    const toList = (isFav) => {
        updateFavorites(tvItem.id, isFav)
    }
    return (
        <>
            <div className="item-tv">
                <AddFavourite toList={toList} isFavorite={isFavorite} />
                <a href={tvItem.url} target="_blank" rel="noopener noreferrer">
                    <h2>{tvItem.name}</h2>
                </a>
                {tvItem.image && (
                    <img src={tvItem.image.medium} alt={tvItem.name} />
                )}
                <p><strong>Genero:</strong> {tvItem.genres.join(', ')}</p>
                <p><strong>Estado:</strong> {tvItem.status}</p>
                <p><strong>Idioma:</strong> {tvItem.language}</p>
                <p><strong>Estreno:</strong> {tvItem.premiered}</p>
                <div className='rating'>
                    <p><strong>Calificación Promedio:</strong> {tvItem.rating && tvItem.rating.average ? tvItem.rating.average : 'N/A'}
                    </p>
                    <Rating
                        readOnly
                        style={{ maxWidth: '30%'}}
                        value={tvItem.rating?.average / 2.0 || 0}
                        imageShapes={StickerStar}
                    />
                </div>
                <div className="summary" dangerouslySetInnerHTML={{ __html: tvItem.summary }} />

                <div className="item-actions">
                    <button className="btn-details" onClick={() => setIsOpen(true)}>Detalles</button>
                </div>
            </div>

            <ItemTVModal tvItem={tvItem} isOpen={isOpen} isClosing={isClosing} onClose={closeModal} />

        </>
    );

}


export function ItemTVModal({ tvItem, isOpen, isClosing, onClose }) {

    return (
        <Dialog transition open={isOpen} onClose={onClose} className={`modal-root ${isClosing ? 'closing' : ''}`} aria-label={`Detalles de ${tvItem.name}`}>
            <DialogBackdrop className="modal-overlay" />
            <DialogPanel className="modal-panel">
                <DialogTitle className="modal-title">{tvItem.name}</DialogTitle>

                {(tvItem.genres?.length || tvItem.language) && (
                    <Description className="modal-subtitle">
                        {tvItem.genres?.length ? tvItem.genres.join(', ') : ''}
                        {tvItem.genres?.length && tvItem.language ? ' | ' : ''}
                        {tvItem.language || ''}
                    </Description>
                )}
                <div className="img-content-flex">
                    {tvItem.image && (
                        <img className="modal-image" src={tvItem.image.original || tvItem.image.medium} alt={tvItem.name} />
                    )}

                    <div className="modal-body">
                        {/* Información General */}
                        <div className="info-box">
                            <h3 className="info-box-title">Información General</h3>
                            {tvItem.type && <p><strong>Tipo:</strong> {tvItem.type}</p>}
                            {tvItem.runtime != null && <p><strong>Duración:</strong> {tvItem.runtime} min</p>}
                            {tvItem.averageRuntime != null && <p><strong>Duración Promedio:</strong> {tvItem.averageRuntime} min</p>}
                            {tvItem.status && <p><strong>Estado:</strong> {tvItem.status}</p>}
                            {tvItem.premiered && <p><strong>Estreno:</strong> {tvItem.premiered}</p>}
                            {tvItem.ended && <p><strong>Finalización:</strong> {tvItem.ended}</p>}
                            {tvItem.rating?.average && (
                                <div className='rating'>
                                    <p><strong>Calificación Promedio:</strong> {tvItem.rating.average}</p>
                                    <Rating
                                        readOnly
                                        style={{ maxWidth: '30%', margin: '0 0 8px 0' }}
                                        value={tvItem.rating?.average / 2.0 || 0}
                                        imageShapes={StickerStar}
                                    />
                                </div>
                            )}
                        </div>

                        {/* Horario y Transmisión */}
                        {(tvItem.schedule?.time || tvItem.schedule?.days?.length || tvItem.network?.name) && (
                            <div className="info-box">
                                <h3 className="info-box-title">Transmisión</h3>
                                {(tvItem.schedule?.time || tvItem.schedule?.days?.length) && (
                                    <p>
                                        <strong>Horario:</strong>
                                        {tvItem.schedule?.time ? ` ${tvItem.schedule.time}` : ''}
                                        {tvItem.schedule?.days?.length ? ` • ${tvItem.schedule.days.join(', ')}` : ''}
                                    </p>
                                )}
                                {(tvItem.network?.name || tvItem.network?.country) && (
                                    <p>
                                        <strong>Cadena:</strong>
                                        {tvItem.network?.name ? ` ${tvItem.network.name}` : ''}
                                        {tvItem.network?.country ? ` • ${tvItem.network.country.name} (${tvItem.network.country.code})` : ''}
                                    </p>
                                )}
                            </div>
                        )}

                        {/* Enlaces Externos */}
                        {(tvItem.officialSite || tvItem.network?.officialSite || tvItem.externals?.imdb) && (
                            <div className="info-box">
                                <h3 className="info-box-title">Enlaces</h3>
                                {tvItem.officialSite && (
                                    <p><strong>Sitio oficial:</strong> <a href={tvItem.officialSite} target="_blank" rel="noopener noreferrer">Visitar</a></p>
                                )}
                                {tvItem.network?.officialSite && (
                                    <p><strong>Sitio de la cadena:</strong> <a href={tvItem.network.officialSite} target="_blank" rel="noopener noreferrer">Visitar</a></p>
                                )}
                                {tvItem.externals?.imdb && (
                                    <p><strong>IMDB:</strong> <a href={`https://www.imdb.com/title/${tvItem.externals.imdb}`} target="_blank" rel="noopener noreferrer">Ver en IMDB</a></p>
                                )}
                            </div>
                        )}
                    </div>
                </div>

                {/* Sinopsis */}
                {tvItem.summary && (
                    <div className="info-box summary-box">
                        <h3 className="info-box-title">Sinopsis</h3>
                        <div className="summary-content" dangerouslySetInnerHTML={{ __html: tvItem.summary }} />
                    </div>
                )}

                <div className="modal-actions">
                    <button className="btn-secondary" onClick={onClose}>Cerrar</button>
                    {tvItem.url && (
                        <a className="btn-primary" href={tvItem.url} target="_blank" rel="noopener noreferrer">Abrir en TVMaze</a>
                    )}
                </div>
            </DialogPanel>
        </Dialog>
    )
}

export default ItemTV