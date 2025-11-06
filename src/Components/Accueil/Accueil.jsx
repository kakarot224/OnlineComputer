import React from 'react'
import './Accueil.css'
import { Link } from 'react-router-dom'

const Accueil = () => {
  return (
    <div className='Accueil' id='accueil'>
      <div className='Accueil-content'>
        <h1>Bienvenue chez Online-Computer</h1>
        <p>Votre destination ultime pour tous vos besoins informatiques.</p>
        <Link to="/catalogue"><button className='btn'>Explorer le catalogue</button></Link>
      </div>
    </div>
  )
}

export default Accueil
