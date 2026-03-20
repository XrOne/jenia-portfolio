import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Home } from './pages/Home';
import { ExperienceDetail } from './pages/ExperienceDetail';
import { TermsOfService } from './pages/TermsOfService';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { LegalConsent } from './components/LegalConsent';

// Admin Imports
import { AdminLayout } from './layouts/AdminLayout';
import { AdminLogin } from './pages/admin/Login';
import { AdminDashboard } from './pages/admin/Dashboard';
import { MediaLibrary } from './pages/admin/MediaLibrary';
import { ExperienceWizard } from './pages/admin/ExperienceWizard';
import { ExperiencesList } from './pages/admin/ExperiencesList';
import { AdminSettings } from './pages/admin/Settings';

// Blog Imports
import { BlogIndex } from './pages/blog/BlogIndex';
import { BlogArticle } from './pages/blog/BlogArticle';
import { CategoryPage } from './pages/blog/CategoryPage';
import { AuthorPage } from './pages/blog/AuthorPage';

// Static Pages
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { EditorialPolicy } from './pages/EditorialPolicy';

// SEO Landing Pages
import { AiStoryboardGenerator } from './pages/seo/AiStoryboardGenerator';
import { ImageToVideoAi } from './pages/seo/ImageToVideoAi';
import { CinematicShotGenerator } from './pages/seo/CinematicShotGenerator';

// Analytics
import { GoogleAnalytics } from './components/blog/GoogleAnalytics';

function App() {
  return (
    <BrowserRouter>
      <GoogleAnalytics />
      <LegalConsent />
      <Routes>
        {/* Existing routes — unchanged */}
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

        {/* Blog Routes */}
        <Route path="/blog" element={<BlogIndex />} />
        <Route path="/blog/:slug" element={<BlogArticle />} />

        {/* /articles aliases — same components, canonical URLs stay /blog */}
        <Route path="/articles" element={<BlogIndex />} />
        <Route path="/articles/:slug" element={<BlogArticle />} />

        {/* Category Routes */}
        <Route path="/ia-cinema" element={<CategoryPage />} />
        <Route path="/workflows" element={<CategoryPage />} />
        <Route path="/case-studies" element={<CategoryPage />} />
        <Route path="/tools" element={<CategoryPage />} />
        <Route path="/opinions" element={<CategoryPage />} />

        {/* Author Route */}
        <Route path="/author/:slug" element={<AuthorPage />} />

        {/* Static Pages */}
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/editorial-policy" element={<EditorialPolicy />} />

        {/* SEO Landing Pages */}
        <Route path="/seo/ai-storyboard-generator" element={<AiStoryboardGenerator />} />
        <Route path="/seo/image-to-video-ai" element={<ImageToVideoAi />} />
        <Route path="/seo/cinematic-shot-generator" element={<CinematicShotGenerator />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
