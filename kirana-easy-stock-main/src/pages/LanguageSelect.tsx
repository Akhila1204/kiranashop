import { useApp } from '@/contexts/AppContext';
import { Language, t } from '@/utils/translations';
import { useNavigate } from 'react-router-dom';
import { Globe } from 'lucide-react';

const languages: { code: Language; label: string; native: string }[] = [
  { code: 'te', label: 'తెలుగు', native: 'తెలుగు' },
  { code: 'hi', label: 'हिंदी', native: 'हिंदी' },
  { code: 'en', label: 'English', native: 'English' },
];

export default function LanguageSelect() {
  const { setLanguage, language } = useApp();
  const navigate = useNavigate();

  const handleSelect = (lang: Language) => {
    setLanguage(lang);
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-sm space-y-6">
        <div className="text-center space-y-2">
          <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-2">
            <Globe className="text-primary" size={28} />
          </div>
          <h1 className="text-2xl font-bold text-foreground">{t('chooseLanguage', language)}</h1>
          <p className="text-muted-foreground text-sm">{t('selectPreferredLanguage', language)}</p>
        </div>

        <div className="space-y-3">
          {languages.map(lang => (
            <button
              key={lang.code}
              onClick={() => handleSelect(lang.code)}
              className="w-full h-16 bg-card border-2 border-border rounded-2xl flex items-center gap-4 px-5 hover:border-primary active:scale-[0.98] transition-all shadow-sm"
            >
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-sm font-bold text-primary">
                {lang.code.toUpperCase()}
              </div>
              <div className="text-left">
                <p className="text-lg font-semibold text-foreground">{lang.native}</p>
                <p className="text-xs text-muted-foreground">{lang.label}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
