import { useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AppRouter } from './app/router';
import { ToastContainer } from './components/ui/ToastContainer';
import { useSafemaStore } from './stores/useSafemaStore';

export function App() {
  const initialize = useSafemaStore((s) => s.initialize);

  useEffect(() => {
    void initialize();
  }, [initialize]);

  return (
    <BrowserRouter>
      <AppRouter />
      <ToastContainer />
    </BrowserRouter>
  );
}

export default App;
