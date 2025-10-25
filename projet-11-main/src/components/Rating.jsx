import "../styles/components/_rating.scss";

function Rating({ stars }) {
  const totalStars = 5;

  return (
    <div className="rating">
      {[...Array(totalStars)].map((_, index) => (
        <span
          key={index}
          className={`star ${index < stars ? 'star--filled' : ''}`}
        >
          ★
        </span>
      ))}
    </div>
  );
}

export default Rating;
