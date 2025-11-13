import '../styles/itemTV.css'

function ItemTV({tvItem}) {

    return (
        <div className="item-tv">
            <a href={tvItem.url} target="_blank" rel="noopener noreferrer">
                <h2>{tvItem.name}</h2>
            </a>
            {tvItem.image && (
                <img src={tvItem.image.medium} alt={tvItem.name} />
            )}
            <p><strong>Genres:</strong> {tvItem.genres.join(', ')}</p>
            <p><strong>Status:</strong> {tvItem.status}</p>
            <p><strong>Language:</strong> {tvItem.language}</p>
            <p><strong>Premiered:</strong> {tvItem.premiered}</p>
            <p><strong>Average Rating:</strong> {tvItem.rating && tvItem.rating.average ? tvItem.rating.average : 'N/A'}</p>
            <div className="summary" dangerouslySetInnerHTML={{__html: tvItem.summary}} />
        </div>
    );

}

export default ItemTV