import { useState } from "react";
import { formatMoney } from "../../utils/money";
import axios from 'axios';
export function CartItemDetails({ cartItem, deleteCartItem, loadCart }) {
  const [isUpdatingQuantity, setIsUpdatingQuantity] = useState(false);
  const [quantity, setQuantity] = useState(cartItem.quantity);
  const updateQuantity = async (event) => {
    setQuantity(Number(event.target.value));
    await axios.put(`/api/cart-items/${cartItem.productId}`, {
      quantity: Number(event.target.value)
    });
    await loadCart();
    setIsUpdatingQuantity(false);
  }
    return (
      <>
        <img className="product-image"
          src={cartItem.product.image} />

        <div className="cart-item-details">
          <div className="product-name">
            {cartItem.product.name}
          </div>
          <div className="product-price">
            ${formatMoney(cartItem.product.priceCents)}
          </div>
          <div className="product-quantity">
            {isUpdatingQuantity ? (
              <input type="text" className="quantity-update" value={quantity} onKeyDown={(event)=>{
                if (event.key == 'Escape') {
                  setIsUpdatingQuantity(false);
                  setQuantity(cartItem.quantity);
                }
              }} onChange={updateQuantity}/>
            ) : (
            <span className="quantity-label">{cartItem.quantity}</span>
          )}
            <span className="update-quantity-link link-primary" onClick={() => { setIsUpdatingQuantity(true) }}>
              Update
            </span>
            <span className="delete-quantity-link link-primary" onClick={() => { deleteCartItem() }}>
              Delete
            </span>
          </div>
        </div>
      </>
    );
  }