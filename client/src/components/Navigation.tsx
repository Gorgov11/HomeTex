import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { useLanguage } from '@/hooks/useLanguage';

export function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, toggleLanguage, t, isRTL } = useLanguage();
  const [location] = useLocation();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const navItems = [
    { path: '/', key: 'home' as const },
    { path: '/about', key: 'about' as const },
    { path: '/products', key: 'products' as const },
    { path: '/contact', key: 'contact' as const },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border" data-testid="navigation">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" data-testid="logo-link">
            <h1 className="text-2xl font-bold text-primary cursor-pointer">Home Tex</h1>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map(({ path, key }) => (
              <Link 
                key={path} 
                href={path}
                className={`text-foreground hover:text-primary transition-colors duration-200 ${
                  location === path ? 'text-primary font-medium' : ''
                }`}
                data-testid={`nav-link-${key}`}
              >
                {t(key)}
              </Link>
            ))}
          </div>
          
          {/* Language Toggle and Mobile Menu */}
          <div className={`flex items-center ${isRTL ? 'space-x-reverse space-x-4' : 'space-x-4'}`}>
            <button 
              onClick={toggleLanguage}
              className="flex items-center space-x-2 px-3 py-1 rounded-md bg-secondary text-secondary-foreground hover:bg-accent transition-colors duration-200"
              data-testid="language-toggle"
            >
              <i className="fas fa-globe"></i>
              <span>{language.toUpperCase()}</span>
            </button>
            
            {/* Mobile Menu Button */}
            <button 
              className="md:hidden" 
              onClick={toggleMobileMenu}
              data-testid="mobile-menu-toggle"
            >
              <i className="fas fa-bars text-xl"></i>
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden pb-4" data-testid="mobile-menu">
            <div className="flex flex-col space-y-2">
              {navItems.map(({ path, key }) => (
                <Link
                  key={path}
                  href={path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-left px-4 py-2 text-foreground hover:bg-secondary rounded-md ${
                    location === path ? 'bg-secondary text-primary' : ''
                  }`}
                  data-testid={`mobile-nav-link-${key}`}
                >
                  {t(key)}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
