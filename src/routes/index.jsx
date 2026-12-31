import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import Produtos from '../pages/Produtos';

// O painel fica em um arquivo separado, baixado só em /admin
const Admin = lazy(() => import('../pages/Admin'));

const AppRoutes = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/produtos" element={<Produtos />} />
      <Route path="/admin" element={<Suspense fallback={null}><Admin /></Suspense>} />
      <Route path="*" element={<Home />} />
    </Routes>
  </BrowserRouter>
);

export default AppRoutes;
