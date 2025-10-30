import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeItem, updateQuantity, clearCart } from "./CartSlice";
import "./ProductList.css";

export default function CartItem({ onContinueShopping }) {
  const dispatch = useDispatch();
  const items = useSelector((state) => (state.cart && state.cart.items) ? state.cart.items : []);

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, amount: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, amount: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  const calculateTotalAmount = () => {
    return items.reduce((sum, it) => sum + (it.cost || 0) * (it.quantity || 1), 0);
  };

  return (
    <div className="product-grid">
      <h2 style={{ textAlign: "center" }}>Your Shopping Cart</h2>

      {items.length === 0 ? (
        <div style={{ textAlign: "center", padding: 20 }}>
          <p>Your cart is empty.</p>
          <button onClick={onContinueShopping} className="product-button">Continue Shopping</button>
        </div>
      ) : (
        <>
          <div className="product-list">
            {items.map((item) => (
              <div key={item.name} className="product-card">
                <img src={item.image} alt={item.name} className="product-image" />
                <h3 className="product-title">{item.name}</h3>
                <p>{item.description}</p>
                <p className="product-price">Unit: ${item.cost}</p>
                <p className="product-price">Subtotal: ${(item.cost * item.quantity).toFixed(2)}</p>
                <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 8 }}>
                  <button onClick={() => handleDecrement(item)}>-</button>
                  <div style={{ padding: "6px 12px" }}>{item.quantity}</div>
                  <button onClick={() => handleIncrement(item)}>+</button>
                </div>
                <div style={{ marginTop: 8 }}>
                  <button onClick={() => handleRemove(item)} className="product-button">Remove</button>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: 24 }}>
            <h3>Total: ${calculateTotalAmount().toFixed(2)}</h3>
            <div style={{ display: "flex", justifyContent: "center", gap: 12, marginTop: 8 }}>
              <button onClick={onContinueShopping} className="product-button">Continue Shopping</button>
              <button onClick={() => { alert("Checkout functionality will be added later."); dispatch(clearCart()); }} className="product-button">Checkout</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
