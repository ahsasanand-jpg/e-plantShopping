import React, { useState, useEffect } from 'react'
import './ProductList.css'
import CartItem from './CartItem'
import { useDispatch, useSelector } from 'react-redux'
import { addItem } from './CartSlice'

function ProductList({ onHomeClick }) {
  const [showCart, setShowCart] = useState(false)
  const dispatch = useDispatch()
  const totalQuantity = useSelector((state) =>
    state.cart && state.cart.items
      ? state.cart.items.reduce((s, it) => s + (it.quantity || 0), 0)
      : 0
  )

  const handleCartClick = (e) => {
    e.preventDefault()
    setShowCart(!showCart)
  }

  const plantsArray = [
    {
      name: 'Aloe Vera',
      description: 'Air Purifying Plant',
      cost: 15,
      image:
        'https://upload.wikimedia.org/wikipedia/commons/2/25/Aloe_vera_flower.jpg',
    },
    {
      name: 'Snake Plant',
      description: 'Low maintenance indoor plant',
      cost: 20,
      image:
        'https://upload.wikimedia.org/wikipedia/commons/7/7e/Sansevieria_trifasciata.jpg',
    },
    {
      name: 'Peace Lily',
      description: 'Beautiful flowering indoor plant',
      cost: 25,
      image:
        'https://upload.wikimedia.org/wikipedia/commons/a/ab/Peace_Lily.jpg',
    },
  ]

  const styleObjUl = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0 20px',
  }

  return (
    <div className="product-grid">
      <div style={styleObjUl}>
        <div>
          <a href="#" onClick={onHomeClick} style={{ textDecoration: 'none', color: '#000' }}>
            Home
          </a>
        </div>

        <div style={{ position: 'relative' }}>
          <a href="#" onClick={handleCartClick} style={{ textDecoration: 'none', color: '#000' }}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" height="48" width="48">
              <path d="M..." />
            </svg>
          </a>
          <div
            className="cart_quantity_count"
            style={{
              position: 'absolute',
              right: '-5px',
              top: '-5px',
              background: '#2e7d32',
              borderRadius: '50%',
              padding: '3px 8px',
              color: '#fff',
              fontWeight: '700',
              fontSize: '14px',
            }}
          >
            {totalQuantity}
          </div>
        </div>
      </div>

      {!showCart ? (
        <div className="product-list">
          {plantsArray.map((plant) => (
            <div className="product-card" key={plant.name}>
              <img src={plant.image} alt={plant.name} className="product-image" />
              <h3 className="product-title">{plant.name}</h3>
              <p>{plant.description}</p>
              <p className="product-price">${plant.cost}</p>
              <button
                onClick={() => dispatch(addItem(plant))}
                className="add-btn"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={() => setShowCart(false)} />
      )}
    </div>
  )
}

export default ProductList
