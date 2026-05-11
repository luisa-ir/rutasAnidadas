import { Link } from "react-router-dom";
function Navbar(){
    return(
        <nav className="main-nav">
            <h2>Tienda</h2>
            <div className="nav-links">
                <Link to="/">Inicio</Link>
                <Link to="/productos">Productos</Link>
                <Link to="/contacto">Contacto</Link>
            </div>
        </nav>
    );
};
export default Navbar;