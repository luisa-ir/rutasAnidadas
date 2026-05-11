import { Link, Outlet } from "react-router-dom";
function Productos(){
    return(
        <div className="page page-productos">
            <h2>Productos</h2>
            <div className="product-links">
                <Link to="hombre">Hombre</Link>
                <Link to="mujer">Mujer</Link>
            </div>
            <Outlet />
        </div>
    );
};
export default Productos;