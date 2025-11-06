import React, { createContext, useContext, useState } from 'react';

const PanierContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const usePanier = () => {
  const context = useContext(PanierContext);
  if (!context) {
    throw new Error('usePanier doit être utilisé à l\'intérieur de PanierProvider');
  }
  return context;
};

export const PanierProvider = ({ children }) => {
  const [panier, setPanier] = useState([]);

  const ajouterAuPanier = (produit) => {
    setPanier((prevPanier) => {
      const produitExistant = prevPanier.find((item) => item.id === produit.id);
      
      if (produitExistant) {
        return prevPanier.map((item) =>
          item.id === produit.id
            ? { ...item, quantite: item.quantite + 1 }
            : item
        );
      }
      
      return [...prevPanier, { ...produit, quantite: 1 }];
    });
  };

  const retirerDuPanier = (id) => {
    setPanier((prevPanier) => prevPanier.filter((item) => item.id !== id));
  };

  const mettreAJourQuantite = (id, nouvelleQuantite) => {
    if (nouvelleQuantite <= 0) {
      retirerDuPanier(id);
      return;
    }
    
    setPanier((prevPanier) =>
      prevPanier.map((item) =>
        item.id === id ? { ...item, quantite: nouvelleQuantite } : item
      )
    );
  };

  const viderPanier = () => {
    setPanier([]);
  };

  const totalProduits = panier.reduce((total, item) => total + item.prix * item.quantite, 0);


  const fraisLivraison = totalProduits > 500 ? 0 : 50;

  const totalCommande = totalProduits + fraisLivraison;

  return (
    <PanierContext.Provider
      value={{
        panier,
        ajouterAuPanier,
        retirerDuPanier,
        mettreAJourQuantite,
        viderPanier,
        totalProduits,
        fraisLivraison,
        totalCommande,
      }}
    >
      {children}
    </PanierContext.Provider>
  );
};