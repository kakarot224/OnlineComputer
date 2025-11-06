import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { usePanier } from '../../context/PanierContext';
import { tousLesProduits } from './Catalogue';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { ajouterAuPanier } = usePanier();
  const [quantite, setQuantite] = useState(1);
  const [activeTab, setActiveTab] = useState('description');

  const produit = tousLesProduits.find(p => p.id === id);

  if (!produit) {
    return (
      <div className="product-detail-container">
        <div className="product-not-found">
          <h2>Produit non trouvé</h2>
          <button onClick={() => navigate('/catalogue')} className="btn-retour">
            Retour au catalogue
          </button>
        </div>
      </div>
    );
  }

  
  const detailsProduits = {
  
    'ord-1': {
      caracteristiques: [
        'Processeur: Intel Core i5-1235U (10 cœurs)',
        'RAM: 8 Go DDR4',
        'Stockage: SSD NVMe 512 Go',
        'Écran: 15.6" Full HD (1920x1080) Anti-reflet',
        'Carte graphique: Intel Iris Xe intégrée',
        'Batterie: Jusqu\'à 8 heures d\'autonomie',
        'Connectivité: WiFi 6, Bluetooth 5.2',
        'Ports: 2x USB-A, 2x USB-C, HDMI, Jack audio',
        'Poids: 1.8 kg',
        'Système: Windows 11 Pro'
      ],
      longueDescription: 'Le HP ProBook est l\'ordinateur portable idéal pour les professionnels et étudiants. Avec son processeur Intel i5 de dernière génération et ses 8 Go de RAM, il offre des performances fluides pour le multitâche, la navigation web, et les applications bureautiques. Son SSD de 512 Go garantit des démarrages rapides et un stockage généreux pour vos fichiers.',
      avantages: ['Design professionnel robuste', 'Excellente autonomie', 'Clavier confortable', 'Performances fiables']
    },
    'ord-2': {
      caracteristiques: [
        'GPU: NVIDIA GeForce RTX 4070',
        'Mémoire: 12 Go GDDR6X',
        'Interface: PCIe 4.0 x16',
        'Boost Clock: 2610 MHz',
        'Technologie: DLSS 3, Ray Tracing',
        'Ports: 3x DisplayPort 1.4a, 1x HDMI 2.1',
        'Consommation: 200W TDP',
        'Refroidissement: Triple ventilateurs',
        'Résolution supportée: Jusqu\'à 8K',
        'RGB: Éclairage personnalisable'
      ],
      longueDescription: 'La NVIDIA RTX 4070 est une carte graphique haut de gamme conçue pour le gaming 1440p et 4K, ainsi que pour la création de contenu 3D. Avec 12 Go de mémoire GDDR6X et l\'architecture Ada Lovelace, elle offre des performances exceptionnelles avec Ray Tracing et DLSS 3 pour des visuels époustouflants.',
      avantages: ['Ray Tracing en temps réel', 'DLSS 3 pour boost FPS', 'Parfait pour 1440p/4K gaming', 'Excellent pour la création 3D']
    },
    'ord-3': {
      caracteristiques: [
        'Type: Clavier mécanique filaire',
        'Switchs: Cherry MX Blue (tactiles)',
        'Rétroéclairage: RGB personnalisable',
        'Anti-ghosting: Toutes les touches',
        'Repose-poignets: Inclus et détachable',
        'Câble: USB tressé 1.8m',
        'Macros: Programmables',
        'Logiciel: Compatible Windows/Mac',
        'Durabilité: 50 millions de frappes',
        'Design: Cadre en aluminium'
      ],
      longueDescription: 'Ce clavier mécanique RGB offre une expérience de frappe exceptionnelle grâce à ses switchs Cherry MX Blue, appréciés pour leur retour tactile et leur son caractéristique. Le rétroéclairage RGB entièrement personnalisable vous permet de créer l\'ambiance parfaite pour vos sessions de gaming ou de travail.',
      avantages: ['Switchs premium Cherry MX', 'RGB entièrement personnalisable', 'Construction robuste', 'Parfait pour gaming et bureautique']
    },
    'ord-4': {
      caracteristiques: [
        'Processeur: Intel Core i7-1265U',
        'RAM: 16 Go DDR5',
        'Stockage: SSD 1 To',
        'Écran: 14" Full HD tactile',
        'Carte graphique: Intel Iris Xe',
        'Batterie: Jusqu\'à 10 heures',
        'Webcam: Full HD avec obturateur',
        'Audio: Speakers stéréo premium',
        'Poids: 1.6 kg',
        'Système: Windows 11 Home'
      ],
      longueDescription: 'Le Dell XPS 14 combine puissance et portabilité dans un châssis élégant. Parfait pour les créatifs et professionnels en déplacement, il offre un écran tactile magnifique et des performances solides pour toutes vos applications.',
      avantages: ['Ultra-portable et léger', 'Écran tactile de qualité', 'Performances excellentes', 'Design premium']
    },
    'ord-5': {
      caracteristiques: [
        'Processeur: AMD Ryzen 7 6800H',
        'RAM: 16 Go DDR5',
        'Stockage: SSD 512 Go',
        'Écran: 15.6" Full HD 144Hz',
        'GPU: NVIDIA RTX 3060 6Go',
        'Refroidissement: Système IceCool Pro',
        'Clavier: Rétroéclairé RGB',
        'Audio: DTS:X Ultra',
        'Poids: 2.3 kg',
        'Système: Windows 11 Home'
      ],
      longueDescription: 'L\'ASUS TUF Gaming est conçu pour les gamers exigeants. Avec sa RTX 3060 et son écran 144Hz, il offre une expérience de jeu fluide et immersive. Sa construction robuste garantit fiabilité et durabilité.',
      avantages: ['Performances gaming excellentes', 'Écran 144Hz fluide', 'Refroidissement efficace', 'Prix compétitif']
    },
    'ord-6': {
      caracteristiques: [
        'Processeur: Intel Core i5-1235U',
        'RAM: 8 Go DDR4',
        'Stockage: SSD 256 Go',
        'Écran: 14" Full HD',
        'Batterie: Jusqu\'à 12 heures',
        'Connectivité: WiFi 6, Bluetooth 5.1',
        'Webcam: HD avec obturateur',
        'Ports: USB-C, USB-A, HDMI',
        'Poids: 1.4 kg',
        'Système: Windows 11 Pro'
      ],
      longueDescription: 'Le Lenovo ThinkPad est reconnu pour sa fiabilité légendaire. Idéal pour les professionnels, il combine performances, autonomie exceptionnelle et clavier confortable dans un design sobre et robuste.',
      avantages: ['Autonomie exceptionnelle', 'Clavier légendaire', 'Robuste et fiable', 'Parfait pour mobilité']
    },

    // Souris
    'sour-1': {
      caracteristiques: [
        'Type: Sans fil (Bluetooth + USB)',
        'Capteur: Optique 1000 DPI',
        'Boutons: 7 programmables',
        'Autonomie: Jusqu\'à 24 mois',
        'Compatibilité: Windows, Mac, Linux',
        'Ergonomie: Design pour droitiers',
        'Silencieuse: 90% moins de bruit',
        'Scroll: Molette de précision',
        'Dimensions: 105 x 67 x 40 mm',
        'Poids: 101g'
      ],
      longueDescription: 'La Logitech M590 est parfaite pour le travail au bureau et en déplacement. Sa double connectivité permet de passer facilement entre deux appareils, tandis que sa conception silencieuse assure un environnement de travail calme.',
      avantages: ['Silencieuse', 'Longue autonomie', 'Multi-dispositifs', 'Confortable']
    },
    'sour-2': {
      caracteristiques: [
        'Type: Souris gaming filaire',
        'Capteur: Focus+ Optical 20 000 DPI',
        'Boutons: 8 programmables',
        'Polling Rate: 1000 Hz',
        'IPS: 650 pouces/seconde',
        'Rétroéclairage: RGB Chroma personnalisable',
        'Switchs: Optiques Razer',
        'Câble: Speedflex ultra-souple',
        'Poids: 82g',
        'Compatibilité: Windows, Mac'
      ],
      longueDescription: 'La Razer DeathAdder V2 est l\'une des souris gaming les plus populaires. Son capteur optique de 20 000 DPI offre une précision extrême, tandis que ses switchs optiques garantissent une réactivité instantanée. Le rétroéclairage RGB Chroma vous permet de personnaliser son apparence.',
      avantages: ['Capteur ultra-précis', 'Switchs optiques rapides', 'Design ergonomique éprouvé', 'RGB personnalisable']
    },
    'sour-3': {
      caracteristiques: [
        'Type: Sans fil Bluetooth',
        'Capteur: BlueTrack 1000 DPI',
        'Boutons: 4 boutons',
        'Autonomie: Jusqu\'à 15 mois',
        'Angle d\'inclinaison: 57° ergonomique',
        'Compatibilité: Windows, Mac',
        'Connectivité: Bluetooth 5.0',
        'Repose-pouce: Design ergonomique',
        'Poids: 135g',
        'Dimensions: 110 x 73 x 66 mm'
      ],
      longueDescription: 'La Microsoft Bluetooth Ergonomic Mouse est conçue pour réduire la fatigue lors des longues sessions de travail. Son angle d\'inclinaison naturel de 57° maintient votre poignet dans une position confortable, réduisant ainsi les tensions musculaires.',
      avantages: ['Design ergonomique avancé', 'Autonomie exceptionnelle', 'Confort longue durée', 'Connexion Bluetooth stable']
    },
    'sour-4': {
      caracteristiques: [
        'Type: Souris gaming filaire',
        'Capteur: PMW3327 12 000 DPI',
        'Boutons: 6 programmables',
        'Polling Rate: 1000 Hz',
        'Rétroéclairage: RGB 4 zones',
        'Switchs: Omron 20 millions de clics',
        'Câble: Tressé 1.8m',
        'Poids: 85g (ultra-léger)',
        'Glides: PTFE pour glisse optimale',
        'Compatibilité: Windows, Mac'
      ],
      longueDescription: 'La Corsair Harpoon RGB est une souris gaming légère et abordable, parfaite pour les joueurs débutants ou ceux qui préfèrent un design compact. Son capteur de 12 000 DPI offre une précision suffisante pour tous les jeux, et son poids léger permet des mouvements rapides.',
      avantages: ['Ultra-légère', 'Prix abordable', 'Capteur fiable', 'Design compact']
    },
    'sour-5': {
      caracteristiques: [
        'Type: Souris gaming filaire',
        'Capteur: TrueMove Core 8 500 DPI',
        'Boutons: 6 programmables',
        'Polling Rate: 1000 Hz',
        'Rétroéclairage: RGB Prism 3 zones',
        'Switchs: Mécaniques 60 millions',
        'Design: Ambidextre',
        'Câble: Flexible non-tressé',
        'Poids: 77g',
        'Compatibilité: Windows, Mac, Linux'
      ],
      longueDescription: 'La SteelSeries Rival 3 offre un excellent rapport qualité-prix avec son capteur TrueMove Core précis et son design ambidextre confortable. Son rétroéclairage RGB Prism à trois zones ajoute une touche d\'esthétique gaming à votre setup.',
      avantages: ['Design ambidextre', 'Capteur précis', 'Excellent rapport qualité/prix', 'RGB élégant']
    },
    'sour-6': {
      caracteristiques: [
        'Type: Souris gaming filaire',
        'Capteur: Optique 4000 DPI',
        'Boutons: 6 programmables',
        'Polling Rate: 1000 Hz',
        'Rétroéclairage: LED rouge',
        'Switchs: Standard 5 millions',
        'Câble: USB 1.5m',
        'Poids: 95g',
        'Design: Pour droitiers',
        'Compatibilité: Windows, Mac'
      ],
      longueDescription: 'La HP Gaming 200 est une souris gaming d\'entrée de gamme idéale pour les budgets serrés. Elle offre les fonctionnalités essentielles pour le gaming avec 6 boutons programmables et un éclairage LED rouge sobre.',
      avantages: ['Prix très abordable', 'Fonctionnalités gaming de base', 'Bonne ergonomie', 'Idéal débutants']
    },

    // RAM
    'ra-1': {
      caracteristiques: [
        'Capacité: 16 Go (2x8 Go)',
        'Type: DDR4',
        'Fréquence: 3200 MHz',
        'Latence: CL16',
        'Voltage: 1.35V',
        'Rétroéclairage: RGB Vengeance',
        'Profil XMP 2.0: Oui',
        'Dissipateur: Aluminium noir',
        'Hauteur: 51mm',
        'Compatibilité: Intel & AMD'
      ],
      longueDescription: 'La Corsair Vengeance RGB 16Go est parfaite pour les PC gaming et les stations de travail. Avec sa fréquence de 3200 MHz et son profil XMP 2.0, elle offre des performances élevées. Son éclairage RGB dynamique ajoute une touche esthétique à votre configuration.',
      avantages: ['RGB personnalisable', 'Performances élevées', 'Dissipateur efficace', 'XMP 2.0 pour overclock facile']
    },
    'ra-2': {
      caracteristiques: [
        'Capacité: 8 Go (1x8 Go)',
        'Type: DDR4',
        'Fréquence: 2666 MHz',
        'Latence: CL16',
        'Voltage: 1.2V',
        'Design: HyperX noir',
        'Profil: Auto-overclocking',
        'Dissipateur: Aluminium asymétrique',
        'Hauteur: 34mm (Low-profile)',
        'Compatibilité: Intel & AMD'
      ],
      longueDescription: 'La Kingston HyperX Fury 8Go est une mémoire fiable et abordable pour les configurations d\'entrée et milieu de gamme. Son design low-profile assure une compatibilité avec la plupart des ventirads imposants. Idéale pour le gaming 1080p et la bureautique intensive.',
      avantages: ['Design low-profile', 'Prix abordable', 'Auto-overclocking', 'Fiabilité Kingston']
    },
    'ra-3': {
      caracteristiques: [
        'Capacité: 32 Go (2x16 Go)',
        'Type: DDR4',
        'Fréquence: 3600 MHz',
        'Latence: CL16',
        'Voltage: 1.35V',
        'Rétroéclairage: RGB Trident Z',
        'Profil XMP 2.0: Oui',
        'Dissipateur: Aluminium premium',
        'Hauteur: 44mm',
        'Compatibilité: Intel XMP & AMD EXPO'
      ],
      longueDescription: 'La G.Skill Trident Z 32Go est conçue pour les utilisateurs exigeants : créateurs de contenu, streamers et gamers hardcore. Avec 3600 MHz et une latence CL16, elle offre d\'excellentes performances pour le multitâche intensif, le montage vidéo 4K et les jeux en ultra.',
      avantages: ['Capacité généreuse 32Go', 'Fréquence élevée 3600MHz', 'RGB spectaculaire', 'Parfait pour création contenu']
    },
    'ra-4': {
      caracteristiques: [
        'Capacité: 16 Go (2x8 Go)',
        'Type: DDR4',
        'Fréquence: 3200 MHz',
        'Latence: CL16',
        'Voltage: 1.35V',
        'Design: Noir sans RGB',
        'Profil XMP 2.0: Oui',
        'Dissipateur: Aluminium noir',
        'Hauteur: 40mm',
        'Compatibilité: Intel & AMD'
      ],
      longueDescription: 'La Crucial Ballistix 16Go offre un excellent équilibre entre performances et prix. Sans éclairage RGB, elle convient parfaitement aux builds sobres et professionnels. Sa fiabilité Crucial et sa garantie à vie en font un choix sûr pour tout type d\'utilisation.',
      avantages: ['Excellent rapport qualité/prix', 'Design sobre et élégant', 'Performances solides', 'Garantie à vie']
    },
    'ra-5': {
      caracteristiques: [
        'Capacité: 16 Go (2x8 Go)',
        'Type: DDR4',
        'Fréquence: 3200 MHz',
        'Latence: CL16',
        'Voltage: 1.35V',
        'Rétroéclairage: RGB Delta 120°',
        'Profil XMP 2.0: Oui',
        'Dissipateur: Aluminium avec diffuseur',
        'Hauteur: 45mm',
        'Compatibilité: Intel & AMD'
      ],
      longueDescription: 'La Teamgroup T-Force Delta RGB 16Go se distingue par son éclairage RGB à 120° offrant une illumination homogène et spectaculaire. Ses performances sont au rendez-vous avec 3200 MHz, ce qui en fait un excellent choix pour un PC gaming RGB.',
      avantages: ['RGB 120° spectaculaire', 'Bon rapport qualité/prix', 'Performances fiables', 'Design moderne']
    },
    'ra-6': {
      caracteristiques: [
        'Capacité: 8 Go (1x8 Go)',
        'Type: DDR4',
        'Fréquence: 3000 MHz',
        'Latence: CL16',
        'Voltage: 1.35V',
        'Design: Noir avec dissipateur',
        'Profil XMP 2.0: Oui',
        'Dissipateur: Aluminium Viper',
        'Hauteur: 42mm',
        'Compatibilité: Intel & AMD'
      ],
      longueDescription: 'La Patriot Viper 8Go est une option économique pour améliorer les performances de votre PC. Avec 3000 MHz, elle offre un bon compromis entre prix et performances pour les configurations gaming d\'entrée de gamme ou les upgrades de PC bureautiques.',
      avantages: ['Prix très abordable', 'Dissipateur thermique efficace', 'Fréquence correcte', 'Idéal pour upgrades']
    },

    // Claviers
    'cla-1': {
      caracteristiques: [
        'Type: Mécanique TKL (sans pavé numérique)',
        'Switchs: GX Blue Clicky',
        'Rétroéclairage: RGB LIGHTSYNC',
        'Connexion: USB-C détachable',
        'Polling Rate: 1000 Hz',
        'Anti-ghosting: Complet',
        'Macros: Programmables via G HUB',
        'Repose-poignets: Non inclus',
        'Dimensions: 361 x 153 x 34 mm',
        'Poids: 980g'
      ],
      longueDescription: 'Le Logitech G Pro est le clavier préféré des joueurs professionnels d\'esports. Son format compact TKL libère de l\'espace pour les mouvements amples de souris, tandis que ses switchs GX offrent une réponse tactile précise. Le RGB LIGHTSYNC permet une personnalisation complète.',
      avantages: ['Format compact TKL', 'Switchs rapides et précis', 'Qualité de construction premium', 'Câble détachable pratique']
    },
    'cla-2': {
      caracteristiques: [
        'Type: Mécanique pleine taille',
        'Switchs: Razer Green (tactiles et clicky)',
        'Rétroéclairage: RGB Chroma',
        'Connexion: USB',
        'Polling Rate: 1000 Hz',
        'Anti-ghosting: 10 touches',
        'Macros: Enregistrement à la volée',
        'Repose-poignets: Magnétique inclus',
        'Durabilité: 80 millions frappes',
        'Poids: 1320g'
      ],
      longueDescription: 'Le Razer BlackWidow est une légende du gaming mécanique. Ses switchs verts tactiles offrent un feedback sonore et physique satisfaisant. Le système RGB Chroma avec 16,8 millions de couleurs transforme votre bureau en spectacle lumineux synchronisé.',
      avantages: ['RGB Chroma spectaculaire', 'Switchs tactiles satisfaisants', 'Repose-poignets confortable', 'Macros programmables']
    },
    'cla-3': {
      caracteristiques: [
        'Type: Mécanique pleine taille',
        'Switchs: Cherry MX (au choix)',
        'Rétroéclairage: RGB par touche',
        'Connexion: USB',
        'Polling Rate: 1000 Hz',
        'Anti-ghosting: 100% (NKRO)',
        'Touches multimédia: Dédiées',
        'Repose-poignets: Détachable soft-touch',
        'Molette: Volume aluminium',
        'Poids: 1200g'
      ],
      longueDescription: 'Le Corsair K70 RGB est le summum du clavier gaming mécanique. Avec ses vrais switchs Cherry MX et son cadre en aluminium brossé, il respire la qualité. Le rétroéclairage RGB par touche permet une personnalisation infinie. Les touches multimédia dédiées ajoutent une grande praticité.',
      avantages: ['Switchs Cherry MX authentiques', 'Construction aluminium premium', 'Touches multimédia dédiées', 'RGB par touche']
    },
    'cla-4': {
      caracteristiques: [
        'Type: Hybride mécanique pleine taille',
        'Switchs: Hybrides bleus',
        'Rétroéclairage: RGB Prism',
        'Écran OLED: Oui (intégré)',
        'Connexion: USB',
        'Repose-poignets: Magnétique premium',
        'Molette: Métallique',
        'Anti-ghosting: Complet',
        'Logiciel: SteelSeries Engine',
        'Poids: 1100g'
      ],
      longueDescription: 'Le SteelSeries Apex 5 innove avec son écran OLED intégré qui affiche des informations du jeu, Discord, musique et plus. Ses switchs hybrides offrent un bon compromis entre clavier mécanique et membrane. Le repose-poignets magnétique premium assure un confort exceptionnel.',
      avantages: ['Écran OLED innovant', 'Repose-poignets premium', 'Switchs hybrides confortables', 'Molette métallique pratique']
    },
    'cla-5': {
      caracteristiques: [
        'Type: Mécanique TKL',
        'Switchs: HyperX Red (linéaires)',
        'Rétroéclairage: Rouge',
        'Connexion: USB détachable',
        'Polling Rate: 1000 Hz',
        'Anti-ghosting: Complet',
        'Mode gaming: Désactivation touches Windows',
        'Construction: Acier solide',
        'Keycaps: PBT texturés',
        'Poids: 1107g'
      ],
      longueDescription: 'Le HyperX Alloy FPS est conçu spécifiquement pour les joueurs FPS compétitifs. Son format TKL compact et ses switchs linéaires rouges permettent des frappes rapides et silencieuses. La construction en acier massif assure une durabilité à toute épreuve.',
      avantages: ['Parfait pour FPS', 'Construction ultra-solide', 'Switchs linéaires rapides', 'Format compact TKL']
    },
    'cla-6': {
      caracteristiques: [
        'Type: Mécanique pleine taille',
        'Switchs: Romer-G Tactile',
        'Rétroéclairage: Blanc',
        'Connexion: USB',
        'Anti-ghosting: 26 touches',
        'Design: Minimaliste et sobre',
        'Pieds: Réglables 3 hauteurs',
        'Keycaps: ABS durables',
        'Garantie: 3 ans',
        'Poids: 1050g'
      ],
      longueDescription: 'Le Logitech K845 est un clavier mécanique élégant pour le bureau et la maison. Son design sobre et professionnel s\'intègre parfaitement dans n\'importe quel environnement. Les switchs Romer-G offrent un excellent feedback tactile pour la frappe de longs documents.',
      avantages: ['Design professionnel sobre', 'Excellent pour bureautique', 'Switchs confortables', 'Garantie 3 ans']
    },

    // Processeurs
    'proc-1': {
      caracteristiques: [
        'Cœurs: 24 (8P + 16E)',
        'Threads: 32',
        'Fréquence de base: 3.0 GHz',
        'Fréquence Boost: 5.8 GHz',
        'Cache: 36 Mo L3',
        'TDP: 125W (253W PL2)',
        'Socket: LGA 1700',
        'Mémoire: DDR5-5600 / DDR4-3200',
        'iGPU: Intel UHD 770',
        'Overclocking: Débloqué (K)'
      ],
      longueDescription: 'L\'Intel Core i9-13900K est le processeur flagship de 13e génération, offrant des performances exceptionnelles pour le gaming 4K, le streaming, le rendu 3D et la création de contenu. Ses 24 cœurs hybrides (Performance + Efficiency) gèrent facilement les charges de travail les plus exigeantes.',
      avantages: ['Performances exceptionnelles', 'Parfait pour multitâche intensif', 'Excellent en gaming', 'Overclocking débloqué']
    },
    'proc-2': {
      caracteristiques: [
        'Cœurs: 16',
        'Threads: 32',
        'Fréquence de base: 4.5 GHz',
        'Fréquence Boost: 5.7 GHz',
        'Cache: 64 Mo L3',
        'TDP: 170W',
        'Socket: AM5',
        'Mémoire: DDR5-5200',
        'iGPU: Radeon Graphics',
        'Architecture: Zen 4'
      ],
      longueDescription: 'L\'AMD Ryzen 9 7950X est la réponse d\'AMD aux processeurs Intel haut de gamme. Avec 16 cœurs Zen 4, il excelle dans les tâches multi-threadées comme le rendu 3D, la compilation de code et l\'encodage vidéo. Ses performances en gaming sont également excellentes.',
      avantages: ['16 cœurs puissants', 'Architecture Zen 4 efficace', 'Excellent pour création', 'Support DDR5 et PCIe 5.0']
    },
    'proc-3': {
      caracteristiques: [
        'Cœurs: 16 (8P + 8E)',
        'Threads: 24',
        'Fréquence de base: 3.4 GHz',
        'Fréquence Boost: 5.4 GHz',
        'Cache: 30 Mo L3',
        'TDP: 125W (253W PL2)',
        'Socket: LGA 1700',
        'Mémoire: DDR5-5600 / DDR4-3200',
        'iGPU: Intel UHD 770',
        'Overclocking: Débloqué (K)'
      ],
      longueDescription: 'L\'Intel Core i7-13700K offre un excellent compromis entre performances et prix. Avec 16 cœurs, il est parfait pour le gaming, le streaming simultané et les applications de création. Son rapport qualité/prix en fait un choix très populaire chez les gamers et créateurs.',
      avantages: ['Excellent rapport qualité/prix', 'Parfait pour gaming + streaming', '16 cœurs polyvalents', 'Consommation maîtrisée']
    },
    'proc-4': {
      caracteristiques: [
        'Cœurs: 8',
        'Threads: 16',
        'Fréquence de base: 4.0 GHz',
        'Fréquence Boost: 5.0 GHz',
        'Cache: 96 Mo L3 (3D V-Cache)',
        'TDP: 120W',
        'Socket: AM5',
        'Mémoire: DDR5-5200',
        'Architecture: Zen 4',
        'Technologie: 3D V-Cache'
      ],
      longueDescription: 'L\'AMD Ryzen 7 7800X3D est LE processeur gaming par excellence grâce à sa technologie 3D V-Cache qui triple le cache L3. Cette innovation offre des gains de performances impressionnants dans les jeux, surpassant souvent des processeurs plus chers. Un must pour les gamers purs.',
      avantages: ['Meilleur CPU pour gaming pur', 'Technologie 3D V-Cache unique', 'Performances/Watt excellentes', 'Température modérée']
    },
    'proc-5': {
      caracteristiques: [
        'Cœurs: 14 (6P + 8E)',
        'Threads: 20',
        'Fréquence de base: 3.5 GHz',
        'Fréquence Boost: 5.1 GHz',
        'Cache: 24 Mo L3',
        'TDP: 125W (181W PL2)',
        'Socket: LGA 1700',
        'Mémoire: DDR5-5600 / DDR4-3200',
        'iGPU: Intel UHD 770',
        'Overclocking: Débloqué (K)'
      ],
      longueDescription: 'L\'Intel Core i5-13600K est le sweet spot pour les PC gaming milieu/haut de gamme. Ses 14 cœurs offrent d\'excellentes performances en 1440p et même en 4K gaming. C\'est le choix idéal pour construire un PC gaming performant sans exploser le budget.',
      avantages: ['Meilleur rapport perf/prix', 'Parfait pour gaming 1440p', '14 cœurs suffisants', 'Overclocking facile']
    },
    'proc-6': {
      caracteristiques: [
        'Cœurs: 6',
        'Threads: 12',
        'Fréquence de base: 4.7 GHz',
        'Fréquence Boost: 5.3 GHz',
        'Cache: 32 Mo L3',
        'TDP: 105W',
        'Socket: AM5',
        'Mémoire: DDR5-5200',
        'iGPU: Radeon Graphics',
        'Architecture: Zen 4'
      ],
      longueDescription: 'L\'AMD Ryzen 5 7600X est un processeur 6 cœurs performant pour le gaming 1080p et 1440p. Sa fréquence boost élevée de 5.3 GHz garantit d\'excellentes performances dans les jeux. C\'est un choix intelligent pour un PC gaming économique mais puissant.',
      avantages: ['Excellent pour gaming 1080p/1440p', 'Prix abordable', '6 cœurs suffisants', 'Fréquences élevées']
    },

    // Disques durs et SSD
    'disq-1': {
      caracteristiques: [
        'Capacité: 1 To',
        'Type: SSD NVMe M.2',
        'Interface: PCIe 4.0 x4',
        'Lecture séquentielle: 7000 Mo/s',
        'Écriture séquentielle: 5000 Mo/s',
        'IOPS lecture: 1M',
        'IOPS écriture: 1M',
        'Contrôleur: Samsung Elpis',
        'DRAM: Oui',
        'Garantie: 5 ans'
      ],
      longueDescription: 'Le Samsung 980 Pro est l\'un des SSD NVMe les plus rapides du marché. Avec des vitesses de lecture jusqu\'à 7000 Mo/s, il est parfait pour le gaming, réduisant drastiquement les temps de chargement, et pour le montage vidéo 4K/8K. Sa technologie V-NAND assure fiabilité et durabilité.',
      avantages: ['Vitesses exceptionnelles', 'Parfait pour gaming et création', 'Fiabilité Samsung', 'Support PCIe 4.0']
    },
    'disq-2': {
      caracteristiques: [
        'Capacité: 2 To',
        'Type: HDD 3.5"',
        'Vitesse rotation: 7200 RPM',
        'Interface: SATA III 6 Gb/s',
        'Cache: 256 Mo',
        'Débit: Jusqu\'à 220 Mo/s',
        'Technologie: Multi-Tier Caching',
        'Niveau sonore: Silencieux',
        'MTBF: 1 million heures',
        'Garantie: 2 ans'
      ],
      longueDescription: 'Le Seagate Barracuda 2To est un disque dur classique fiable pour le stockage de masse. Parfait pour stocker votre bibliothèque de jeux, photos, vidéos et documents. Sa vitesse de 7200 RPM et ses 256 Mo de cache offrent des performances correctes à un prix imbattable.',
      avantages: ['Grand espace à petit prix', 'Fiabilité éprouvée', 'Silencieux', 'Idéal stockage secondaire']
    },
    'disq-3': {
  caracteristiques: [
    'Capacité: 1 To',
    'Type: SSD NVMe M.2',
    'Interface: PCIe 4.0 x4',
    'Lecture séquentielle: 7300 Mo/s',
    'Écriture séquentielle: 6300 Mo/s',
    'IOPS lecture: 1M',
    'IOPS écriture: 1.1M',
    'Dissipateur: Inclus',
    'DRAM: Oui',
    'Garantie: 5 ans'
  ],
  longueDescription: 'Le WD Black SN850X 1To est un SSD NVMe de dernière génération conçu pour les gamers et créateurs exigeants. Il offre des vitesses fulgurantes, des performances constantes et une fiabilité exemplaire, idéal pour booster les temps de chargement et la réactivité du système.',
  avantages: [
    'Vitesses extrêmes PCIe 4.0',
    'Excellente endurance et fiabilité',
    'Dissipateur intégré pour une meilleure gestion thermique',
    'Garantie 5 ans'
  ]
},

'disq-4': {
  caracteristiques: [
    'Capacité: 500 Go',
    'Type: SSD SATA 2.5"',
    'Interface: SATA III 6 Gb/s',
    'Lecture séquentielle: 560 Mo/s',
    'Écriture séquentielle: 530 Mo/s',
    'Technologie mémoire: 3D NAND TLC',
    'Consommation: Faible',
    'MTBF: 1.8 million d’heures',
    'Résistance aux chocs: 1500G',
    'Garantie: 3 ans'
  ],
  longueDescription: 'Le Crucial MX500 500Go est un SSD SATA fiable et performant qui offre une nette amélioration par rapport aux disques durs traditionnels. Idéal pour redonner vie à un PC ou portable, il combine rapidité, endurance et sécurité des données grâce à la technologie AES 256 bits.',
  avantages: [
    'Excellent rapport qualité/prix',
    'Fiabilité reconnue de Crucial',
    'Performances constantes',
    'Sécurité des données intégrée'
  ]
},

'disq-5': {
  caracteristiques: [
    'Capacité: 4 To',
    'Type: HDD 3.5"',
    'Vitesse rotation: 5400 RPM',
    'Interface: SATA III 6 Gb/s',
    'Cache: 256 Mo',
    'Technologie: SMR',
    'Utilisation: Stockage massif / NAS léger',
    'Bruit: Très faible',
    'MTBF: 800 000 heures',
    'Garantie: 2 ans'
  ],
  longueDescription: 'Le Toshiba P300 4To est un disque dur spacieux et économique, parfait pour stocker de grandes bibliothèques multimédias ou servir de solution de sauvegarde. Silencieux et stable, il répond aux besoins de stockage massif à faible coût.',
  avantages: [
    'Grande capacité de stockage',
    'Silencieux et économe',
    'Prix très compétitif',
    'Idéal pour les sauvegardes et NAS domestiques'
  ]
},

'disq-6': {
  caracteristiques: [
    'Capacité: 2 To',
    'Type: SSD externe',
    'Interface: USB 3.2 Gen 2 Type-C',
    'Lecture séquentielle: 1050 Mo/s',
    'Écriture séquentielle: 1000 Mo/s',
    'Résistance: Chocs et eau (IP65)',
    'Boîtier: Aluminium',
    'Compatibilité: Windows, Mac, Android',
    'Poids: 58 g',
    'Garantie: 3 ans'
  ],
  longueDescription: 'Le Samsung T7 Shield 2To est un SSD externe robuste et ultra-rapide, idéal pour les créateurs de contenu, photographes et professionnels en déplacement. Sa conception résistante et son débit impressionnant garantissent des transferts rapides et sûrs partout.',
  avantages: [
    'Compact et solide (IP65)',
    'Vitesses USB 3.2 ultra-rapides',
    'Compatible multi-plateformes',
    'Parfait pour les déplacements'
  ]
},

'us-1': {
  caracteristiques: [
    'Capacité: 32 Go',
    'Interface: USB 3.2 Gen 1',
    'Vitesse lecture: 100 Mo/s',
    'Vitesse écriture: 30 Mo/s',
    'Compatibilité: Windows / Mac / Linux',
    'Boîtier: Plastique noir mat',
    'Taille: Compacte',
    'Connecteur: Rétractable',
    'Température de fonctionnement: 0°C à 60°C',
    'Garantie: 2 ans'
  ],
  longueDescription: 'La Kingston DataTraveler Exodia 32 Go est une clé USB fiable et rapide pour un usage quotidien. Idéale pour transporter vos fichiers, photos et documents en toute simplicité, elle offre un bon rapport qualité-prix.',
  avantages: [
    'Compacte et légère',
    'Excellent rapport qualité/prix',
    'Connecteur rétractable pratique',
    'Compatible universellement'
  ]
},

'us-2': {
  caracteristiques: [
    'Capacité: 64 Go',
    'Interface: USB 3.2 Gen 1',
    'Vitesse lecture: 120 Mo/s',
    'Vitesse écriture: 40 Mo/s',
    'Boîtier: Aluminium',
    'Résistance: Chocs et éclaboussures',
    'Anneau porte-clés intégré',
    'Compatibilité: PC / Mac / TV / Voiture',
    'Poids: 12 g',
    'Garantie: 3 ans'
  ],
  longueDescription: 'La SanDisk Ultra Flair 64 Go allie vitesse et durabilité. Son boîtier en métal résistant protège vos données tout en offrant des performances de transfert rapides.',
  avantages: [
    'Boîtier métallique élégant et robuste',
    'Vitesse de transfert élevée',
    'Idéale pour les fichiers multimédias',
    'Garantie 3 ans'
  ]
},

'us-3': {
  caracteristiques: [
    'Capacité: 128 Go',
    'Interface: USB 3.2 Gen 2',
    'Vitesse lecture: 400 Mo/s',
    'Vitesse écriture: 200 Mo/s',
    'Technologie: NAND TLC',
    'Chiffrement: AES 256 bits',
    'Compatibilité: Windows / macOS / Linux',
    'Boîtier: Métal brossé',
    'Température: -10°C à 70°C',
    'Garantie: 5 ans'
  ],
  longueDescription: 'La Corsair Flash Voyager GTX 128 Go est une clé USB hautes performances qui rivalise avec un SSD portable. Parfaite pour les professionnels qui manipulent de gros fichiers et exigent rapidité et fiabilité.',
  avantages: [
    'Performances SSD dans une clé USB',
    'Sécurité renforcée (AES 256 bits)',
    'Solide et durable',
    'Garantie longue de 5 ans'
  ]
},

'us-4': {
  caracteristiques: [
    'Capacité: 16 Go',
    'Interface: USB 2.0',
    'Vitesse lecture: 25 Mo/s',
    'Vitesse écriture: 10 Mo/s',
    'Compatibilité: Tous systèmes',
    'Design: Mini format',
    'Poids: 5 g',
    'Couleur: Noir / Bleu',
    'Plug and Play: Oui',
    'Garantie: 1 an'
  ],
  longueDescription: 'La Transcend JetFlash 16 Go est une clé USB économique conçue pour un usage simple : stockage de documents, présentations ou fichiers légers. Solide et pratique, elle tient facilement sur un porte-clés.',
  avantages: [
    'Prix abordable',
    'Format compact',
    'Facile à transporter',
    'Parfaite pour un usage bureautique'
  ]
},

'us-5': {
  caracteristiques: [
    'Capacité: 256 Go',
    'Interface: USB 3.2 Gen 2',
    'Vitesse lecture: 420 Mo/s',
    'Vitesse écriture: 380 Mo/s',
    'Boîtier: Aluminium renforcé',
    'Résistance: Eau, poussière, chocs',
    'Chiffrement matériel: Oui',
    'Compatibilité: Windows, macOS, Linux',
    'Sécurité: Protection par mot de passe',
    'Garantie: 5 ans'
  ],
  longueDescription: 'La Samsung BAR Plus 256 Go combine élégance et robustesse. Sa conception en métal assure une excellente durabilité, tandis que ses vitesses élevées garantissent des transferts instantanés.',
  avantages: [
    'Vitesse très élevée',
    'Design premium en métal',
    'Résistante à l’eau et aux chocs',
    'Sécurité avancée intégrée'
  ]
},

'us-6': {
  caracteristiques: [
    'Capacité: 512 Go',
    'Interface: USB-C 3.2 Gen 2',
    'Vitesse lecture: 450 Mo/s',
    'Vitesse écriture: 400 Mo/s',
    'Double connectique: USB-A / USB-C',
    'Compatibilité: PC, Mac, Smartphone, Tablette',
    'Technologie: OTG (On-The-Go)',
    'Matériau: Aluminium brossé',
    'Poids: 14 g',
    'Garantie: 5 ans'
  ],
  longueDescription: 'La SanDisk Ultra Dual Drive Go 512 Go est une clé USB polyvalente dotée d’un double connecteur USB-A et USB-C. Idéale pour transférer facilement vos données entre smartphone, tablette et ordinateur.',
  avantages: [
    'Double connecteur USB-A / USB-C',
    'Très rapide (USB 3.2 Gen 2)',
    'Grande capacité de 512 Go',
    'Idéale pour les utilisateurs mobiles'
  ]
},


    
  };

  const details = detailsProduits[produit.id] || {
    caracteristiques: ['Informations à venir'],
    longueDescription: 'Description détaillée à venir.',
    avantages: ['Produit de qualité']
  };

  const handleAjouterAuPanier = () => {
    for (let i = 0; i < quantite; i++) {
      ajouterAuPanier(produit);
    }
    
    const btn = document.querySelector('.btn-ajouter-panier');
    btn.textContent = '✓ Ajouté !';
    btn.style.backgroundColor = '#28a745';
    setTimeout(() => {
      btn.textContent = 'Ajouter au panier';
      btn.style.backgroundColor = '';
    }, 2000);
  };

  return (
    <div className="product-detail-container">
      <button onClick={() => navigate('/catalogue')} className='btn-retour'>
        ← Retour au catalogue
      </button>

      <div className="product-detail-content">
       
        <div className="product-image-section">
          <img src={produit.image} alt={produit.nom} className="product-main-image" />
        </div>

        
        <div className="product-info-section">
          <h1 className="product-title">{produit.nom}</h1>
          <p className="product-short-desc">{produit.description}</p>
          
          <div className="product-price-section">
            <span className="product-price">{produit.prix} GNf</span>
            <span className="product-category">
              Catégorie: {produit.categorie}
            </span>
          </div>

          
          <div className="product-actions">
            <div className="quantity-selector">
              <label>Quantité:</label>
              <div className="quantity-controls">
                <button 
                  onClick={() => setQuantite(Math.max(1, quantite - 1))}
                  className='qty-btn'
                >
                  -
                </button>
                <span className="quantity-display">{quantite}</span>
                <button 
                  onClick={() => setQuantite(quantite + 1)}
                  className='qty-btn'
                >
                  +
                </button>
              </div>
            </div>

            <button 
              onClick={handleAjouterAuPanier}
             className='btn'
            >
              Ajouter au panier
            </button>
          </div>

          
          <div className="product-highlights">
            <h3>Points forts</h3>
            <ul>
              {details.avantages.map((avantage, index) => (
                <li key={index}>✓ {avantage}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      
      <div className="product-tabs">
        <div className="tabs-header">
          <button 
          
            className={activeTab === 'description' ? 'tab-btn active' : 'tab-btn'}
            onClick={() => setActiveTab('description')}
          >
            Description
          </button>
          <button 
            className={activeTab === 'specs' ? 'tab-btn active' : 'tab-btn'}
            onClick={() => setActiveTab('specs')}
          >
            Caractéristiques
          </button>
        </div>

        <div className="tabs-content">
          {activeTab === 'description' && (
            <div className="tab-panel">
              <h3>Description détaillée</h3>
              <p>{details.longueDescription}</p>
            </div>
          )}

          {activeTab === 'specs' && (
            <div className="tab-panel">
              <h3>Caractéristiques techniques</h3>
              <ul className="specs-list">
                {details.caracteristiques.map((spec, index) => (
                  <li key={index}>{spec}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;