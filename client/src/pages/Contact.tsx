import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';
import { useLanguage } from '@/hooks/useLanguage';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';

const contactSchema = z.object({
  name: z.string().min(1, 'nameRequired'),
  phone: z.string().min(1, 'phoneRequired'),
  email: z.string().email().optional().or(z.literal('')),
  service: z.string().optional(),
  message: z.string().optional(),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function Contact() {
  const { t, isRTL } = useLanguage();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      service: '',
      message: '',
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      return await apiRequest('POST', '/api/contact', data);
    },
    onSuccess: () => {
      toast({
        title: t('messageSuccess'),
        description: '',
      });
      form.reset();
    },
    onError: (error) => {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  const onSubmit = (data: ContactFormData) => {
    contactMutation.mutate(data);
  };

  return (
    <div className="pt-24 pb-20" data-testid="contact-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6" data-testid="contact-title">
            {t('getInTouch')}
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {t('getInTouchDesc')}
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="bg-card p-8 rounded-xl shadow-lg" data-testid="contact-info">
              <h3 className="text-2xl font-semibold text-foreground mb-6">{t('contactInformation')}</h3>
              
              <div className="space-y-6">
                <div className={`flex items-start ${isRTL ? 'space-x-reverse space-x-4' : 'space-x-4'}`}>
                  <i className="fas fa-map-marker-alt text-primary text-xl mt-1"></i>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">{t('address')}</h4>
                    <p className="text-muted-foreground">{t('addressText')}</p>
                  </div>
                </div>
                
                <div className={`flex items-start ${isRTL ? 'space-x-reverse space-x-4' : 'space-x-4'}`}>
                  <i className="fas fa-phone text-primary text-xl mt-1"></i>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">{t('phone')}</h4>
                    <a 
                      href="tel:+201501199760" 
                      className="text-primary hover:text-primary/80 transition-colors duration-200"
                      data-testid="phone-link"
                    >
                      01501199760
                    </a>
                  </div>
                </div>
                
                <div className={`flex items-start ${isRTL ? 'space-x-reverse space-x-4' : 'space-x-4'}`}>
                  <i className="fas fa-clock text-primary text-xl mt-1"></i>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">{t('businessHours')}</h4>
                    <p className="text-muted-foreground">{t('businessHoursText')}</p>
                    <p className="text-muted-foreground">{t('fridayClosed')}</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8">
                <a 
                  href="https://maps.app.goo.gl/UJJZkxNcLwBKEweu" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={`inline-flex items-center bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors duration-200 ${isRTL ? 'space-x-reverse space-x-2' : 'space-x-2'}`}
                  data-testid="google-maps-link"
                >
                  <i className="fas fa-map-marked-alt"></i>
                  <span>{t('viewOnGoogleMaps')}</span>
                </a>
              </div>
            </div>
          </div>
          
          {/* Contact Form */}
          <div className="bg-card p-8 rounded-xl shadow-lg" data-testid="contact-form">
            <h3 className="text-2xl font-semibold text-foreground mb-6">{t('sendMessage')}</h3>
            
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <Label htmlFor="name">{t('fullName')} *</Label>
                <Input
                  id="name"
                  {...form.register('name')}
                  className="mt-2"
                  data-testid="input-name"
                />
                {form.formState.errors.name && (
                  <p className="text-destructive text-sm mt-1">{t(form.formState.errors.name.message as any)}</p>
                )}
              </div>
              
              <div>
                <Label htmlFor="phone">{t('phoneNumber')} *</Label>
                <Input
                  id="phone"
                  type="tel"
                  {...form.register('phone')}
                  className="mt-2"
                  data-testid="input-phone"
                />
                {form.formState.errors.phone && (
                  <p className="text-destructive text-sm mt-1">{t(form.formState.errors.phone.message as any)}</p>
                )}
              </div>
              
              <div>
                <Label htmlFor="email">{t('email')}</Label>
                <Input
                  id="email"
                  type="email"
                  {...form.register('email')}
                  className="mt-2"
                  data-testid="input-email"
                />
              </div>
              
              <div>
                <Label htmlFor="service">{t('serviceInterestedIn')}</Label>
                <Select onValueChange={(value) => form.setValue('service', value)}>
                  <SelectTrigger className="mt-2" data-testid="select-service">
                    <SelectValue placeholder={t('selectService')} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="curtains">{t('curtainsOption')}</SelectItem>
                    <SelectItem value="blinds">{t('blindsOption')}</SelectItem>
                    <SelectItem value="consultation">{t('consultationOption')}</SelectItem>
                    <SelectItem value="installation">{t('installationOption')}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="message">{t('message')}</Label>
                <Textarea
                  id="message"
                  {...form.register('message')}
                  rows={5}
                  className="mt-2 resize-none"
                  placeholder={t('messagePlaceholder')}
                  data-testid="textarea-message"
                />
              </div>
              
              <Button 
                type="submit" 
                className="w-full" 
                disabled={contactMutation.isPending}
                data-testid="button-send-message"
              >
                {contactMutation.isPending ? 'Sending...' : t('sendMessageBtn')}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
