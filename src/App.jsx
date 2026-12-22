import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { EmployeesPage } from './pages/EmployeesPage';
import { CorrespondencePage } from './pages/CorrespondencePage';
import { ApplyPage } from './pages/ApplyPage';
import { ArchivesPage } from './pages/ArchivesPage';

export function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/employees" element={<EmployeesPage />} />
            <Route path="/correspondence" element={<CorrespondencePage />} />
            <Route path="/apply" element={<ApplyPage />} />
            <Route path="/archives" element={<ArchivesPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
