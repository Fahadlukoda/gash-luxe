// src/routes/index.tsx
import type { RouteObject } from 'react-router-dom';
import Home from '../pages/Home';
import NewArrivals from '../pages/NewArrivals';
import Collection from '../pages/Collection';
import Designers from '../pages/Designers';
import Lookbook from '../pages/Lookbook';
import Sale from '../pages/Sale';
import Search from '../pages/Search';
import Cart from '../pages/Cart';
import Account from '../pages/Account';
import Checkout from '../pages/Checkout';
import CheckoutSuccess from '../pages/CheckoutSuccess';

// Import other pages as you create them
// import ProductDetail from '../pages/ProductDetail';
// import NotFound from '../pages/NotFound';

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/new-arrivals',
    element: <NewArrivals />,
  },
  {
    path: '/collections',
    element: <Collection />, 
  },
  {
    path: '/collections/:category',
    element: <Collection />,
  },
  {
    path: '/designers',
    element: <Designers />, 
  },
  {
    path: '/designers/:id',
    element: <Designers />, 
  },
  {
    path: '/lookbook',
    element: <Lookbook />,
  },
  {
    path: '/sale',
    element: <Sale />, 
  },
  {
    path: '/search',
    element: <Search />,
  },
  {
    path: '/account',
    element: <Account />,
  },
  {
    path: '/cart',
    element: <Cart />,
  },
  {
    path: '/checkout',
    element: <Checkout />,
  },
  {
    path: '/checkout/success',
    element: <CheckoutSuccess />,
  },
  {
    path: '/product/:id',
    element: <Home />, // Replace with ProductDetail later
  },
  // 404 Page - Catch all unmatched routes
  {
    path: '*',
    element: <Home />, // Replace with NotFound component later
  },
];

// Optional: Export a helper to get navigation items from routes
export const getNavItemsFromRoutes = () => {
  return [
    { id: 'home', name: 'Home', path: '/', icon: 'bi-house-door' },
    { id: 'new', name: 'New Arrivals', path: '/new-arrivals', icon: 'bi-stars', badge: 'Hot' },
    { 
      id: 'collections', 
      name: 'Collections', 
      path: '/collections', 
      icon: 'bi-grid',
      dropdown: [
        { name: 'Evening Gowns', path: '/collections/evening-gowns', icon: 'bi-gem' },
        { name: 'Cocktail Dresses', path: '/collections/cocktail', icon: 'bi-cup-straw' },
        { name: 'Day Wear', path: '/collections/day-wear', icon: 'bi-sun' },
        { name: 'Accessories', path: '/collections/accessories', icon: 'bi-handbag' },
      ]
    },
    { 
      id: 'designers', 
      name: 'Designers', 
      path: '/designers', 
      icon: 'bi-pencil',
      dropdown: [
        { name: 'All Designers', path: '/designers', icon: 'bi-people' },
        { name: 'Featured', path: '/designers?filter=featured', icon: 'bi-star' },
        { name: 'Top Rated', path: '/designers?filter=top-rated', icon: 'bi-trophy' },
        { name: 'Most Pieces', path: '/designers?filter=most-pieces', icon: 'bi-collection' },
      ]
    },
    { id: 'lookbook', name: 'Lookbook', path: '/lookbook', icon: 'bi-camera' },
    { id: 'sale', name: 'Sale', path: '/sale', icon: 'bi-tag', badge: '-30%' },
  ];
};