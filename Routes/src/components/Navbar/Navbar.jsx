// Editaremos aqui
import styles from './Navbar.module.css';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>LOGO</div>
      <ul className={styles.links}>
        <li><Link to="/">Início</Link></li>
        <li><Link to="/sobre">Sobre</Link></li>
        <li><Link to="/contato">Contato</Link></li>
        <li><Link to="/extra">Equipe</Link></li>
        <li><Link to="/servicos">Serviços</Link></li>
        <li><Link to="/blog"></Link></li>
      </ul>
    </nav>
  );
}
export default Navbar;
