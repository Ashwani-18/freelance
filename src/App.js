import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Layout from './components/Layout';
import Home from './pages/Home';
import CustomerCare from './pages/CustomerCare';
import GetID from './pages/GetID';
import IPL from './pages/IPL';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/customer-care" element={<CustomerCare />} />
          <Route path="/get-id" element={<GetID />} />
          <Route path="/ipl" element={<IPL />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
