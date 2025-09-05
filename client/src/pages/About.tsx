import { useLanguage } from '@/hooks/useLanguage';

export default function About() {
  const { t } = useLanguage();

  return (
    <div className="pt-24 pb-20" data-testid="about-page">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6" data-testid="about-title">
            {t('welcomeToHomeTex')}
          </h1>
        </div>
        
        <div className="prose prose-lg mx-auto">
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed" data-testid="about-description-1">
            {t('aboutDesc1')}
          </p>
          
          <p className="text-xl text-muted-foreground mb-12 leading-relaxed" data-testid="about-description-2">
            {t('aboutDesc2')}
          </p>
          
          <div className="grid md:grid-cols-2 gap-12 mt-16">
            <div className="bg-card p-8 rounded-xl shadow-lg" data-testid="mission-section">
              <h3 className="text-2xl font-semibold text-foreground mb-4">{t('ourMission')}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {t('missionDesc')}
              </p>
            </div>
            
            <div className="bg-card p-8 rounded-xl shadow-lg" data-testid="vision-section">
              <h3 className="text-2xl font-semibold text-foreground mb-4">{t('ourVision')}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {t('visionDesc')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
