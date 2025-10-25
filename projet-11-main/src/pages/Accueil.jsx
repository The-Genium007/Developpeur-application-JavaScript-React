import AnnonceCard from "../components/Card";
import '../styles/pages/_home.scss';

export default function Accueil () {
  return (
    <div className="page">
      <section className="home-hero">
        <h1>Chez vous, partout et ailleurs</h1>
      </section>
      <AnnonceCard/>
    </div>
  );
}