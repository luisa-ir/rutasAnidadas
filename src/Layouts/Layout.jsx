import Navbar from "../Components/Navbar";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import {Outlet} from "react-router-dom";

function Layout() {
  return (
    <div className="app-shell">
        <Navbar />
        <Header />
        <main className="content-area">
            <Outlet />
        </main>
        <Footer />
    </div>
  );
};

export default Layout;
