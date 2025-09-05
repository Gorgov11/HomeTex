import { useEffect } from 'react';
import { Link } from 'wouter';
import { useLanguage } from '@/hooks/useLanguage';

export default function Home() {
  const { t } = useLanguage();

  useEffect(() => {
    // Trigger fade-in animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    });

    document.querySelectorAll('.fade-in').forEach(el => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center" data-testid="hero-section">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat" 
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')"
          }}
        />
        <div className="absolute inset-0 hero-gradient" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight" data-testid="hero-title">
              {t('heroTitle')}
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed" data-testid="hero-subtitle">
              {t('heroSubtitle')}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/products">
                <button 
                  className="bg-accent text-accent-foreground px-8 py-4 rounded-lg text-lg font-semibold hover:bg-accent/90 transition-all duration-300 transform hover:scale-105 shadow-lg"
                  data-testid="button-explore-collection"
                >
                  {t('exploreCollection')}
                </button>
              </Link>
              <Link href="/contact">
                <button 
                  className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-primary transition-all duration-300 transform hover:scale-105"
                  data-testid="button-book-consultation"
                >
                  {t('bookConsultation')}
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      {/* Value Propositions */}
      <section className="py-20 bg-card" data-testid="value-propositions">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center fade-in" data-testid="value-prop-designs">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="fas fa-palette text-2xl text-accent-foreground"></i>
              </div>
              <h3 className="text-2xl font-semibold text-foreground mb-4">{t('trendDesigns')}</h3>
              <p className="text-muted-foreground leading-relaxed">{t('trendDesignsDesc')}</p>
            </div>
            
            <div className="text-center fade-in" data-testid="value-prop-quality">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="fas fa-award text-2xl text-accent-foreground"></i>
              </div>
              <h3 className="text-2xl font-semibold text-foreground mb-4">{t('unmatchedQuality')}</h3>
              <p className="text-muted-foreground leading-relaxed">{t('unmatchedQualityDesc')}</p>
            </div>
            
            <div className="text-center fade-in" data-testid="value-prop-service">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="fas fa-user-check text-2xl text-accent-foreground"></i>
              </div>
              <h3 className="text-2xl font-semibold text-foreground mb-4">{t('expertService')}</h3>
              <p className="text-muted-foreground leading-relaxed">{t('expertServiceDesc')}</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Featured Products Gallery */}
      <section className="py-20 bg-muted" data-testid="featured-products">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">{t('featuredCollection')}</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">{t('featuredDesc')}</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="fade-in bg-card rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105" data-testid="product-luxury-curtains">
              <img 
                src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
                alt={t('luxuryCurtains')} 
                className="w-full h-64 object-cover" 
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-2">{t('luxuryCurtains')}</h3>
                <p className="text-muted-foreground">{t('luxuryCurtainsDesc')}</p>
              </div>
            </div>
            
            <div className="fade-in bg-card rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105" data-testid="product-modern-blinds">
              <img 
                src="https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
                alt={t('modernBlinds')} 
                className="w-full h-64 object-cover" 
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-2">{t('modernBlinds')}</h3>
                <p className="text-muted-foreground">{t('modernBlindsDesc')}</p>
              </div>
            </div>
            
            <div className="fade-in bg-card rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105" data-testid="product-custom-drapes">
              <img 
                src="https://images.unsplash.com/photo-1551806235-a05dd14a54c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
                alt={t('customDrapes')} 
                className="w-full h-64 object-cover" 
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-2">{t('customDrapes')}</h3>
                <p className="text-muted-foreground">{t('customDrapesDesc')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground" data-testid="cta-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">{t('readyToTransform')}</h2>
          <p className="text-xl mb-8 opacity-90">{t('readyToTransformDesc')}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <button 
                className="bg-accent text-accent-foreground px-8 py-4 rounded-lg text-lg font-semibold hover:bg-accent/90 transition-all duration-300 transform hover:scale-105"
                data-testid="button-get-quote"
              >
                {t('getQuote')}
              </button>
            </Link>
            <a 
              href="tel:+201501199760" 
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-primary transition-all duration-300 transform hover:scale-105 inline-block"
              data-testid="button-call-now"
            >
              {t('callNow')}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
