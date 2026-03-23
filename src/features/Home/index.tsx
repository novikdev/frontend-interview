import type React from 'react';
import { Suspense, lazy } from 'react';
import Loader from '../../components/Loader/Loader';
import { delayPromise } from '../../utils/delay';

const HomePage = lazy(delayPromise(() => import('./pages/HomePage/HomePage')));

const Home: React.FC = () => {
  return (
    <Suspense fallback={<Loader />}>
      <HomePage />
    </Suspense>
  );
};

export default Home;
