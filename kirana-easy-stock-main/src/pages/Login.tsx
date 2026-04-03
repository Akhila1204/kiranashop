import { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { t } from '@/utils/translations';
import { Phone, KeyRound } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/components/ui/use-toast';
import logoImg from '@/assets/logo.png';

function generateDemoOtp() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export default function Login() {
  const { setLoggedIn, setPhone, language } = useApp();
  const [phone, setPhoneLocal] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [demoOtp, setDemoOtp] = useState('');
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSendOTP = () => {
    if (phone.length >= 10) {
      const newOtp = generateDemoOtp();
      setDemoOtp(newOtp);
      setOtpSent(true);
      toast({
        title: "SMS Received 💬",
        description: `Your OTP for Smart Kirana AI is: ${newOtp}`,
        duration: 8000,
      });
    }
  };

  const handleVerify = () => {
    if (otp === demoOtp) {
      setPhone(phone);
      setLoggedIn(true);
      navigate('/language');
    } else {
      toast({
        variant: "destructive",
        title: "Invalid OTP",
        description: "Please enter the correct OTP sent to your phone.",
      });
    }
  };

  // Trilingual labels before language selection
  const trilingualPhone = 'Enter Mobile Number / మొబైల్ నంబర్ / मोबाइल नंबर';
  const trilingualSendOtp = 'Send OTP / OTP పంపండి / OTP भेजें';
  const trilingualEnterOtp = 'Enter OTP / OTP నమోదు చేయండి / OTP दर्ज करें';
  const trilingualVerify = 'Verify / ధృవీకరించండి / सत्यापित करें';

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 to-background flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-sm space-y-8">
        <div className="text-center space-y-3">
          <img src={logoImg} alt="Smart Kirana AI" className="w-20 h-20 mx-auto" width={80} height={80} />
          <h1 className="text-2xl font-bold text-foreground">Smart Kirana AI</h1>
          <p className="text-muted-foreground text-xs leading-relaxed">
            Your Smart Shop Assistant / మీ స్మార్ట్ షాప్ అసిస్టెంట్ / आपका स्मार्ट दुकान सहायक
          </p>
        </div>

        {!otpSent ? (
          <div className="space-y-4">
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <input
                type="tel"
                placeholder={trilingualPhone}
                value={phone}
                onChange={e => setPhoneLocal(e.target.value.replace(/\D/g, ''))}
                maxLength={10}
                className="w-full h-14 pl-12 pr-4 text-lg bg-card border border-border rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              />
            </div>
            <button
              onClick={handleSendOTP}
              disabled={phone.length < 10}
              className="w-full h-14 bg-primary text-primary-foreground text-lg font-semibold rounded-xl disabled:opacity-40 active:scale-[0.98] transition-transform shadow-md"
            >
              {trilingualSendOtp}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-center text-muted-foreground text-sm">{t('otpSentTo', language)} {phone}</p>
            <div className="relative">
              <KeyRound className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <input
                type="tel"
                placeholder={trilingualEnterOtp}
                value={otp}
                onChange={e => setOtp(e.target.value.replace(/\D/g, ''))}
                maxLength={6}
                className="w-full h-14 pl-12 pr-4 text-lg text-center tracking-[0.35em] bg-card border border-border rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              />
            </div>
            <button
              onClick={handleVerify}
              disabled={otp.length !== 6}
              className="w-full h-14 bg-success text-success-foreground text-lg font-semibold rounded-xl disabled:opacity-40 active:scale-[0.98] transition-transform shadow-md"
            >
              {trilingualVerify}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
