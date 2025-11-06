import React from 'react';
import { Link } from 'react-router-dom';

const Confirmation = () => {
  return (
    <div style={{ textAlign: 'center', padding: '50px', paddingTop:'100px' }}>
      <h1 style={{color:'#00D9FF'}}>Commande confirmée !</h1>
      <p style={{color:'#00D9FF'}}>Merci pour votre achat. Vous recevrez une confirmation par SMS.</p>
      <Link to="/catalogue">
        <button className='btn'>
          Retour au catalogue
        </button>
      </Link>
    </div>
  );
};

export default Confirmation;