import React, { useState } from 'react'
import './Footer.css'
import logo from '../../assets/logo.png';

import { Instagram } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { Mail } from 'lucide-react';
import { Facebook } from 'lucide-react';

const Footer = () => {
    const [catalogue, setCatalogue] = useState('accueil');
    const navigate = useNavigate();
    const handleScrollToSection = (sectionId, categoryName) => {
    setCatalogue(categoryName);
    
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };
  return (
    <div className='footer'>
        <div className="footer-content">
            <div className="footer-content-left">
                <p className='plogo'><img src={logo} alt=""width={50} height={50} />OnlineComputer</p>
                <p>
                    Online Computer Shop Technologie et performance à portée de main.  
                    Livraison rapide • Paiement sécurisé • Support client 7j/7
                </p>
               
            </div>
            <div className="footer-content-center">
                <h2>COMPANY</h2>
              <ul>
               <li>
          <a 
            href="#accueil"
            onClick={(e) => {
              e.preventDefault();
              handleScrollToSection("accueil", "accueil");
            }}
            className={catalogue === "accueil" ? "active" : ""}
          >
            accueil
          </a>
        </li>
        <li>
          <a 
            href="#catalogue"
            onClick={(e) => {
              e.preventDefault();
              handleScrollToSection("catalogue", "catalogue");
            }}
            className={catalogue === "catalogue" ? "active" : ""}
          >
            catalogue
          </a>
        </li>
        <li>
          <a 
            href="#produit"
            onClick={(e) => {
              e.preventDefault();
              handleScrollToSection("produit", "produit");
            }}
            className={catalogue === "produit" ? "active" : ""}
          >
            produit
          </a>
        </li>
        <li>
          <a 
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleScrollToSection("contact", "contact");
            }}
            className={catalogue === "contact" ? "active" : ""}
          >
            contact
          </a>
        </li>
      </ul>
            </div>
            <div className="footer-content-right">
                    <h2>Contactez-nous</h2>
             <ul className="footer-contact">
                <li>
                    <a 
                    href="tel:+224624000000" 
                    className="contact-link phone"
                    target="_blank"
                    >
                    <span className="icon"><Phone className='icon1' /></span>
                    +224 624 00 00 00
                    </a>
                </li>
                <li>
                    <a 
                    href="mailto:contact@onlinecomputer.com" 
                    
                    >
                    <span><Mail className='icon1' /></span>
                      contact@onlinecomputer.com
                    </a>
                </li>
            </ul>
            </div>
            <div className="footer-content-right2">
            <h2>Mentions légales</h2>
            <p>
              © 2025 Online Computer Shop — Tous droits réservés.
            </p>
          </div>

        </div>
       <hr />
    </div>
  )
}

export default Footer
