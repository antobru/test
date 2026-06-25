import { NavLink, Route, Routes } from 'react-router-dom';
import About from './components/About';
import Contact from './components/Contact';
import Home from './components/Home';
import Login from './components/Login';

const getNavLinkClassName = ({ isActive }: { isActive: boolean }) =>
  [
    'rounded-lg px-3 py-2 text-sm font-semibold transition-colors duration-200 sm:text-base',
    isActive ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-200 hover:bg-white hover:text-slate-800',
  ].join(' ');

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <header className="bg-slate-800 px-4 py-4 shadow-md sm:px-8">
        <nav className="mx-auto flex max-w-5xl flex-wrap justify-center gap-2 sm:gap-4" aria-label="Navigazione principale">
          <NavLink to="/" className={getNavLinkClassName} end>
            Home
          </NavLink>
          <NavLink to="/about" className={getNavLinkClassName}>
            About
          </NavLink>
          <NavLink to="/contact" className={getNavLinkClassName}>
            Contact
          </NavLink>
          <NavLink to="/login" className={getNavLinkClassName}>
            Login
          </NavLink>
        </nav>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
