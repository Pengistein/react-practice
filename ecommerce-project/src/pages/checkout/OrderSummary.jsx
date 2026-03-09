import {DeliveryDate} from './DeliveryDate.jsx';
import { DeliveryOptions } from './DeliveryOptions.jsx';
import { CartItemDetails } from './CartItemDetails.jsx';
import axios from 'axios';

export function OrderSummary({ cart, deliveryOptions, loadCart }) {
  return (
    <div className="order-summary">
            {deliveryOptions.length > 0 && cart.map(cartItem => {
              const selectedDeliveryOption = deliveryOptions.find(deliveryOption => {
                return deliveryOption.id === cartItem.deliveryOptionId

              });

              const deleteCartItem = async ()=>{
                await axios.delete(`/api/cart-items/${cartItem.productId}`);
                await loadCart();
              }
              return (
                <div key={cartItem.productId} className="cart-item-container">
                  <DeliveryDate selectedDeliveryOption={selectedDeliveryOption} />

                  <div className="cart-item-details-grid">
                    <CartItemDetails cartItem={cartItem} deleteCartItem={deleteCartItem} loadCart={loadCart} />
                    <DeliveryOptions cartItem={cartItem} deliveryOptions={deliveryOptions} loadCart={loadCart} />
                  </div>
                </div>
              );
            })}
          </div>
  );
}