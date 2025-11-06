import React, { useState, useEffect } from 'react';
import './Catalogue.css';
import { useLocation, useNavigate } from 'react-router-dom';
import { usePanier } from '../../context/PanierContext';
import PC1 from '../../assets/PC-1.png';
import PC2 from '../../assets/PC-2.png';
import PC3 from '../../assets/PC-3.png';
import PCPORTABLE1 from '../../assets/PC-Portable-1.png';
import PCPORTABLE2 from '../../assets/PC-Portable-2.png';
import PCPORTABLE3 from '../../assets/PC-Portable-3.png';
import SOURIS1 from '../../assets/Souris-1.png';
import SOURIS2 from '../../assets/Souris-2.png';
import SOURIS3 from '../../assets/Souris-3.png';
import SOURIS4 from '../../assets/Souris-4.png';
import SOURIS5 from '../../assets/Souris-5.png';
import RAM1 from '../../assets/ram-1.png';
import RAM2 from '../../assets/ram-2.png';
import RAM3 from '../../assets/ram-3.png';
import RAM4 from '../../assets/ram-4.png';
import RAM5 from '../../assets/ram-5.png';
import CLAVIER1 from '../../assets/clavier-1.png';
import CLAVIER2 from '../../assets/clavier-2.png';
import CLAVIER3 from '../../assets/clavier-3.png';
import CLAVIER4 from '../../assets/clavier-4.png';
import CLAVIER5 from '../../assets/clavier-5.png';
import PROCESS1 from '../../assets/processeur-1.png';
import PROCESS2 from '../../assets/processeur-2.png';
import PROCESS3 from '../../assets/processeur-3.png';
import PROCESS4 from '../../assets/processeur-4.png';
import PROCESS5 from '../../assets/processeur-5.png';
import DISQUE1 from '../../assets/disque_dur-1.png';
import DISQUE2 from '../../assets/disque_dur-2.png';
import DISQUE3 from '../../assets/disque_dur-3.png';
import DISQUE4 from '../../assets/disque_dur-4.png';
import DISQUE5 from '../../assets/disque_dur-5.png';
import USB1 from '../../assets/cle_usb-1.png';
import USB2 from '../../assets/cle_usb-2.png';
import USB3 from '../../assets/cle_usb-3.png';
import USB4 from '../../assets/cle_usb-4.png';
import USB5 from '../../assets/cle_usb-5.png';


// eslint-disable-next-line react-refresh/only-export-components
export const tousLesProduits = [
  // Ordinateurs
  { id: 'ord-1', nom: 'Ordinateur Portable HP ProBook', description: 'Intel i5, 8 Go RAM, SSD 512 Go, écran 15.6"', prix: 750, image: PC1, categorie: 'ordinateur' },
  { id: 'ord-2', nom: 'Carte Graphique NVIDIA RTX 4070', description: '12 Go GDDR6X, haute performance pour le gaming et la création 3D', prix: 899, image: PC2, categorie: 'ordinateur' },
  { id: 'ord-3', nom: 'Clavier Mécanique RGB', description: 'Switchs bleus, rétroéclairage complet et design ergonomique', prix: 85, image: PC3, categorie: 'ordinateur' },
  { id: 'ord-4', nom: 'PC Portable Dell XPS 14', description: 'Intel i7, 16 Go RAM, SSD 1To, écran tactile 14"', prix: 1200, image: PCPORTABLE1, categorie: 'ordinateur' },
  { id: 'ord-5', nom: 'PC Portable Asus TUF Gaming', description: 'AMD Ryzen 7, 16 Go RAM, RTX 3060, écran 144Hz', prix: 1350, image: PCPORTABLE2, categorie: 'ordinateur' },
  { id: 'ord-6', nom: 'PC Portable Lenovo ThinkPad', description: 'Intel i5, 8 Go RAM, SSD 256 Go, ultra-portable', prix: 890, image: PCPORTABLE3, categorie: 'ordinateur' },
  
  // Souris
  { id: 'sour-1', nom: 'Souris Sans Fil Logitech M590', description: 'Souris ergonomique silencieuse avec double connectivité Bluetooth et USB', prix: 45, image: SOURIS1, categorie: 'souris' },
  { id: 'sour-2', nom: 'Souris Gaming Razer DeathAdder V2', description: 'Capteur optique 20 000 DPI, rétroéclairage RGB et boutons programmables', prix: 79, image: SOURIS2, categorie: 'souris' },
  { id: 'sour-3', nom: 'Souris Microsoft Bluetooth Ergonomic', description: 'Confort longue durée, capteur précis et autonomie jusqu à 15 mois', prix: 59, image: SOURIS3, categorie: 'souris' },
  { id: 'sour-4', nom: 'Souris Corsair Harpoon', description: 'Gaming filaire, capteur 12000 DPI, légère et précise', prix: 35, image: SOURIS4, categorie: 'souris' },
  { id: 'sour-5', nom: 'Souris SteelSeries Rival 3', description: 'Gaming RGB, capteur TrueMove Core, design ambidextre', prix: 42, image: SOURIS5, categorie: 'souris' },
  { id: 'sour-6', nom: 'Souris HP Gaming 200', description: 'Gaming abordable, 6 boutons programmables, LED rouge', prix: 28, image: SOURIS1, categorie: 'souris' },
  
  // RAM
  { id: 'ra-1', nom: 'RAM Corsair Vengeance 16Go', description: 'DDR4 3200MHz, performances élevées pour gaming et multitâche intensif, design RGB', prix: 75, image: RAM1, categorie: 'ram' },
  { id: 'ra-2', nom: 'RAM Kingston HyperX Fury 8Go', description: 'DDR4 2666MHz, latence faible, fréquence rapide pour booster vos applications', prix: 65, image: RAM2, categorie: 'ram' },
  { id: 'ra-3', nom: 'RAM G.Skill Trident Z 32Go', description: 'DDR4 3600MHz, overclocking optimisé et dissipateur thermique en aluminium', prix: 85, image: RAM3, categorie: 'ram' },
  { id: 'ra-4', nom: 'RAM Crucial Ballistix 16Go', description: 'DDR4 3200MHz, stabilité et rapidité pour toutes vos tâches informatiques', prix: 60, image: RAM4, categorie: 'ram' },
  { id: 'ra-5', nom: 'RAM Teamgroup T-Force Delta 16Go', description: 'DDR4 3200MHz, performances fiables et design RGB dynamique', prix: 70, image: RAM5, categorie: 'ram' },
  { id: 'ra-6', nom: 'RAM Patriot Viper 8Go', description: 'DDR4 3000MHz, dissipateur thermique noir, excellent rapport qualité/prix', prix: 55, image: RAM2, categorie: 'ram' },
  
  // Claviers
  { id: 'cla-1', nom: 'Clavier Logitech G Pro', description: 'Clavier mécanique compact, switches rapides et éclairage RGB personnalisable', prix: 120, image: CLAVIER1, categorie: 'clavier' },
  { id: 'cla-2', nom: 'Clavier Razer BlackWidow', description: 'Switchs verts tactiles, rétroéclairage RGB et macros programmables pour gamers', prix: 110, image: CLAVIER2, categorie: 'clavier' },
  { id: 'cla-3', nom: 'Clavier Corsair K70 RGB', description: 'Clavier mécanique haut de gamme avec repose-poignets et touches anti-ghosting', prix: 130, image: CLAVIER3, categorie: 'clavier' },
  { id: 'cla-4', nom: 'Clavier SteelSeries Apex 5', description: 'Touches silencieuses, écran OLED intégré et éclairage RGB dynamique', prix: 100, image: CLAVIER4, categorie: 'clavier' },
  { id: 'cla-5', nom: 'Clavier HyperX Alloy FPS', description: 'Clavier mécanique compact, parfait pour le gaming FPS avec touches réactives', prix: 95, image: CLAVIER5, categorie: 'clavier' },
  { id: 'cla-6', nom: 'Clavier Logitech K845', description: 'Clavier mécanique élégant pour le bureau, touches silencieuses et design durable', prix: 85, image: CLAVIER2, categorie: 'clavier' },
  
  // Processeurs
  { id: 'proc-1', nom: 'Processeur Intel Core i9-13900K', description: 'Haute performance pour gaming et création de contenu, 24 threads, fréquence jusqu à 5,8 GHz', prix: 650, image: PROCESS1, categorie: 'processeur' },
  { id: 'proc-2', nom: 'Processeur AMD Ryzen 9 7950X', description: 'Puissant CPU 16 cœurs, idéal pour le multitâche et les applications lourdes', prix: 700, image: PROCESS2, categorie: 'processeur' },
  { id: 'proc-3', nom: 'Processeur Intel Core i7-13700K', description: 'Excellent rapport performance/prix, parfait pour gamers et streamers', prix: 450, image: PROCESS3, categorie: 'processeur' },
  { id: 'proc-4', nom: 'Processeur AMD Ryzen 7 7800X3D', description: 'Technologie 3D V-Cache pour des performances optimales en gaming', prix: 520, image: PROCESS4, categorie: 'processeur' },
  { id: 'proc-5', nom: 'Processeur Intel Core i5-13600K', description: 'CPU milieu de gamme, parfait pour PC gaming et productivité quotidienne', prix: 320, image: PROCESS5, categorie: 'processeur' },
  { id: 'proc-6', nom: 'Processeur AMD Ryzen 5 7600X', description: 'Rapide et efficace pour jeux et tâches multimédia, 6 cœurs et 12 threads', prix: 280, image: PROCESS2, categorie: 'processeur' },
  
  // Disques
  { id: 'disq-1', nom: 'SSD Samsung 1TB 980 Pro', description: 'SSD NVMe ultra-rapide, parfait pour gaming et montage vidéo', prix: 150, image: DISQUE1, categorie: 'disque' },
  { id: 'disq-2', nom: 'HDD Seagate Barracuda 2TB', description: 'Disque dur fiable pour le stockage de masse, 7200 RPM', prix: 80, image: DISQUE2, categorie: 'disque' },
  { id: 'disq-3', nom: 'SSD WD Black SN850 1TB', description: 'SSD NVMe hautes performances, idéal pour les PC gamers', prix: 160, image: DISQUE3, categorie: 'disque' },
  { id: 'disq-4', nom: 'HDD Toshiba 4TB P300', description: 'Stockage grande capacité pour vos fichiers, fiable et silencieux', prix: 100, image: DISQUE4, categorie: 'disque' },
  { id: 'disq-5', nom: 'SSD Crucial MX500 500GB', description: 'SSD SATA rapide et fiable, parfait pour le système d\'exploitation', prix: 60, image: DISQUE5, categorie: 'disque' },
  { id: 'disq-6', nom: 'SSD Kingston A2000 500GB', description: 'SSD NVMe abordable, bon compromis performance/prix', prix: 55, image: DISQUE2, categorie: 'disque' },
  
  // USB
  { id: 'us-1', nom: 'Clé USB SanDisk Ultra 128GB', description: 'Transferts rapides et stockage fiable pour tous vos fichiers', prix: 25, image: USB1, categorie: 'usb' },
  { id: 'us-2', nom: 'Clé USB Kingston DataTraveler 64GB', description: 'Design compact, idéal pour transporter vos documents', prix: 18, image: USB2, categorie: 'usb' },
  { id: 'us-3', nom: 'Clé USB Samsung BAR Plus 256GB', description: 'Résistante à l\'eau et aux chocs, très rapide en lecture et écriture', prix: 45, image: USB3, categorie: 'usb' },
  { id: 'us-4', nom: 'Clé USB Corsair Flash Voyager 128GB', description: 'Étanche et durable, parfaite pour une utilisation intensive', prix: 30, image: USB4, categorie: 'usb' },
  { id: 'us-5', nom: 'Clé USB PNY Pro Elite 64GB', description: 'Performances fiables pour le stockage et le transport de fichiers', prix: 20, image: USB5, categorie: 'usb' },
  { id: 'us-6', nom: 'Clé USB Lexar JumpDrive 32GB', description: 'Clé USB basique et économique, idéale pour usage occasionnel', prix: 12, image: USB2, categorie: 'usb' },
];

const Catalogue = () => {
  const [categorieActive, setCategorieActive] = useState('tous');
  const { ajouterAuPanier } = usePanier();
  const location = useLocation();
  const navigate = useNavigate();

  
  useEffect(() => {
    if (location.state?.scrollToProduct) {
      const { scrollToProduct, categorie } = location.state;
      
      
      if (categorie) {
        setCategorieActive(categorie);
      }
      
      
      setTimeout(() => {
        const productElement = document.getElementById(`product-${scrollToProduct}`);
        if (productElement) {
          productElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
          
          
          productElement.classList.add('highlight-product');
          setTimeout(() => {
            productElement.classList.remove('highlight-product');
          }, 2000);
        }
      }, 100);
      
     
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  const produitsOrdinateur = tousLesProduits.filter(p => p.id.startsWith('ord-'));
  const produitsSouris = tousLesProduits.filter(p => p.id.startsWith('sour-'));
  const produitsRam = tousLesProduits.filter(p => p.id.startsWith('ra-'));
  const produitsClavier = tousLesProduits.filter(p => p.id.startsWith('cla-'));
  const produitsProcesseur = tousLesProduits.filter(p => p.id.startsWith('proc-'));
  const produitsDisque = tousLesProduits.filter(p => p.id.startsWith('disq-'));
  const produitsUSB = tousLesProduits.filter(p => p.id.startsWith('us-'));

  const handleVoirDetails = (produitId) => {
    navigate(`/produit/${produitId}`);
  };

  const renderSection = (titre, produits, categorieKey) => {
    if (categorieActive !== 'tous' && categorieActive !== categorieKey) return null;

    return (
      <>
        <div className='hcatalogue' id={`section-${categorieKey}`}>
          <h2>{titre}</h2>
        </div>
        <div className="catalogue-list">
          {produits.map((produit) => (
            <div key={produit.id} className="produit-card" id={`product-${produit.id}`}>
              <img 
                src={produit.image} 
                alt={produit.nom} 
                className="produit-img"
                onClick={() => handleVoirDetails(produit.id)}
                style={{ cursor: 'pointer' }}
              />
              <h3 onClick={() => handleVoirDetails(produit.id)} style={{ cursor: 'pointer' }}>
                {produit.nom}
              </h3>
              <p>{produit.description}</p>
              <span className="prix">{produit.prix} GNf</span>
              <div className="produit-actions">
                <button 
                  onClick={() => handleVoirDetails(produit.id)}
                  className="btn-voir-details"
                >
                  Voir détails
                </button>
                <button 
                  onClick={() => ajouterAuPanier(produit)}
                  className="btn-ajouter"
                >
                  Ajouter au panier
                </button>
              </div>
            </div>
          ))}
        </div>
      </>
    );
  };

  return (
    <div className='catalogue'>
      <h1 style={{color:'#00D9FF'}}>Notre Catalogue</h1>
      <p className='pcatalogue'>
        Découvrez notre large sélection d'ordinateurs, composants et périphériques informatiques 
        de qualité. Que vous soyez particulier, étudiant ou professionnel, trouvez le matériel 
        adapté à vos besoins au meilleur prix.
      </p>

      <div className="filtres-container">
  <button
    onClick={() => setCategorieActive('tous')}
    className={`filtre-btn ${categorieActive === 'tous' ? 'active' : ''}`}
  >
    Tous
  </button>
  {['ordinateur', 'souris', 'ram', 'clavier', 'processeur', 'disque', 'usb'].map((cat) => (
    <button
      key={cat}
      onClick={() => setCategorieActive(cat)}
      className={`filtre-btn ${categorieActive === cat ? 'active' : ''}`}
    >
      {cat.charAt(0).toUpperCase() + cat.slice(1)}
    </button>
  ))}
</div>

      {renderSection('Ordinateur', produitsOrdinateur, 'ordinateur')}
      {renderSection('Souris', produitsSouris, 'souris')}
      {renderSection('RAM', produitsRam, 'ram')}
      {renderSection('Clavier', produitsClavier, 'clavier')}
      {renderSection('Processeur', produitsProcesseur, 'processeur')}
      {renderSection('Disque dur', produitsDisque, 'disque')}
      {renderSection('Clé USB', produitsUSB, 'usb')}
    </div>
  );
};

export default Catalogue;