import axios from 'axios';
import { useState, useEffect } from 'react';
import { Header } from '../../components/Header.jsx';
import { OrdersGrid } from './OrdersGrid';
import ordersFavicon from '../../assets/images/orders-favicon.png';
import './OrdersPage.css';
export function OrdersPage({ cart, loadCart }) {
  const [orders, setOrders] = useState([]);

  useEffect(() => {

    const fetchOrders = async () => {
      const response = await axios.get('/api/orders?expand=products');
      setOrders(response.data);
    }
    fetchOrders();
  }, []);

  return (
    <>
      <title>Orders</title>
      <link rel="icon" type="image/svg+xml" href={ordersFavicon} />
      <Header cart={cart} />

      <div className="orders-page">
        <div className="page-title">Your Orders</div>

        <OrdersGrid orders={orders} loadCart={loadCart} />  
      </div>
    </>
  );
}