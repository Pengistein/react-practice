import './NotFound.css';
import {Header} from '../components/Header';

export function NotFound({cart}){
  return (
    <>
    <title>404 Page not found</title>
    <Header cart={cart} />
    <div className="error-container">
      <h1 className="error-message">404 Error: Page Not Found</h1>
    </div>
    </>
  );
}