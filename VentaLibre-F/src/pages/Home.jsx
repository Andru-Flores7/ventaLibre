import React from 'react'
import "../assets/css/pages/Home.css"
import Header from '../components/Header'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Catalog from '../components/Contenedor'

const Home = () => {
  return (
    <div className="home-container">
      <Header />
      <main>
        <Navbar />
        {/* Contenido principal de la home */}
        <Catalog/>
      </main>
      <Footer />
    </div>
  )
}

export default Home