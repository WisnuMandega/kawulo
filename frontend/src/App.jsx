import AppRouter from './router';
import { useUIStore } from './stores/uiStore';
import { Toaster } from 'react-hot-toast';
import { useEffect } from 'react';

export default function App() {
  const initTheme = useUIStore((s) => s.initTheme);

  useEffect(() => {
    initTheme();
  }, [initTheme]);

  return (
    <>
      <AppRouter />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#2d1f0e',
            color: '#f0e6d6',
            border: '1px solid rgba(111, 78, 55, 0.3)',
            borderRadius: '12px',
            fontSize: '14px',
          },
          success: {
            iconTheme: { primary: '#4CAF50', secondary: '#2d1f0e' },
          },
          error: {
            iconTheme: { primary: '#F44336', secondary: '#2d1f0e' },
          },
        }}
      />
    </>
  );
}
