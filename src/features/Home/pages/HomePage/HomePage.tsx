import type React from 'react';
import { Link } from 'react-router-dom';

const HomePage: React.FC = () => {
  return (
    <div>
      <Link to="/order">Create order</Link>
    </div>
  );
};

export default HomePage;
