import IntegratedMainPage from '@/pages/IntergratedMainPage/IntegratedMainPage.jsx';
import IntegratedRegisterPage from '@/pages/IntegratedRegisterPage/IntegratedRegisterPage.jsx';
import IntegratedLoginPage from '@/pages/IntegratedLoginPage/IntegratedLoginPage.jsx';
import { Routes, Route } from 'react-router-dom'; // ⭐ Route 추가

function App() {
  return (
    <Routes>
      <Route path="/" element={<IntegratedLoginPage />} />
      <Route path="/register" element={<IntegratedRegisterPage />} />
      <Route path="/main" element={<IntegratedMainPage />} />
    </Routes>
  );
}

export default App;
