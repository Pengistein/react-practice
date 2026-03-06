import { Link, useParams } from 'react-router';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { Header } from '../components/Header.jsx';
import trackingFavicon from '../assets/images/tracking-favicon.png';
import './TrackingPage.css';
import dayjs from 'dayjs';

export function TrackingPage({ cart }) {
  const [order, setOrder] = useState(null);
  const { orderId, productId } = useParams();
  useEffect(() => {
    async function fetchTrackingData() {
      const response = await axios.get(`/api/orders/${orderId}?expand=products`);
      setOrder(response.data);
    }
    fetchTrackingData();
  }, [orderId]);
  if (!order) {
    return null;
  }
  let trackingProduct = order.products.find(product => {
    return product.productId == productId;
  });
  console.log(order);
  const totalDeliveryTimeMs = trackingProduct.estimatedDeliveryTimeMs - order.orderTimeMs;
  const timePassedMs = dayjs().valueOf() - order.orderTimeMs;
  const progressPercentage =(timePassedMs / totalDeliveryTimeMs) * 100;
  let isPreparing = false;
  let isShipped = false;
  let isDelivered = false;
  if (progressPercentage < 33) {
    isPreparing = true;
  } else if (progressPercentage >= 33 && progressPercentage < 100) {
    isShipped = true;
  } else {
    isDelivered = true;
  }
  return (
    <>
      <title>Tracking</title>
      <link rel="icon" type="image/svg+xml" href={trackingFavicon} />
      <Header cart={cart} />
      <div className="tracking-page">
        <div className="order-tracking">
          <Link className="back-to-orders-link link-primary" to="/orders">
            View all orders
          </Link>
          <div className="delivery-date">
            Arriving On {dayjs(trackingProduct.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
          </div>

          <div className="product-info">
            {trackingProduct.product.name}
          </div>

          <div className="product-info">
            Quantity: {trackingProduct.quantity}
          </div>

          <img className="product-image" src={trackingProduct.product.image}/>

          <div className="progress-labels-container">
            <div className={`progress-label ${isPreparing ? 'current-status' : ''}`}>
              Preparing
            </div>
            <div className={`progress-label ${isShipped ? 'current-status' : ''}`}>
              Shipped
            </div>
            <div className={`progress-label ${isDelivered ? 'current-status' : ''}`}>
              Delivered
            </div>
          </div>

          <div className="progress-bar-container">
            <div className="progress-bar" style={{ width: `${progressPercentage}%` }}></div>
          </div>
        </div>
      </div>
    </>
  );
}