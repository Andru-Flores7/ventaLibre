import React from 'react'
import ProductCard from './ProductCard'
import "../assets/css/components/Contenedor.css"

const Contenedor = () => {
  return (
    <div className="product-container">
    {Array.from({ length: 10 }).map((_, index) => (
      <ProductCard key={index} />
    ))}
    </div>
  )
}

export default Contenedor