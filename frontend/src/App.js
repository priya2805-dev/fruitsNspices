import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import LoginPage from './components/LoginPage';
import ProductPage from './components/ProductPage';
import SignupPage from './components/SignupPage';
import CheckoutPage from './components/ChekoutPage';
import Cart from './components/Cart';

function App() {
  return (
   <BrowserRouter>
    <Routes>
      <Route path='/' element={<LoginPage/>}/>
      <Route path='/products' element={<ProductPage/>}/>
      <Route path='/cart' element={<Cart/>}/>
      <Route path='/signup' element={<SignupPage/>}/>
      <Route path='/chekout' element={<CheckoutPage/>}/>
      </Routes>
   </ BrowserRouter >
   
  );
}

export default App;
