import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import Accueil from './Components/Accueil/Accueil'
import Catalogue, { tousLesProduits } from './Components/Catalogue/Catalogue' 
import HomePage from './Components/HomePage/HomePage'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { PanierProvider } from './context/PanierContext';
import Panier from './Components/Panier/Panier';
import Login from './Components/PageLogin/Login';
import Register from './Components/Register/Register';
import Paiement from './Components/Paiement/Paiement';
import Confirmation from './Components/Confirmation/Confirmation';
import Contact from './Components/Contact/Contact'
import Footer from './Components/Footer/Footer'
import ProductDetail from './Components/Catalogue/ProductDetail';

const App = () => {
  return (
    <div className='app'>
      <PanierProvider>
        <Router>
          <Navbar produits={tousLesProduits} /> 
          <Routes>
            <Route path="/" element={
              <>
                <Accueil />
                <HomePage />
                <Contact />
                
              </>
            } />
            
            <Route path="/catalogue" element={<Catalogue />} />
             <Route path="/produit/:id" element={<ProductDetail />} />
            <Route path="/homepage" element={<HomePage />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/panier" element={<Panier />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/paiement" element={<Paiement />} />
            <Route path="/confirmation" element={<Confirmation />} />
          </Routes>
          <Footer/>
        </Router>
      </PanierProvider>
    </div>
  )
}

export default App