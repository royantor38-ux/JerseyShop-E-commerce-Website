import { Routes, Route } from "react-router-dom";

import Header from "./Components/Header";
import Footer from "./Components/Footer";

import Home from "./Page/Home";
import Shop from "./Page/Shop";
import National from "./Page/National";
import Club from "./Page/Club";
import Retro from "./Page/Retro";
import About from "./Page/About";
import Contact from "./Page/Contact";
import Cart from "./Page/cart";


function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/national" element={<National />} />
        <Route path="/club" element={<Club />} />
        <Route path="/retro" element={<Retro />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>

      <Footer />
      </>
  );
}

export default App;