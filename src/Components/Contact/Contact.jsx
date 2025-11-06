import React, { useState } from 'react';
import './Contact.css';
import { MapPinHouse } from 'lucide-react';
import { Phone } from 'lucide-react';
import { Mail } from 'lucide-react';
import { Clock } from 'lucide-react';
import { Send } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);

     
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });

  
      setTimeout(() => {
        setIsSubmitted(false);
      }, 3000);
    }, 800);
  };

  return (
    <section className="contact-section">
      <div className="contact-container">
        <h2 className="contact-title" id='contact'>Contactez-nous</h2>
        <p className="contact-subtitle">
          Une question ? Un projet ? Remplissez le formulaire ci-dessous.
        </p>

        <div className="contact-grid">
          <form className="contact-form" onSubmit={handleSubmit}>
            {isSubmitted && (
              <div className="success-message">
                Message envoyé avec succès !
              </div>
            )}

            <div className="form-group">
              <label htmlFor="name">Nom complet</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="alpha sow"
                disabled={isSubmitting}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="alpha@example.com"
                disabled={isSubmitting}
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Sujet</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                placeholder="Demande de devis"
                disabled={isSubmitting}
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Votre message ici..."
                disabled={isSubmitting}
              ></textarea>
            </div>

            <button
              type="submit"
              className="submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Envoi en cours...' : 'Envoyer le message'}
            </button>
          </form>

        
          <div className="contact-info">
            <h3>Nos coordonnées</h3>
            <div className="info-item">
              <span className="info-icon"><MapPinHouse /></span>
              <p>Conakry kobaya</p>
            </div>
            <div className="info-item">
              <span className="info-icon"><Phone /></span>
              <p>
                <a 
                  href="https://wa.me/224624000000" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="contact-link phone"
                >
                  +224 624 00 00 00
                </a>
              </p>
            </div>

            <div className="info-item">
              <span className="info-icon"><Mail /></span>
              <p>
                <a 
                  href="mailto:contact@onlinecomputer.com" 
                  className="contact-link email"
                >
                  contact@onlinecomputer.com
                </a>
              </p>
            </div>
            <div className="info-item">
              <span className="info-icon"><Clock /></span>
              <p>Lun - Ven : 9h - 18h</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;