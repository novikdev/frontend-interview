import type React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './features/Home';
import OrderForm from './features/OrderForm';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/order" element={<OrderForm />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
