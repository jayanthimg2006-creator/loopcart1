import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Search from './pages/Search';
import Cart from './pages/Cart';
import Dashboard from './pages/Dashboard';
import PostProduct from './pages/PostProduct';

function App() {
  return (
    <div className="app-container">
      <Header />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/search" element={<Search />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/post" element={<PostProduct />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
