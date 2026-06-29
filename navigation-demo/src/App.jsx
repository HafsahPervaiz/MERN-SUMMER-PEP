import Header from "./components/header";
import Footer from "./components/footer";

import HomePage from "./pages/home_page";
import Products from "./pages/products";
import About from "./pages/about";

import { Routes, Route } from "react-router-dom";

import "./App.css";


function App(){

  return(
    <>

      <Header />

      <Routes>

    <Route path="/" element={<HomePage />} />

    <Route path="/products" element={<Products />} />

    <Route path="/about" element={<About />} />

</Routes>

      <Footer />

    </>
  )

}

export default App;