import { Link } from 'wouter';
import { useLanguage } from '@/hooks/useLanguage';

export function Footer() {
  const { t, isRTL } = useLanguage();

  const navItems = [
    { path: '/', key: 'home' as const },
    { path: '/about', key: 'about' as const },
    { path: '/products', key: 'products' as const },
    { path: '/contact', key: 'contact' as const },
  ];

  return (
    <footer className="bg-primary text-primary-foreground py-12" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">Home Tex</h3>
            <p className="opacity-90 mb-4">
              {t('footerDesc')}
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">{t('quickLinks')}</h4>
            <div className="space-y-2">
              {navItems.map(({ path, key }) => (
                <Link
                  key={path}
                  href={path}
                  className="block opacity-90 hover:opacity-100 transition-opacity duration-200"
                  data-testid={`footer-link-${key}`}
                >
                  {t(key)}
                </Link>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">{t('followUs')}</h4>
            <div className={`flex ${isRTL ? 'space-x-reverse space-x-4' : 'space-x-4'}`}>
              <a 
                href="#" 
                className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors duration-200"
                data-testid="social-facebook"
              >
                <i className="fab fa-facebook-f"></i>
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors duration-200"
                data-testid="social-instagram"
              >
                <i className="fab fa-instagram"></i>
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors duration-200"
                data-testid="social-whatsapp"
              >
                <i className="fab fa-whatsapp"></i>
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/20 mt-8 pt-8 text-center">
          <p className="opacity-90">{t('copyright')}</p>
        </div>
      </div>
    </footer>
  );
}
