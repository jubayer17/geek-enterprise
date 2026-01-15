import Home from './pages/Home';
import CorporateGifts from './pages/CorporateGifts';
import Events from './pages/Events';
import Interior from './pages/Interior';
import Apparel from './pages/Apparel';
import Products from './pages/Products';
import Portfolio from './pages/Portfolio';
import About from './pages/About';
import Contact from './pages/Contact';
import Booking from './pages/Booking';
import __Layout from './Layout.jsx';


export const PAGES = {
    "Home": Home,
    "CorporateGifts": CorporateGifts,
    "Events": Events,
    "Interior": Interior,
    "Apparel": Apparel,
    "Products": Products,
    "Portfolio": Portfolio,
    "About": About,
    "Contact": Contact,
    "Booking": Booking,
}

export const pagesConfig = {
    mainPage: "Home",
    Pages: PAGES,
    Layout: __Layout,
};