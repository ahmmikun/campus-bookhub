import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import SearchBooks from './pages/SearchBooks';
import BookDetails from './pages/BookDetails';
import Marketplace from './pages/Marketplace';
import SellBook from './pages/SellBook';
import Exchange from './pages/Exchange';
import Dashboard from './pages/Dashboard';
import BusinessInfo from './pages/BusinessInfo';
import About from './pages/About';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-slate-50 font-sans selection:bg-blue-100 selection:text-blue-900">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/search" element={<SearchBooks />} />
            <Route path="/book/:workId" element={<BookDetails />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route path="/exchange" element={<Exchange />} />
            <Route path="/sell" element={<SellBook />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/business" element={<BusinessInfo />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
