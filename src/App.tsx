import { useRoutes } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navigation/Navbar';
import { routes } from './routes';
import './styles/global.css';

function App() {
  const element = useRoutes(routes);

  return (
    <CartProvider>
      <div className="App">
        <Navbar />
        {element}
      </div>
    </CartProvider>
  );
}

export default App;