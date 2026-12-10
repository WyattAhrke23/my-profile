import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import GalleryPage from './pages/GalleryPage.jsx';
import GuestbookPage from './pages/GuestbookPage.jsx';
import Resources from './pages/Resources.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/guestbook" element={<GuestbookPage />} />
        <Route path="/resources" element={<Resources />} />
      </Route>
    </Routes>
  );
}