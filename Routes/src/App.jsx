import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Sobre from './pages/Sobre/Sobre';
import Contato from './pages/Contato/Contato';
import NotFound from './pages/NotFound/NotFound';
import Servicos from './pages/Servicos/Servicos';
import Extra from './pages/Extra/Extra';
import Home from './pages/Home/Home';
import Footer from './components/Footer/Footer';


function App() {
  return (
  <BrowserRouter>
  <Navbar />
  <main style ={{minHeight: '80vh', padding : '20px'}}>
    <Routes>
<Route path="/" element={<Home />} />
<Route path="/sobre" element={<Sobre />} />
<Route path="/contato" element={<Contato />} />
<Route path="*" element={<NotFound />} />
<Route path="/servicos" element={<Servicos />} />
<Route path="/extra" element={<Extra />} />

    </Routes>
  </main>
  <Footer />
  </BrowserRouter>
  );
}

export default App;