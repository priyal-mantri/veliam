import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { IntroSequence } from './components/media/IntroSequence';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useIntroState } from './hooks/useIntroState';
import { HomePage } from './pages/HomePage';
import { ProgrammesIndexPage } from './pages/ProgrammesIndexPage';
import { ProgrammePage } from './pages/ProgrammePage';
import { CoursePage } from './pages/CoursePage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

export function App() {
  const prefersReduced = useReducedMotion();
  const { showIntro, completeIntro, replayIntro } = useIntroState(prefersReduced);

  return (
    <BrowserRouter>
      {showIntro && <IntroSequence onComplete={completeIntro} />}

      <Layout hideChrome={showIntro} onReplayIntro={replayIntro}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/programmes" element={<ProgrammesIndexPage />} />
          <Route path="/programmes/:programmeSlug" element={<ProgrammePage />} />
          <Route path="/programmes/:programmeSlug/:courseSlug" element={<CoursePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
