import '../styles/itemTV.css'

function ItemTV({tvItem}) {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <>
        <div className="item-tv">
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
            <p><strong>Calificación Promedio:</strong> {tvItem.rating && tvItem.rating.average ? tvItem.rating.average : 'N/A'}</p>
            <div className="summary" dangerouslySetInnerHTML={{__html: tvItem.summary}} />

            <div className="item-actions">
                <button className="btn-details" onClick={() => setIsOpen(true)}>Detalles</button>
            </div>
        </div>
            <p><strong>Status:</strong> {tvItem.status}</p>
            <p><strong>Language:</strong> {tvItem.language}</p>
            <p><strong>Premiered:</strong> {tvItem.premiered}</p>
            <p><strong>Average Rating:</strong> {tvItem.rating && tvItem.rating.average ? tvItem.rating.average : 'N/A'}</p>
            <div className="summary" dangerouslySetInnerHTML={{__html: tvItem.summary}} />
        </div>
    );

}

export default ItemTV