import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ContentProvider } from './context/ContentContext';
import PublicSite from './pages/public/PublicSite';

export default function App() {
  const blockClipboard = (event) => event.preventDefault();
  return (
    <div onCopy={blockClipboard} onCut={blockClipboard}>
      <MotionConfig reducedMotion="user">
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <Routes>
            <Route
              path="/*"
              element={<ContentProvider><PublicSite /></ContentProvider>}
            />
          </Routes>
        </BrowserRouter>
      </MotionConfig>
    </div>
  );
}
