import React, { useState } from 'react'
import Card  from 'react-bootstrap/Card'
import Button from 'react-bootstrap/Button';
import "../assets/css/components/ProductCard.css"
import images from "../assets/images/01.jpeg"


const ProductCard = () => {
  const [quantity, setQuantity] = useState(1);

  const increment = () => setQuantity(prev => prev + 1);
  const decrement = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

  return (
    <Card className="product-card" >
      <Card.Img className='image-card' variant="top" src={images} />
      <Card.Body className='body-card'>
        <Card.Title className='title-card'>BRILLO LABIAL LIP A PRUEBA DE AGUA Y DE LARGA DURACIÓN</Card.Title>
        
        <div className="price-section">
          <span className="old-price">$ 1800</span>
          <span className="current-price">$ 1179</span>
        </div>
        
        <div className="savings-info">
          Ahorras: $ 621 (34.5%)
        </div>

        <div className="quantity-selector">
          <button onClick={decrement} className="qty-btn">-</button>
          <span className="qty-value">{quantity}</span>
          <button onClick={increment} className="qty-btn">+</button>
        </div>
      
        <Button className='button-card' variant="outline-primary">Agregar al carrito</Button>
      </Card.Body>    
    </Card>
  )
}

export default ProductCard
