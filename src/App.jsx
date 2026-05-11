import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./Layouts/Layout";
import Home from "./Pages/Home";
import Productos from "./Pages/Productos";
import Contacto from "./Pages/Contacto";
import Hombre from "./Pages/Hombre";
import Mujer from "./Pages/Mujer";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="productos" element={<Productos />}>
            <Route index element={<div>Selecciona una categoría</div>} />
            <Route path="hombre" element={<Hombre />} />
            <Route path="mujer" element={<Mujer />} />
          </Route>
          <Route path="contacto" element={<Contacto />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;