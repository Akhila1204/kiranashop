import { useApp } from '@/contexts/AppContext';
import { t } from '@/utils/translations';
import { LogOut, Globe, Phone, Store } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '@/components/BottomNav';
import logoImg from '@/assets/logo.png';

export default function Profile() {
  const { language, phone, logout } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="px-5 pt-12 pb-4">
        <h1 className="text-xl font-bold text-foreground">{t('profile', language)}</h1>
      </div>

      <div className="px-4 space-y-3">
        {/* Shop Info */}
        <div className="bg-card rounded-2xl p-5 border border-border shadow-sm text-center">
          <img src={logoImg} alt="Smart Kirana" className="w-16 h-16 mx-auto mb-3" width={64} height={64} />
          <h2 className="text-lg font-bold text-foreground">{t('smartKirana', language)}</h2>
          <div className="flex items-center justify-center gap-2 text-muted-foreground mt-1">
            <Phone size={14} />
            <span className="text-sm">+91 {phone}</span>
          </div>
        </div>

        {/* Language */}
        <button
          onClick={() => navigate('/language')}
          className="w-full bg-card rounded-2xl p-4 border border-border shadow-sm flex items-center gap-4 active:scale-[0.98] transition-transform"
        >
          <div className="w-10 h-10 bg-info/10 rounded-xl flex items-center justify-center">
            <Globe className="text-info" size={20} />
          </div>
          <div className="text-left flex-1">
            <p className="font-medium text-foreground">{t('language', language)}</p>
            <p className="text-xs text-muted-foreground">{language === 'en' ? 'English' : language === 'hi' ? 'हिंदी' : 'తెలుగు'}</p>
          </div>
        </button>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="w-full bg-danger/5 rounded-2xl p-4 border border-danger/20 flex items-center gap-4 active:scale-[0.98] transition-transform"
        >
          <div className="w-10 h-10 bg-danger/10 rounded-xl flex items-center justify-center">
            <LogOut className="text-danger" size={20} />
          </div>
          <span className="font-medium text-danger">{t('logout', language)}</span>
        </button>
      </div>

      <BottomNav />
    </div>
  );
}
