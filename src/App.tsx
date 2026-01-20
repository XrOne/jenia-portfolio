import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Home } from './pages/Home';
import { ExperienceDetail } from './pages/ExperienceDetail';
import { TermsOfService } from './pages/TermsOfService';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { LegalConsent } from './components/LegalConsent';
import { LanguageProvider } from './contexts/LanguageContext';

// Admin Imports
import { AdminLayout } from './layouts/AdminLayout';
import { AdminLogin } from './pages/admin/Login';
import { AdminDashboard } from './pages/admin/Dashboard';
import { MediaLibrary } from './pages/admin/MediaLibrary';
import { ExperienceWizard } from './pages/admin/ExperienceWizard';
import { ExperiencesList } from './pages/admin/ExperiencesList';
import { AdminSettings } from './pages/admin/Settings';

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <LegalConsent />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/experience/:slug" element={<ExperienceDetail />} />
          <Route path="/terms" element={<TermsOfService />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />

          {/* Admin Routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="media" element={<MediaLibrary />} />
            <Route path="experiences" element={<ExperiencesList />} />
            <Route path="experiences/new" element={<ExperienceWizard />} />
            <Route path="experiences/:id" element={<ExperienceWizard />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
