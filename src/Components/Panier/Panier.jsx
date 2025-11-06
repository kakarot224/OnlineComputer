import React from 'react';
import { usePanier } from "../../context/PanierContext";
import { Link } from 'react-router-dom';
import './Panier.css'

const Panier = () => {
  const {
    panier,
    retirerDuPanier,
    mettreAJourQuantite,
    totalProduits,
    fraisLivraison,
    totalCommande,
    viderPanier,
  } = usePanier();

  if (panier.length === 0) {
    return (
      <div className="panier-vide">
        <h2>Votre panier est vide</h2>
        <Link to="/catalogue">
          <button className="mobile-login-btn">
            Continuer mes achats
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div className="panier">
      <h1>Votre Panier</h1>

      <div className="liste-produits">
        {panier.map((item) => (
          <div
            key={item.id}
            className="item-panier"
          >
            <img 
              src={item.image}
              alt={item.nom}
            />
            <div style={{ flex: 1 }}>
              <h4>{item.nom}</h4>
              <p style={{ fontSize: '14px', color: '#00D1FF' }}>{item.description}</p>
              <p><strong>{item.prix} GNf</strong></p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <button onClick={() => mettreAJourQuantite(item.id, item.quantite - 1)} className='qty-btn'>-</button>
              <span style={{ minWidth: '30px', textAlign: 'center' }}>{item.quantite}</span>
              <button onClick={() => mettreAJourQuantite(item.id, item.quantite + 1)} className='qty-btn'>+</button>
              <button
                onClick={() => retirerDuPanier(item.id)}
                className='btn'
                style={{ marginLeft: '10px', color: 'black', }}
              >
                Supprimer
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="resume-commande">
        <p>Sous-total : <strong>{totalProduits} GNf</strong></p>
        <p>Frais de livraison : <strong>{fraisLivraison === 0 ? 'Gratuit' : `${fraisLivraison} GNf`}</strong></p>
        <p style={{ fontSize: '20px', fontWeight: 'bold' }}>
          Total : <strong>{totalCommande} GNf</strong>
        </p>
      </div>

      <div style={{ marginTop: '20px', textAlign: 'right' }}>
        <button
          onClick={viderPanier}
          className='btn'
          style={{ marginRight: '10px', padding: '10px ' }}
        >
          Vider le panier
        </button>
        <Link to="/paiement">
          <button
          className='btn'
            
          >
            Passer au paiement
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Panier;