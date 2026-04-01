// components/StarRating.jsx — Affichage des étoiles de notation
function StarRating({ note }) {
  const validNote = typeof note === 'number' && !isNaN(note) ? note : 0;
  const rounded = Math.round(validNote * 2) / 2; // arrondi au demi

  return (
    <div className="stars" aria-label={`Note : ${validNote.toFixed(1)} sur 5`} role="img">
      {[1, 2, 3, 4, 5].map((star) => {
        let cls = 'star-empty';
        if (rounded >= star) cls = 'star-full';
        else if (rounded >= star - 0.5) cls = 'star-half';
        return (
          <span key={star} className={cls} aria-hidden="true">
            {cls === 'star-full' ? '★' : cls === 'star-half' ? '½' : '☆'}
          </span>
        );
      })}
      <span className="note-value ms-1">({validNote.toFixed(1)})</span>
    </div>
  );
}

export default StarRating;
