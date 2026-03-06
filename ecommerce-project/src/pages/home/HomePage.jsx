import axios from 'axios';
import './HomePage.css';
import { Header } from '../../components/Header.jsx';
import homeFavicon from '../../assets/images/home-favicon.png';
import { useEffect, useState } from 'react';
import { ProductsGrid } from './ProductsGrid.jsx';
export function HomePage({cart}) {
  const [products, setProducts] = useState([]);
  

  useEffect(()=>{
    axios.get('/api/products')
      .then((response)=>{
        setProducts(response.data);
      });
  }, []);
  return (
    <>
      <title>Ecommerce Project</title>
      <link rel="icon" type="image/svg+xml" href={homeFavicon} />
      <Header cart={cart} />

      <div className="home-page">
        <ProductsGrid products={products} />
      </div>
    </>
  );
}