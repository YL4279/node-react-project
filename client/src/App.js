import './cssPages/App.css';
import { Routes, Route } from 'react-router-dom';
import Layout from "./components/Layout"
import Register from './features/auth/Register';
import Login from './features/auth/Login';
import Products from './features/products/Products';
import "primereact/resources/themes/saga-orange/theme.css"
import ProductId from './features/products/ProductId';
import ProdAdmin from './features/products/ProdAdmin'
import Basket from './features/basket/Basket';
import Payment from './features/payment/Payment';
import About from './components/About';
import PromoBanner from './components/PromoBanner';
import Home from './components/Home';

function App() {

  return (
    <div className="App">
      <PromoBanner
        messages={[
          "🌟 !מבצע! את קונה שתי מצעים השלישי חינם",
          "! משלוח חינם בקנייה מעל ₪200",
          " !מתנה בכל רכישה מעל ₪500 – שווה",
          "!מצעים חדשים באתר – כנסי להציץ"
        ]}
        delay={4000} 
      />
      <Routes>
        <Route path='/' element={<Layout />}>
          <Route path="/" element={<Home></Home>} />
          <Route path='/products' element={<Products />}></Route>
          <Route path='/about' element={<About />}></Route>
          <Route path='/register' element={<Register />}></Route>
          <Route path='/login' element={<Login />}></Route>

          <Route path='/products/:id' element={<ProductId />}></Route>
          <Route path='/prodAdmin' element={<ProdAdmin />}></Route>
          <Route path='/basket' element={<Basket />}></Route>
          <Route path='/payment' element={<Payment />}></Route>
        </Route>
      </Routes>

    </div>
  );
}

export default App;

