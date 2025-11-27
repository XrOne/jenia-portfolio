import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { Admin } from './pages/Admin';
import { ExperienceDetail } from './pages/ExperienceDetail';
import { LegalConsent } from './components/LegalConsent';

function App() {
  return (
    <BrowserRouter>
      <LegalConsent />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/experience/:slug" element={<ExperienceDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
