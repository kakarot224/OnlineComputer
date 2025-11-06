import React, { useState } from 'react';
import { usePanier } from "../../context/PanierContext";
import { useNavigate } from 'react-router-dom';
import './Paiement.css'; 

const Paiement = () => {
  const { totalCommande, panier, viderPanier } = usePanier();
  const navigate = useNavigate();

  const [modePaiement, setModePaiement] = useState('mobile');
  const [telephone, setTelephone] = useState('');
  const [carte, setCarte] = useState({ numero: '', titulaire: '', expiration: '', cvv: '' });

  const handleSubmit = (e) => {
    e.preventDefault();

    alert(`Paiement de ${totalCommande} GNf validé !\nMode : ${modePaiement.toUpperCase()}\nMerci pour votre achat !`);

    viderPanier();
    navigate('/confirmation');
  };

  return (
    <div className="paiement">
      <h1>Paiement</h1>

      <div className="resume">
        <h3>Résumé de la commande</h3>
        <p>{panier.length} article(s)</p>
        <p><strong>Total à payer : {totalCommande} GNf</strong></p>
      </div>

      <form onSubmit={handleSubmit}>
        <h3>Mode de paiement</h3>
        <div className="mode-paiement-options">
          <label className={`radio-label ${modePaiement === 'mobile' ? 'active' : ''}`}>
            <input
              type="radio"
              value="mobile"
              checked={modePaiement === 'mobile'}
              onChange={(e) => setModePaiement(e.target.value)}
            />
            <span>OrangeMoney / MobileMoney</span>
          </label>
          <label className={`radio-label ${modePaiement === 'carte' ? 'active' : ''}`}>
            <input
              type="radio"
              value="carte"
              checked={modePaiement === 'carte'}
              onChange={(e) => setModePaiement(e.target.value)}
            />
            <span>Carte bancaire</span>
          </label>
        </div>

        {modePaiement === 'mobile' && (
          <div className="input-group">
            <label>Numéro de téléphone</label>
            <input
              type="tel"
              value={telephone}
              onChange={(e) => setTelephone(e.target.value)}
              placeholder="Ex: 622 12 34 56"
              required
            />
          </div>
        )}

        {modePaiement === 'carte' && (
          <div className="input-group">
            <label>Numéro de carte</label>
            <input
              type="text"
              value={carte.numero}
              onChange={(e) => setCarte({ ...carte, numero: e.target.value })}
              placeholder="1234 5678 9012 3456"
              required
            />
            <div className="carte-inputs">
              <input
                type="text"
                value={carte.expiration}
                onChange={(e) => setCarte({ ...carte, expiration: e.target.value })}
                placeholder="MM/AA"
                required
              />
              <input
                type="text"
                value={carte.cvv}
                onChange={(e) => setCarte({ ...carte, cvv: e.target.value })}
                placeholder="CVV"
                required
              />
            </div>
          </div>
        )}

        <button type="submit" className="btn-payer">
          Payer {totalCommande} GNf
        </button>
      </form>
    </div>
  );
};

export default Paiement;