import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import SearchPage from './pages/SearchPage';
import StudioDetailPage from './pages/StudioDetailPage';
import VenuePage from './pages/VenuePage';
import CommunityPage from './pages/CommunityPage';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/studio/:id" element={<StudioDetailPage />} />
          <Route path="/venues" element={<VenuePage />} />
          <Route path="/community" element={<CommunityPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
