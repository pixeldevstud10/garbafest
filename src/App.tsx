import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner';
import { LoadingScreen } from './components/animations/LoadingScreen';
import { HomePage } from './pages/HomePage';
import { AdminPage } from './pages/AdminPage';

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <BrowserRouter>
      {/* Global toast notifications with light festive theme */}
      <Toaster
        position="top-right"
        theme="light"
        toastOptions={{
          style: {
            background: '#FFFFFF',
            border: '1px solid #F0DEC8',
            color: '#1A0A00',
            fontFamily: 'Inter, sans-serif',
            boxShadow: '0 8px 30px rgba(180, 100, 20, 0.15)',
          },
        }}
      />

      {/* Festive loading screen */}
      {loading && <LoadingScreen onComplete={() => setLoading(false)} />}

      {/* Main app routing */}
      <div
        style={{
          opacity: loading ? 0 : 1,
          transition: 'opacity 0.5s ease',
        }}
      >
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
