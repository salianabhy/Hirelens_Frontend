import { useState } from 'react';
import Navbar    from './components/Navbar';
import AuthModal from './components/AuthModal';
import Landing   from './pages/Landing';
import Upload    from './pages/Upload';
import Results   from './pages/Results';
import Pricing   from './pages/Pricing';
import Dashboard from './pages/Dashboard';

const App = () => {
  const [page,     setPage]     = useState('landing');
  const [user,     setUser]     = useState(null);
  const [showAuth, setShowAuth] = useState(false);

  const go = p => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const login = u => {
    setUser(u);
    setShowAuth(false);
  };

  const openAuth = () => setShowAuth(true);

  const screens = {
    landing:   <Landing   go={go} onAuth={openAuth} />,
    upload:    <Upload    go={go} />,
    results:   <Results   go={go} user={user} onAuth={openAuth} />,
    pricing:   <Pricing   go={go} onAuth={openAuth} />,
    dashboard: <Dashboard go={go} user={user} onAuth={openAuth} />,
  };

  return (
    <>
      <Navbar page={page} go={go} user={user} onAuth={openAuth} />
      {screens[page] || screens.landing}
      {showAuth && (
        <AuthModal
          onClose={() => setShowAuth(false)}
          onLogin={login}
        />
      )}
    </>
  );
};

export default App;
