import { useLoaderData, NavLink } from "react-router-dom";
import '../styles/components/_card.scss';

function AnnonceCard () {
  const annonces = useLoaderData() || [];

  return (
    <>
      <ul className="card-list">
        {annonces.length > 0 ? (
          annonces.map((annonce) => (
            <li className="card-item" key={annonce.id}>
              <NavLink className="card-title" to={annonce.id}>
                <h3>{annonce.title}</h3>
                <img src={annonce.cover} alt={annonce.title} />
              </NavLink>
            </li>
          ))
        ) : (
          <li>Aucune annonce disponible.</li>
        )}
      </ul>
    </>
  );
};

export default AnnonceCard;
