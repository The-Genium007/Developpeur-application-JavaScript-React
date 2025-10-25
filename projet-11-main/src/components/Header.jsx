import { NavLink } from 'react-router-dom';
import logo3 from "../assets/img/LOGO-3.png";
import '../styles/layout/_header.scss';


export default function Header () {
  return (
  <header>
      <img src={logo3} alt="Logo rouge Kasa" />
      <nav>
        <NavLink to="/" className={({ isActive }) => isActive ? 'active' : undefined}>Accueil</NavLink>
        <NavLink to="/a-propos" className={({ isActive }) => isActive ? 'active' : undefined}>A propos</NavLink>
      </nav>
    </header>
  );
}