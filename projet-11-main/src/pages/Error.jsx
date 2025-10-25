import { Link, useRouteError } from 'react-router-dom';
import "../styles/pages/_error.scss";

function PageError() {
  const error = useRouteError();
  const status = error?.status || error?.statusCode || 404;
  return (
    <div className="container">
      <h2>{status}</h2>
      <p>Oups! La page que vous demandez n'existe pas.</p>
      <Link to="/">Retourner sur la page d’accueil</Link>
    </div>
  );
}

export default PageError;