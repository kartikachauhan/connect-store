import { Provider, useSelector } from 'react-redux';
import { store } from './app/store';
import FilterBar from './components/FilterBar';
import ContentGrid from './components/ContentGrid';
import { useEffect } from 'react';
import { encodeStateToSearch } from './features/filters/urlSync';
import type { RootState } from './app/store';
import './App.css'

function AppInner() {
  const filters = useSelector((s: RootState) => s.filters);

  useEffect(() => {
    const next = encodeStateToSearch(filters);
    const url = `${window.location.pathname}${next}`;
    window.history.replaceState({}, '', url);
  }, [filters]);

  return (
    <div className="page">
      <header className="header">
        <h1>CONNECT Store</h1>
      </header>

      <section className="section">
        <FilterBar />
      </section>

      <section className="section">
        <ContentGrid />
      </section>
    </div>
  );
}

function App() {
  return (
    <Provider store={store}>
      <AppInner />
    </Provider>
  )
}

export default App
