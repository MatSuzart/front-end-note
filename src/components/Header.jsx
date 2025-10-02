import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sword } from 'lucide-react';
import { Button } from '@/components/ui/button';
import logo from '@/assets/logo2.svg';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
    { name: 'Sobre Mim', path: '/sobre' },
    { name: 'Contato', path: '/contato' },
    { name: 'Links', path: '/links' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b-2 border-accent shadow-lg shadow-accent/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <img 
              src={logo} 
              alt="Logo" 
              className="h-14 w-auto transition-all duration-300 group-hover:scale-130"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-bold uppercase tracking-wider transition-colors duration-300 relative group ${
                  isActive(item.path) ? 'text-accent' : 'text-foreground hover:text-accent'
                }`}
              >
                {item.name}
                <span className={`absolute -bottom-1 left-0 h-0.5 bg-accent transition-all duration-300 ${
                  isActive(item.path) ? 'w-full' : 'w-0 group-hover:w-full'
                }`}></span>
              </Link>
            ))}
          </nav>

          {/* CTA Button (Desktop) */}
          <div className="hidden md:block">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold uppercase tracking-wider border-2 border-accent shadow-lg shadow-primary/50 transition-all duration-300">
              <Sword className="mr-2" size={18} />
              Criar Tópico
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-foreground hover:text-accent transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 space-y-4 animate-in slide-in-from-top duration-300 border-t-2 border-accent">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`block text-base font-bold uppercase tracking-wider transition-colors py-2 border-b border-border ${
                  isActive(item.path) ? 'text-accent' : 'text-foreground hover:text-accent'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold uppercase tracking-wider border-2 border-accent shadow-lg shadow-primary/50 mt-4">
              <Sword className="mr-2" size={18} />
              Criar Tópico
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
