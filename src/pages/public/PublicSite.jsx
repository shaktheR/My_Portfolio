import { AnimatePresence } from 'framer-motion';
import { Route, Routes, useLocation } from 'react-router-dom';
import { useContent } from '../../context/ContentContext';
import useDocumentMeta from '../../hooks/useDocumentMeta';
import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';
import Home from './Home';
import ProjectPage from './ProjectPage';
import NotFound from './NotFound';

function Shell() {
  const location = useLocation();
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="flex-1">
        <AnimatePresence mode="wait" initial={false} onExitComplete={() => window.scrollTo(0, 0)}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/projects/:slug" element={<ProjectPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AnimatePresence>
      </main>
      <SiteFooter />
    </div>
  );
}

export default function PublicSite() {
  const { content, loading, error, reload } = useContent();

  useDocumentMeta({
    title: content?.settings.site_title || content?.profile.full_name,
    description: content?.settings.meta_description,
    favicon: content?.settings.favicon_url,
  });

  if (loading && !content) {
    return (
      <div className="flex min-h-screen items-center justify-center" role="status">
        <span className="h-3 w-3 animate-pulse bg-moss" />
        <span className="sr-only">Loading</span>
      </div>
    );
  }

  if (error && !content) {
    return (
      <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-6">
        <h1 className="font-display text-4xl">The site could not load its content</h1>
        <p className="mt-4 leading-7 text-ink/80">{error.message || 'Could not load local portfolio content.'}</p>
        <button onClick={reload} className="mt-6 self-start border border-ink px-5 py-2.5 font-medium hover:bg-ink hover:text-paper">
          Try again
        </button>
      </main>
    );
  }

  return <Shell />;
}
