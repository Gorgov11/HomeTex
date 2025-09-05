import { useLanguage } from '@/hooks/useLanguage';

export default function Products() {
  const { t } = useLanguage();

  return (
    <div className="pt-24 pb-20" data-testid="products-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6" data-testid="products-title">
            {t('productsServices')}
          </h1>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Custom Curtains */}
          <div className="bg-card rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300" data-testid="product-custom-curtains">
            <img 
              src="https://images.unsplash.com/photo-1567225557594-88d73e55f2cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300" 
              alt={t('customCurtainsDrapes')} 
              className="w-full h-48 object-cover" 
            />
            <div className="p-6">
              <h3 className="text-2xl font-semibold text-foreground mb-4">{t('customCurtainsDrapes')}</h3>
              <p className="text-muted-foreground mb-4">
                {t('customCurtainsDesc')}
              </p>
            </div>
          </div>
          
          {/* Blinds & Shades */}
          <div className="bg-card rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300" data-testid="product-blinds-shades">
            <img 
              src="https://images.unsplash.com/photo-1560185007-5f0bb1866cab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300" 
              alt={t('blindsShades')} 
              className="w-full h-48 object-cover" 
            />
            <div className="p-6">
              <h3 className="text-2xl font-semibold text-foreground mb-4">{t('blindsShades')}</h3>
              <p className="text-muted-foreground mb-4">
                {t('blindsShadesDesc')}
              </p>
            </div>
          </div>
          
          {/* Professional Consultation */}
          <div className="bg-card rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300" data-testid="service-consultation">
            <img 
              src="https://pixabay.com/get/g7a4d2e675c290a8bbfe61d2443580c3972ea4246624126f0435a2461acf673caf85602e1c91efa01b6a568ba6f8a9856b6f761f70d55bac2307694315f06de03_1280.jpg" 
              alt={t('professionalConsultation')} 
              className="w-full h-48 object-cover" 
            />
            <div className="p-6">
              <h3 className="text-2xl font-semibold text-foreground mb-4">{t('professionalConsultation')}</h3>
              <p className="text-muted-foreground mb-4">
                {t('professionalConsultationDesc')}
              </p>
            </div>
          </div>
          
          {/* Installation Service */}
          <div className="bg-card rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300" data-testid="service-installation">
            <img 
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300" 
              alt={t('installationService')} 
              className="w-full h-48 object-cover" 
            />
            <div className="p-6">
              <h3 className="text-2xl font-semibold text-foreground mb-4">{t('installationService')}</h3>
              <p className="text-muted-foreground mb-4">
                {t('installationServiceDesc')}
              </p>
            </div>
          </div>
          
          {/* North Coast Delivery */}
          <div className="bg-card rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300" data-testid="service-north-coast">
            <img 
              src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300" 
              alt={t('northCoastDelivery')} 
              className="w-full h-48 object-cover" 
            />
            <div className="p-6">
              <h3 className="text-2xl font-semibold text-foreground mb-4">{t('northCoastDelivery')}</h3>
              <p className="text-muted-foreground mb-4">
                {t('northCoastDeliveryDesc')}
              </p>
            </div>
          </div>
          
          {/* Special Offer Badge */}
          <div className="bg-accent rounded-xl p-6 text-center flex flex-col justify-center items-center" data-testid="special-offer">
            <i className="fas fa-gift text-4xl text-accent-foreground mb-4"></i>
            <h3 className="text-2xl font-bold text-accent-foreground mb-4">{t('freeDeliveryInstallation')}</h3>
            <p className="text-accent-foreground">{t('freeDeliveryDesc')}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
