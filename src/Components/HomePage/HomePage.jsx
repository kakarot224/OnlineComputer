import React from 'react';
import './HomePage.css';
import { Link, useNavigate } from 'react-router-dom';
import { usePanier } from '../../context/PanierContext';
import { tousLesProduits } from '../Catalogue/Catalogue'; 


const HomePage = () => {
  const navigate = useNavigate();
  const { ajouterAuPanier } = usePanier();

 
  const featuredProductIds = ['ord-1', 'ord-4', 'sour-1', 'ra-1'];
  const featuredProducts = tousLesProduits
    .filter(p => featuredProductIds.includes(p.id))
    .map(p => ({
      ...p,
      rating: 4.8,
      reviews: 234,
      badge: p.id === 'ord-1' ? 'bonne qualité' : p.id === 'ord-4' ? 'Nouveauté' : p.id === 'sour-1' ? '-29%' : 'Promo'
    }));

  
  const handleVoirDetails = (produitId) => {
    navigate(`/produit/${produitId}`); 
  };

  
  const handleAjouterAuPanier = (e, produit) => {
    e.stopPropagation(); 
    ajouterAuPanier(produit);
    
   
    const btn = e.currentTarget;
    const originalText = btn.textContent;
    btn.textContent = '✓ Ajouté !';
    btn.style.backgroundColor = '#28a745';
    setTimeout(() => {
      btn.textContent = originalText;
      btn.style.backgroundColor = '';
    }, 2000);
  };

  return (
    <div className="homePage" id="produit">
      <section className="featuredProductsSection">
        <h2 className="sectionTitle">Produits Phares</h2>

        <div className="productsGrid">
          {featuredProducts.map((product) => (
            <div
              key={product.id}
              className="productCard"
              onClick={() => handleVoirDetails(product.id)} 
              style={{ cursor: 'pointer' }}
            >
              <div className="productImageContainer">
                <img
                  src={product.image}
                  alt={product.nom}
                  className="productImage"
                />
                <span className="productBadge">{product.badge}</span>
              </div>
              <div className="productInfo">
                <h3 className="productName">{product.nom}</h3>
                <div className="productRating">
                  <span className="star">⭐</span>
                  <span className="ratingValue">{product.rating}</span>
                  <span className="reviewsCount">({product.reviews})</span>
                </div>
                <div className="productFooter">
                  <div className="currentPrice">{product.prix} GNF</div>
                  <button
                    className="addToCart"
                    onClick={(e) => handleAjouterAuPanier(e, product)} 
                  >
                    Ajouter au panier
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="catalogueBtnWrapper">
          <Link to="/catalogue">
            <button className='btn'>Explorer le catalogue</button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;