import { usePortlStore } from '@/store/usePortlStore';
import { HomePage } from '@/components/home/HomePage';
import { ScreenerPage } from '@/components/screener/ScreenerPage';
import { GridPage } from '@/components/grid/GridPage';
import { PreviewPage } from '@/components/preview/PreviewPage';
import './App.css';

function App() {
  const { currentPage } = usePortlStore();

  return (
    <>
      {currentPage === 'home' && <HomePage />}
      {currentPage === 'screener' && <ScreenerPage />}
      {currentPage === 'grid' && <GridPage />}
      {currentPage === 'preview' && <PreviewPage />}
    </>
  );
}

export default App;
