import React, { useState, useRef, useEffect } from 'react';
import './Navbar.css';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { usePanier } from '../../context/PanierContext';
import logo from '../../assets/logo.png';
import { Search } from 'lucide-react';
import { ShoppingCart } from 'lucide-react';

const Navbar = ({ produits = [] }) => {
  const [catalogue, setCatalogue] = useState('accueil');
  const [showSearch, setShowSearch] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const { panier } = usePanier();
  const navigate = useNavigate();
  const location = useLocation();
  const searchInputRef = useRef(null);
  const searchContainerRef = useRef(null);

  const nombreArticles = panier.reduce((sum, p) => sum + p.quantite, 0);

  
  const getActiveSection = () => {
    if (location.pathname === '/catalogue') return 'catalogue';
    if (location.pathname === '/') return catalogue;
    return '';
  };

  const activeSection = getActiveSection();

  
  useEffect(() => {
    if (showSearch && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [showSearch]);

 
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target)) {
        setShowResults(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  
  useEffect(() => {
    if (isMenuOpen) {
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      document.body.style.overflow = 'hidden';
      document.body.style.paddingRight = `${scrollbarWidth}px`;
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
      document.documentElement.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
      document.documentElement.style.overflow = '';
    };
  }, [isMenuOpen]);

  const openMenu = () => {
    setIsMenuOpen(true);
    setIsClosing(false);
  };

  const closeMenu = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsMenuOpen(false);
      setIsClosing(false);
    }, 300);
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);

    if (value.trim() === '') {
      setSearchResults([]);
      setShowResults(false);
      return;
    }

    const filtered = produits.filter((produit) => {
      const searchLower = value.toLowerCase();
      const nameMatch = produit.nom?.toLowerCase().includes(searchLower);
      const priceMatch = produit.prix?.toString().includes(value);
      return nameMatch || priceMatch;
    });

    setSearchResults(filtered);
    setShowResults(true);
  };

  const handleScrollToSection = (sectionId, categoryName) => {
    setCatalogue(categoryName);
    closeMenu();

    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => scrollToElement(sectionId), 100);
    } else {
      scrollToElement(sectionId);
    }
  };

  const scrollToElement = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const toggleSearch = () => {
    setShowSearch(!showSearch);
    if (showSearch) {
      setSearchTerm('');
      setSearchResults([]);
      setShowResults(false);
    }
    if (window.innerWidth <= 768) {
      closeMenu();
    }
  };

  const handleProductClick = (produit) => {
    setShowSearch(false);
    setSearchTerm('');
    setSearchResults([]);
    setShowResults(false);
    closeMenu();

    
    navigate('/catalogue', { 
      state: { 
        scrollToProduct: produit.id,
        categorie: produit.categorie 
      } 
    });
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <img src={logo} alt="Logo" />
          <span className="logo-text">OnlineComputer</span>
        </Link>

        
        <ul className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
          

          <li>
            <a
              href="#accueil"
              onClick={(e) => {
                e.preventDefault();
                handleScrollToSection('accueil', 'accueil');
              }}
              className={activeSection === 'accueil' ? 'active' : ''}
            >
              Accueil
            </a>
          </li>
          <li>
            <Link
              to="/catalogue"
              onClick={(e) => {
                e.preventDefault();
                setCatalogue('catalogue');
                closeMenu();
                navigate('/catalogue');
              }}
              className={activeSection === 'catalogue' ? 'active' : ''}
            >
              Produit
            </Link>
          </li>
          <li>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleScrollToSection('contact', 'contact');
              }}
              className={activeSection === 'contact' ? 'active' : ''}
            >
              Contact
            </a>
          </li>

          
          <li className="mobile-login-link">
            <button
              onClick={() => {
                closeMenu();
                navigate('/login');
              }}
              className="mobile-login-btn"
            >
              Se connecter
            </button>
          </li>
        </ul>

        
        {isMenuOpen && (
          <div
            className={`menu-overlay ${isClosing ? 'fade-out' : ''}`}
            onClick={closeMenu}
          ></div>
        )}

       
        <div className="navbar-actions">
          <div className="search-container" ref={searchContainerRef}>
          <Search
          onClick={toggleSearch}
          size={30} 
          color="#00D9FF"
          strokeWidth={1.9}  
          style={{ cursor: 'pointer' }} 
         />
            {showSearch && (
              <div className="search-input-wrapper">
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchTerm}
                  onChange={handleSearchChange}
                  placeholder="Nom ou prix..."
                  className="search-input"
                />

                {(showResults || searchTerm) && (
                  <div className="search-results">
                    {searchResults.length > 0 ? (
                      searchResults.map((produit) => (
                        <div
                          key={produit.id}
                          className="search-result-item"
                          onClick={() => handleProductClick(produit)}
                        >
                          {produit.image && (
                            <img src={produit.image} alt={produit.nom} />
                          )}
                          <div>
                            <div className="result-name">{produit.nom}</div>
                            <div className="result-price">{produit.prix} GNf</div>
                          </div>
                        </div>
                      ))
                    ) : searchTerm ? (
                      <div className="no-results">Aucun produit trouvé</div>
                    ) : null}
                  </div>
                )}
              </div>
            )}
          </div>

       
          <Link to="/panier" className="cart-link">
            {nombreArticles > 0 && (
              <span className="cart-badge">{nombreArticles}</span>
            )}
            <ShoppingCart 
             size={30} 
          color="#00D9FF"
          strokeWidth={1.9}  
          style={{ cursor: 'pointer' }} 
            />
          </Link>

         
          <button className="login-btn" onClick={() => navigate('/login')}>
            Se connecter
          </button>
        </div>

        
        <div
          className={`hamburger ${isMenuOpen ? 'active' : ''}`}
          onClick={() => (isMenuOpen ? closeMenu() : openMenu())}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>

      <style>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .navbar-logo .logo-text {
          display: inline-block;
        }
      `}</style>
    </nav>
  );
};

export default Navbar;