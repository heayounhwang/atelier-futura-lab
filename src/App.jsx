import { Route, Routes } from 'react-router';
import Layout from './components/layout/Layout.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ExperimentDetailPage from './pages/ExperimentDetailPage.jsx';
import ExperimentEditPage from './pages/ExperimentEditPage.jsx';
import ExperimentListPage from './pages/ExperimentListPage.jsx';
import ExperimentNewPage from './pages/ExperimentNewPage.jsx';
import HomePage from './pages/HomePage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

// 주소와 페이지를 짝지은 표입니다. 모든 페이지는 Layout의 헤더와 푸터 사이에 들어갑니다.
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="experiments" element={<ExperimentListPage />} />
        <Route path="experiments/new" element={<ExperimentNewPage />} />
        <Route path="experiments/:id" element={<ExperimentDetailPage />} />
        <Route path="experiments/:id/edit" element={<ExperimentEditPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
