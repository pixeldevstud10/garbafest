import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner';
import { useState } from 'react';
import { LoadingScreen } from './components/animations/LoadingScreen';
import { HomePage } from './pages/HomePage';
import { AdminPage } from './pages/AdminPage';
import { RetrieveTicketPage } from './pages/RetrieveTicketPage';

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <BrowserRouter>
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

      {loading && <LoadingScreen onComplete={() => setLoading(false)} />}

      <div style={{ opacity: loading ? 0 : 1, transition: 'opacity 0.5s ease' }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/retrieve" element={<RetrieveTicketPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
