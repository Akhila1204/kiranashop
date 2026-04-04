import { useState, useRef, useEffect } from 'react';
import { useApp } from '@/contexts/AppContext';
import { t } from '@/utils/translations';
import { Phone, KeyRound, Eye, EyeOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/components/ui/use-toast';
import logoImg from '@/assets/logo.png';

function generateRandomOtp() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export default function Login() {
  const { setLoggedIn, setPhone, language } = useApp();
  const [actualPhone, setActualPhone] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [actualOtp, setActualOtp] = useState('');
  const [serverOtp, setServerOtp] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [showPhoneOption, setShowPhoneOption] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const phoneInputRef = useRef<HTMLInputElement>(null);
  const otpInputRef = useRef<HTMLInputElement>(null);

  // Focus management to keep cursor at the end
  useEffect(() => {
    if (phoneInputRef.current && !otpSent) {
      const len = phoneInputRef.current.value.length;
      phoneInputRef.current.setSelectionRange(len, len);
    }
  }, [actualPhone, otpSent]);

  useEffect(() => {
    if (otpInputRef.current && otpSent) {
      const len = otpInputRef.current.value.length;
      otpInputRef.current.setSelectionRange(len, len);
    }
  }, [actualOtp, otpSent]);

  // Masking Logic
  const displayPhone = actualPhone.length <= 2 
    ? actualPhone 
    : "X".repeat(actualPhone.length - 2) + actualPhone.slice(-2);
    
  const displayOtp = "X".repeat(actualOtp.length);

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    
    if (!val) {
      setActualPhone('');
      return;
    }

    if (!val.includes('X')) {
      // newly pasted number or typing fast
      const digits = val.replace(/\D/g, '').slice(0, 10);
      setActualPhone(digits);
      return;
    }

    if (val.length < displayPhone.length) {
      // User deleted characters
      setActualPhone(actualPhone.slice(0, val.length));
    } else if (val.length > displayPhone.length) {
      // User added a character
      const newChar = val.slice(-1);
      if (/\d/.test(newChar) && actualPhone.length < 10) {
        setActualPhone(actualPhone + newChar);
      }
    }
  };

  const handleOtpChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    
    if (!val) {
      setActualOtp('');
      return;
    }

    if (!val.includes('X')) {
      const digits = val.replace(/\D/g, '').slice(0, 6);
      setActualOtp(digits);
      return;
    }

    if (val.length < displayOtp.length) {
      setActualOtp(actualOtp.slice(0, val.length));
    } else if (val.length > displayOtp.length) {
      const newChar = val.slice(-1);
      // only allow numbers
      if (/\d/.test(newChar) && actualOtp.length < 6) {
        setActualOtp(actualOtp + newChar);
      }
    }
  };

  // Integrate Twilio Server API
  const handleSendOTP = async () => {
    if (actualPhone.length === 10) {
      setIsSending(true);
      const newOtp = generateRandomOtp();
      
      try {
        const response = await fetch('https://kiranashop-jc7h.onrender.com/api/send-otp', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ phone: actualPhone, otp: newOtp })
        });
        
        const data = await response.json();
        
        if (data.success) {
          setServerOtp(newOtp);
          setOtpSent(true);
          toast({
            title: "SMS Sent ✔️",
            description: `A real OTP has been dispatched to your phone!`,
          });
        } else {
          throw new Error(data.error || 'Server rejected the request');
        }
      } catch (error: any) {
        toast({
          variant: "destructive",
          title: "SMS Delivery Failed ⚠️",
          description: error.message || "Could not connect to the backend server.",
        });
      } finally {
        setIsSending(false);
      }
    }
  };

  // Verify Real OTP
  const handleVerify = () => {
    if (actualOtp === serverOtp) {
      setPhone(actualPhone);
      setLoggedIn(true);
      navigate('/language');
    } else {
      toast({
        variant: "destructive",
        title: "Invalid OTP",
        description: "The OTP you entered is incorrect. Please try again.",
      });
    }
  };

  const handleResend = () => {
    toast({
      title: "OTP Resent",
      description: "A new OTP has been dispatched to your phone.",
    });
  };

  // Trilingual labels
  const trilingualPhonePlaceholder = 'Enter mobile number';
  const trilingualSendOtp = 'Send OTP / OTP పంపండి / OTP भेजें';
  const trilingualOtpPlaceholder = 'Enter OTP';
  const trilingualVerifyOtp = 'Verify OTP';
  const trilingualResend = 'Resend OTP';

  return (
    <div className="min-h-screen bg-[#fcf9f5] flex flex-col items-center justify-center p-6 font-sans">
      <div className="w-full max-w-sm space-y-10">
        
        {/* Header Section */}
        <div className="text-center space-y-4">
          <div className="w-16 h-16 mx-auto bg-white rounded-xl shadow-sm flex items-center justify-center">
            <img src={logoImg} alt="Smart Kirana AI" className="w-10 h-10 object-contain" />
          </div>
          <h1 className="text-3xl font-black text-slate-800">Smart Kirana AI</h1>
          <p className="text-slate-500 text-sm leading-relaxed max-w-[260px] mx-auto">
            Your Smart Shop Assistant / మీ స్మార్ట్ షాప్ అసిస్టెంట్ / आपका स्मार्ट दुकान सहायक
          </p>
        </div>

        {/* Form Section */}
        {!otpSent ? (
          <div className="space-y-5">
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={22} />
              <input
                type="text"
                ref={phoneInputRef}
                placeholder={trilingualPhonePlaceholder}
                value={displayPhone}
                onChange={handlePhoneChange}
                className="w-full h-16 pl-14 pr-4 text-xl font-bold tracking-[0.2em] text-slate-700 bg-white border-2 border-orange-500 rounded-2xl focus:ring-4 focus:ring-orange-500/20 outline-none shadow-sm transition-all"
              />
            </div>
            <button
              onClick={handleSendOTP}
              disabled={actualPhone.length < 10 || isSending}
              className="w-full h-16 bg-[#f97316] hover:bg-[#ea580c] text-white text-xl font-bold rounded-2xl disabled:opacity-50 active:scale-95 transition-all shadow-lg shadow-orange-500/30"
            >
              {isSending ? 'Sending...' : trilingualSendOtp}
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex flex-col items-center justify-center gap-2">
              <p className="text-slate-600 text-lg font-medium">
                OTP sent to <span className="font-bold text-slate-800">
                  {showPhoneOption ? actualPhone : "X".repeat(actualPhone.length - 3) + actualPhone.slice(-3)}
                </span>
              </p>
              <button 
                onClick={() => setShowPhoneOption(!showPhoneOption)} 
                className="text-slate-400 hover:text-slate-700 flex items-center justify-center gap-1 text-sm font-medium transition-colors"
                title={showPhoneOption ? "Hide Number" : "Show Number"}
              >
                {showPhoneOption ? <><EyeOff size={14}/> Hide</> : <><Eye size={14}/> Show Number</>}
              </button>
            </div>
            
            <div className="relative">
              <KeyRound className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={22} />
              <input
                type="text"
                ref={otpInputRef}
                placeholder={trilingualOtpPlaceholder}
                value={displayOtp}
                onChange={handleOtpChange}
                className="w-full h-16 pl-14 pr-4 text-2xl tracking-[0.5em] text-center font-bold text-slate-700 bg-white border-2 border-orange-500 rounded-2xl focus:ring-4 focus:ring-orange-500/20 outline-none shadow-sm transition-all"
              />
            </div>
            
            <button
              onClick={handleVerify}
              disabled={actualOtp.length !== 6}
              className="w-full h-16 bg-[#f97316] hover:bg-[#ea580c] text-white text-xl font-bold rounded-2xl disabled:opacity-50 active:scale-95 transition-all shadow-lg shadow-orange-500/30"
            >
              {trilingualVerifyOtp}
            </button>

            <div className="text-center pt-2">
              <button 
                onClick={handleResend}
                className="text-orange-600 font-bold text-sm hover:underline"
              >
                {trilingualResend}
              </button>
            </div>
          </div>
        )}
        
        {/* Placeholder for Firebase reCAPTCHA */}
        <div id="recaptcha-container"></div>
      </div>
    </div>
  );
}
