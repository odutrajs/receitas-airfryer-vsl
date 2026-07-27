import { BrowserRouter, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ThanksPage from './pages/ThanksPage';
import AccessPage from './pages/AccessPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/thanks" element={<ThanksPage />} />
        <Route path="/access" element={<AccessPage />} />
      </Routes>
    </BrowserRouter>
  );
}
