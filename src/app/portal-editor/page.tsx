'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Palette, 
  Layout, 
  Eye, 
  Code, 
  Download, 
  Copy, 
  Smartphone,
  Tablet,
  Monitor, 
  RefreshCw,
  Image as ImageIcon,
  Type,
  Banknote,
  Clock,
  Plus,
  Trash2,
  CreditCard,
  Link as LinkIcon,
  Video,
  Paintbrush,
  Box,
  Settings2,
  Sparkles,
  MousePointer2,
  KeyRound,
  Type as FontIcon,
  Play,
  Maximize2,
  Globe,
  AppWindow,
  Download as DownloadIcon,
  Pencil,
  Save,
  Undo2,
  AlertTriangle
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { Textarea } from '@/components/ui/textarea';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface PlanDisplay {
  id: string;
  label: string;
  price: string;
}

interface PaymentButton {
  id: string;
  label: string;
  url: string;
}

interface ExtraLink {
  id: string;
  label: string;
  url: string;
  type: 'web' | 'apple' | 'android';
}

type CardDesign = 'glass' | 'minimalist' | 'dark' | 'cyberpunk';
type ViewMode = 'desktop' | 'tablet' | 'mobile';

const STORAGE_KEY = 'tascowifi_portal_config';

const HighlightedCode = ({ code }: { code: string }) => {
  const highlighted = useMemo(() => {
    return code
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/(&lt;!--.*?--&gt;)/gs, '<span class="text-emerald-400/80">$1</span>') // Comments
      .replace(/(&lt;\/?[a-z1-6]+)/gi, '<span class="text-sky-300">$1</span>') // Tags
      .replace(/([a-z-]+)=/gi, '<span class="text-sky-500 font-bold">$1</span>=') // Attributes
      .replace(/"(.*?)"/g, '<span class="text-cyan-200">"$1"</span>') // Strings
      .replace(/(&gt;)/g, '<span class="text-sky-300">$1</span>'); // Closing tags
  }, [code]);

  return (
    <pre 
      className="flex-1 p-8 text-xs font-mono overflow-y-auto leading-relaxed scrollbar-thin scrollbar-thumb-sky-800 text-sky-100/90"
      dangerouslySetInnerHTML={{ __html: highlighted }}
    />
  );
};

export default function PortalEditorPage() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('design');
  const [viewMode, setViewMode] = useState<ViewMode>('desktop');
  const [isEditingManually, setIsEditingManually] = useState(false);
  const [manualCode, setManualCode] = useState('');

  // États de personnalisation
  const [brandName, setBrandName] = useState('TASCOWIFI');
  const [primaryColor, setPrimaryColor] = useState('#0ea5e9');
  const [secondaryColor, setSecondaryColor] = useState('#6366f1');
  const [bgType, setBgType] = useState('solid');
  const [cardDesign, setCardDesign] = useState<CardDesign>('glass');
  const [videoUrl, setVideoUrl] = useState('');
  const [welcomeMessage, setWelcomeMessage] = useState('Accès Internet Gratuit');
  const [buttonText, setButtonText] = useState('Se Connecter');
  const [logoUrl, setLogoUrl] = useState('https://i.postimg.cc/MH10bCsH/tascowifi.png');
  const [cardWidth, setCardWidth] = useState(400);
  const [voucherPlaceholder, setVoucherPlaceholder] = useState('Entrez votre code');
  const [voucherBgColor, setVoucherBgColor] = useState('#ffffff');
  const [voucherBorderRadius, setVoucherBorderRadius] = useState('12');
  const [voucherTextColor, setVoucherTextColor] = useState('#0f172a');
  const [promoVideoUrl, setPromoVideoUrl] = useState('');
  const [displayPlans, setDisplayPlans] = useState<PlanDisplay[]>([
    { id: '1', label: '1 Heure', price: '100 FCFA' },
    { id: '2', label: '3 Heures', price: '200 FCFA' }
  ]);
  const [paymentButtons, setPaymentButtons] = useState<PaymentButton[]>([
    { id: 'pay1', label: 'Payer par Mobile Money', url: '#' }
  ]);
  const [extraLinks, setExtraLinks] = useState<ExtraLink[]>([]);

  // Chargement initial depuis le localStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const config = JSON.parse(saved);
        if (config.brandName) setBrandName(config.brandName);
        if (config.primaryColor) setPrimaryColor(config.primaryColor);
        if (config.secondaryColor) setSecondaryColor(config.secondaryColor);
        if (config.bgType) setBgType(config.bgType);
        if (config.cardDesign) setCardDesign(config.cardDesign);
        if (config.videoUrl) setVideoUrl(config.videoUrl);
        if (config.welcomeMessage) setWelcomeMessage(config.welcomeMessage);
        if (config.buttonText) setButtonText(config.buttonText);
        if (config.logoUrl) setLogoUrl(config.logoUrl);
        if (config.cardWidth) setCardWidth(config.cardWidth);
        if (config.voucherPlaceholder) setVoucherPlaceholder(config.voucherPlaceholder);
        if (config.voucherBgColor) setVoucherBgColor(config.voucherBgColor);
        if (config.voucherBorderRadius) setVoucherBorderRadius(config.voucherBorderRadius);
        if (config.voucherTextColor) setVoucherTextColor(config.voucherTextColor);
        if (config.promoVideoUrl) setPromoVideoUrl(config.promoVideoUrl);
        if (config.displayPlans) setDisplayPlans(config.displayPlans);
        if (config.paymentButtons) setPaymentButtons(config.paymentButtons);
        if (config.extraLinks) setExtraLinks(config.extraLinks);
        if (config.manualCode) setManualCode(config.manualCode);
        if (config.isEditingManually !== undefined) setIsEditingManually(config.isEditingManually);
      } catch (e) {
        console.error("Erreur lors du chargement de la config locale", e);
      }
    }
  }, []);

  // Sauvegarde automatique dans le localStorage
  useEffect(() => {
    const config = {
      brandName, primaryColor, secondaryColor, bgType, cardDesign, videoUrl,
      welcomeMessage, buttonText, logoUrl, cardWidth, voucherPlaceholder,
      voucherBgColor, voucherBorderRadius, voucherTextColor, promoVideoUrl,
      displayPlans, paymentButtons, extraLinks, manualCode, isEditingManually
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  }, [
    brandName, primaryColor, secondaryColor, bgType, cardDesign, videoUrl,
    welcomeMessage, buttonText, logoUrl, cardWidth, voucherPlaceholder,
    voucherBgColor, voucherBorderRadius, voucherTextColor, promoVideoUrl,
    displayPlans, paymentButtons, extraLinks, manualCode, isEditingManually
  ]);

  const generatedHtml = useMemo(() => {
    const isWide = cardWidth > 450;
    const plansHtml = displayPlans.map(plan => `
        <div class="plan-box">
            <span class="plan-label">${plan.label}</span>
            <span class="plan-value">${plan.price}</span>
        </div>`).join('');

    const paymentsHtml = paymentButtons.map(btn => `
        <a href="${btn.url}" class="btn-payment">${btn.label}</a>`).join('');

    const linksHtml = extraLinks.map(link => `
        <a href="${link.url}" class="btn-extra-link">
            <span>${link.label}</span>
        </a>`).join('');

    const promoVideoHtml = promoVideoUrl ? `
        <div class="promo-video-wrapper" style="margin-top: 25px; border-radius: 16px; overflow: hidden; background: #000; border: 1px solid rgba(128,128,128,0.1);">
            <video src="${promoVideoUrl}" controls style="width: 100%; display: block;"></video>
        </div>` : '';

    let backgroundStyle = '';
    let videoTag = '';

    if (bgType === 'solid') {
      backgroundStyle = `background-color: ${primaryColor};`;
    } else if (bgType === 'gradient') {
      backgroundStyle = `background: linear-gradient(135deg, ${primaryColor}, ${secondaryColor});`;
    } else if (bgType === 'animated') {
      backgroundStyle = `
            background: linear-gradient(-45deg, ${primaryColor}, ${secondaryColor}, ${primaryColor}, ${secondaryColor});
            background-size: 400% 400%;
            animation: gradient 15s ease infinite;
        `;
    } else if (bgType === 'video' && videoUrl) {
      backgroundStyle = `background: #000;`;
      videoTag = `
    <video autoplay muted loop playsinline id="bg-video">
        <source src="${videoUrl}" type="video/mp4">
    </video>`;
    }

    let cardCss = '';

    if (cardDesign === 'glass') {
      cardCss = `
            background: rgba(255, 255, 255, 0.4);
            backdrop-filter: blur(10px);
            border-radius: 32px;
            box-shadow: 0 25px 50px -12px rgba(0,0,0,0.25);
            border: 1px solid rgba(255,255,255,0.4);
            color: #0f172a;
      `;
    } else if (cardDesign === 'minimalist') {
      cardCss = `
            background: #ffffff;
            border-radius: 8px;
            border: 1px solid #e2e8f0;
            box-shadow: none;
            color: #0f172a;
      `;
    } else if (cardDesign === 'dark') {
      cardCss = `
            background: #0f172a;
            border-radius: 24px;
            border: 1px solid #1e293b;
            box-shadow: 0 20px 40px rgba(0,0,0,0.4);
            color: #ffffff;
      `;
    } else if (cardDesign === 'cyberpunk') {
      cardCss = `
            background: #000000;
            border-radius: 0;
            border: 2px solid ${primaryColor};
            box-shadow: 0 0 20px ${primaryColor};
            color: #ffffff;
            clip-path: polygon(0 0, 95% 0, 100% 5%, 100% 100%, 5% 100%, 0 95%);
      `;
    }

    const animationCss = bgType === 'animated' ? `
        @keyframes gradient {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
        }` : '';

    const videoCss = bgType === 'video' ? `
        #bg-video {
            position: fixed;
            right: 0;
            bottom: 0;
            min-width: 100%;
            min-height: 100%;
            z-index: -1;
            object-fit: cover;
        }` : '';

    return `<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${brandName} - Portail Captif</title>
    <style>
        :root { --primary: ${primaryColor}; }
        body { 
            margin: 0; 
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; 
            display: flex; 
            align-items: center; 
            justify-content: center; 
            min-height: 100vh;
            padding: 20px;
            box-sizing: border-box;
            ${backgroundStyle}
        }
        ${animationCss}
        ${videoCss}
        .card {
            padding: 40px;
            width: 90%;
            max-width: ${cardWidth}px;
            text-align: center;
            position: relative;
            z-index: 10;
            box-sizing: border-box;
            ${cardCss}
        }
        .logo { width: 80px; margin-bottom: 20px; }
        h1 { font-size: 24px; font-weight: 800; margin: 0 0 10px; }
        p { opacity: 0.8; font-size: 14px; margin-bottom: 25px; }
        .plans-list { 
            margin-bottom: 30px; 
            display: grid; 
            grid-template-columns: ${isWide ? '1fr 1fr' : '1fr'}; 
            gap: 10px; 
        }
        .plan-box {
            background: rgba(128, 128, 128, 0.1);
            padding: 12px 15px;
            border-radius: 12px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            border: 1px solid rgba(128, 128, 128, 0.1);
        }
        .plan-label { font-size: 11px; font-weight: 700; opacity: 0.6; text-transform: uppercase; }
        .plan-value { font-size: 14px; font-weight: 800; color: var(--primary); }
        
        .voucher-container { margin-bottom: 15px; }
        .input-voucher {
            width: 100%;
            box-sizing: border-box;
            padding: 16px;
            border-radius: ${voucherBorderRadius}px;
            border: 2px solid rgba(128, 128, 128, 0.1);
            background: ${voucherBgColor};
            color: ${voucherTextColor};
            font-weight: 700;
            font-size: 16px;
            text-align: center;
            margin-bottom: 10px;
            outline: none;
            transition: border-color 0.2s;
        }
        .input-voucher:focus { border-color: var(--primary); }
        .input-voucher::placeholder { color: ${voucherTextColor}; opacity: 0.4; }

        .btn {
            background: var(--primary);
            color: white;
            border: none;
            padding: 16px 24px;
            border-radius: 12px;
            font-weight: 700;
            width: 100%;
            cursor: pointer;
            transition: opacity 0.2s;
            font-size: 16px;
            text-decoration: none;
            display: block;
            margin-bottom: 10px;
        }
        .btn:hover { opacity: 0.9; }
        
        .payment-list, .links-list { 
            margin-top: 20px; 
            border-top: 1px dashed rgba(128, 128, 128, 0.2); 
            padding-top: 20px; 
            display: grid; 
            grid-template-columns: ${isWide ? '1fr 1fr' : '1fr'}; 
            gap: 10px; 
        }
        
        .btn-payment, .btn-extra-link {
            display: block;
            background: transparent;
            color: var(--primary);
            border: 2px solid var(--primary);
            padding: 12px;
            border-radius: 12px;
            font-weight: 700;
            text-decoration: none;
            font-size: 14px;
            transition: all 0.2s;
            text-align: center;
        }
        .btn-payment:hover, .btn-extra-link:hover { background: var(--primary); color: #fff; }
        
        .footer { margin-top: 25px; font-size: 10px; opacity: 0.5; text-transform: uppercase; letter-spacing: 1px; width: 100%; grid-column: span ${isWide ? 2 : 1}; }
    </style>
</head>
<body>
    ${videoTag}
    <div class="card">
        <img src="${logoUrl}" alt="Logo" class="logo">
        <h1>${brandName}</h1>
        <p>${welcomeMessage}</p>
        
        <div class="plans-list">
            ${plansHtml}
        </div>

        <form action="$PORTAL_ACTION$" method="post">
            <div class="voucher-container">
                <input type="text" name="auth_user" class="input-voucher" placeholder="${voucherPlaceholder}" required>
                <input type="hidden" name="auth_pass" value="guest">
                <input type="hidden" name="redirurl" value="$PORTAL_REDIRURL$">
            </div>
            <button type="submit" class="btn">${buttonText}</button>
        </form>

        <div class="payment-list">
            ${paymentsHtml}
        </div>

        <div class="links-list">
            ${linksHtml}
        </div>

        ${promoVideoHtml}

        <div class="footer">Crée par D3 Officiel</div>
    </div>
</body>
</html>`;
  }, [brandName, primaryColor, secondaryColor, bgType, videoUrl, welcomeMessage, buttonText, logoUrl, displayPlans, paymentButtons, cardDesign, voucherPlaceholder, voucherBgColor, voucherBorderRadius, voucherTextColor, promoVideoUrl, cardWidth, extraLinks]);

  const currentHtml = isEditingManually ? manualCode : generatedHtml;

  const resetDesign = () => {
    localStorage.removeItem(STORAGE_KEY);
    setBrandName('TASCOWIFI');
    setPrimaryColor('#0ea5e9');
    setSecondaryColor('#6366f1');
    setBgType('solid');
    setCardDesign('glass');
    setVideoUrl('');
    setWelcomeMessage('Accès Internet Gratuit');
    setButtonText('Se Connecter');
    setLogoUrl('https://i.postimg.cc/MH10bCsH/tascowifi.png');
    setVoucherPlaceholder('Entrez votre code');
    setVoucherBgColor('#ffffff');
    setVoucherBorderRadius('12');
    setVoucherTextColor('#0f172a');
    setPromoVideoUrl('');
    setCardWidth(400);
    setDisplayPlans([
      { id: '1', label: '1 Heure', price: '100 FCFA' },
      { id: '2', label: '3 Heures', price: '200 FCFA' }
    ]);
    setPaymentButtons([{ id: 'pay1', label: 'Payer par Mobile Money', url: '#' }]);
    setExtraLinks([]);
    setIsEditingManually(false);
    toast({
      title: "Réinitialisé",
      description: "Toutes les modifications ont été supprimées et les réglages par défaut restaurés.",
    });
  };

  const addDisplayPlan = () => {
    const newId = Math.random().toString(36).substr(2, 9);
    setDisplayPlans([...displayPlans, { id: newId, label: 'Nouveau Forfait', price: '0 FCFA' }]);
  };

  const removeDisplayPlan = (id: string) => {
    if (displayPlans.length > 1) {
      setDisplayPlans(displayPlans.filter(p => p.id !== id));
    } else {
      toast({
        variant: "destructive",
        title: "Opération impossible",
        description: "Vous devez garder au moins un forfait affiché.",
      });
    }
  };

  const updateDisplayPlan = (id: string, field: keyof PlanDisplay, value: string) => {
    setDisplayPlans(displayPlans.map(p => p.id === id ? { ...p, [field]: value } : p));
  };

  const addPaymentButton = () => {
    const newId = Math.random().toString(36).substr(2, 9);
    setPaymentButtons([...paymentButtons, { id: newId, label: 'Nouveau Paiement', url: '#' }]);
  };

  const removePaymentButton = (id: string) => {
    setPaymentButtons(paymentButtons.filter(p => p.id !== id));
  };

  const updatePaymentButton = (id: string, field: keyof PaymentButton, value: string) => {
    setPaymentButtons(paymentButtons.map(p => p.id === id ? { ...p, [field]: value } : p));
  };

  const addExtraLink = () => {
    const newId = Math.random().toString(36).substr(2, 9);
    setExtraLinks([...extraLinks, { id: newId, label: 'Site Web', url: '#', type: 'web' }]);
  };

  const removeExtraLink = (id: string) => {
    setExtraLinks(extraLinks.filter(l => l.id !== id));
  };

  const updateExtraLink = (id: string, field: keyof ExtraLink, value: string) => {
    setExtraLinks(extraLinks.map(l => l.id === id ? { ...l, [field]: value } : l));
  };

  const copyCode = () => {
    navigator.clipboard.writeText(currentHtml);
    toast({
      title: "Copié !",
      description: "Le code HTML a été copié dans le presse-papier.",
    });
  };

  const downloadCode = () => {
    const element = document.createElement("a");
    const file = new Blob([currentHtml], {type: 'text/html'});
    element.href = URL.createObjectURL(file);
    element.download = "index.html";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    toast({
      title: "Téléchargement lancé",
      description: "Le fichier index.html a été généré avec succès.",
    });
  };

  const toggleManualEdit = () => {
    if (!isEditingManually) {
      setManualCode(generatedHtml);
    }
    setIsEditingManually(!isEditingManually);
  };

  const currentBgStyle = useMemo(() => {
    if (bgType === 'solid') return { backgroundColor: primaryColor };
    if (bgType === 'gradient') return { background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})` };
    if (bgType === 'animated') return {
      background: `linear-gradient(-45deg, ${primaryColor}, ${secondaryColor}, ${primaryColor}, ${secondaryColor})`,
      backgroundSize: '400% 400%',
    };
    if (bgType === 'video') return { backgroundColor: '#000' };
    return {};
  }, [bgType, primaryColor, secondaryColor]);

  const currentCardClasses = useMemo(() => {
    switch (cardDesign) {
      case 'glass':
        return "bg-white/40 backdrop-blur-[10px] border-white/40 shadow-xl rounded-[32px] text-slate-900";
      case 'minimalist':
        return "bg-white border-slate-200 shadow-none rounded-lg text-slate-900";
      case 'dark':
        return "bg-slate-900 border-slate-800 text-white shadow-2xl rounded-[24px]";
      case 'cyberpunk':
        return "bg-black border-2 border-sky-500 shadow-[0_0_20px_rgba(14,165,233,0.5)] rounded-none text-white cyberpunk-clip";
      default:
        return "bg-white rounded-[32px]";
    }
  }, [cardDesign]);

  return (
    <div className="max-w-[1600px] mx-auto lg:h-[calc(100vh-100px)] overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
        {/* COLONNE GAUCHE : PROTOTYPE */}
        <div className="lg:col-span-7 flex flex-col gap-6 h-full overflow-hidden">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full h-full flex flex-col overflow-hidden">
            <div className="flex items-center justify-between mb-4 px-2 shrink-0">
              <TabsList className="bg-slate-100/50 rounded-2xl p-1 h-12 backdrop-blur-sm border border-slate-200/50">
                <TabsTrigger value="design" className="rounded-xl font-black px-6 data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-sky-500">
                  <Eye className="mr-2 h-4 w-4" /> Prévisualisation
                </TabsTrigger>
                <TabsTrigger value="code" className="rounded-xl font-black px-6 data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-sky-500">
                  <Code className="mr-2 h-4 w-4" /> Code HTML
                </TabsTrigger>
              </TabsList>

              {activeTab === 'design' && (
                <div className="flex items-center gap-1 bg-slate-100/50 rounded-xl p-1 border border-slate-200/50">
                  <Button 
                    variant={viewMode === 'desktop' ? 'secondary' : 'ghost'} 
                    size="icon"
                    onClick={() => setViewMode('desktop')}
                    className="h-8 w-8 rounded-lg"
                    title="Ordinateur"
                  >
                    <Monitor className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant={viewMode === 'tablet' ? 'secondary' : 'ghost'} 
                    size="icon"
                    onClick={() => setViewMode('tablet')}
                    className="h-8 w-8 rounded-lg"
                    title="Tablette"
                  >
                    <Tablet className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant={viewMode === 'mobile' ? 'secondary' : 'ghost'} 
                    size="icon"
                    onClick={() => setViewMode('mobile')}
                    className="h-8 w-8 rounded-lg"
                    title="Mobile"
                  >
                    <Smartphone className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </div>

            <div className="flex-1 min-h-0 bg-slate-50/50 rounded-[48px] p-4 flex items-center justify-center overflow-hidden border border-slate-100 shadow-inner">
              <TabsContent 
                value="design" 
                className={cn(
                  "mt-0 h-[700px] relative overflow-hidden rounded-[48px] border-[12px] border-slate-900 shadow-2xl bg-slate-100 transition-all duration-500 mx-auto max-h-full",
                  viewMode === 'mobile' ? "w-[375px]" : viewMode === 'tablet' ? "w-[768px]" : "w-full"
                )}
              >
                <div className="w-full h-full relative overflow-hidden">
                  {bgType === 'video' && videoUrl ? (
                    <video 
                      autoPlay 
                      muted 
                      loop 
                      playsInline 
                      className="absolute inset-0 w-full h-full object-cover z-0"
                      key={videoUrl}
                    >
                      <source src={videoUrl} type="video/mp4" />
                    </video>
                  ) : (
                    <motion.div 
                      className="absolute inset-0 z-0"
                      animate={bgType === 'animated' ? {
                        backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
                      } : {}}
                      transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                      style={currentBgStyle}
                    />
                  )}
                  
                  <div className="w-full h-full flex items-center justify-center p-8 overflow-y-auto relative z-10 scrollbar-hide">
                    <div className={cn(
                      "p-10 transition-all duration-300 w-[90%] text-center border relative",
                      currentCardClasses
                    )} style={{ maxWidth: `${cardWidth}px` }}>
                      <img src={logoUrl} alt="Logo Preview" className="w-16 mx-auto mb-6" />
                      <h2 className="text-xl font-black mb-2">{brandName}</h2>
                      <p className="opacity-70 font-medium mb-6 text-[12px]">{welcomeMessage}</p>
                      
                      <div className={cn(
                        "grid gap-2 mb-6",
                        cardWidth > 450 ? "grid-cols-2" : "grid-cols-1"
                      )}>
                        {displayPlans.map((plan) => (
                          <div key={plan.id} className="bg-white/10 p-3 rounded-xl border border-white/10 flex justify-between items-center">
                              <span className="text-[9px] font-black uppercase opacity-60 tracking-widest">{plan.label}</span>
                              <span className="text-xs font-black" style={{ color: primaryColor }}>{plan.price}</span>
                          </div>
                        ))}
                      </div>

                      <div className="space-y-3 mb-4">
                        <Input 
                          placeholder={voucherPlaceholder}
                          style={{ 
                            backgroundColor: voucherBgColor, 
                            color: voucherTextColor,
                            borderRadius: `${voucherBorderRadius}px`
                          }}
                          className="h-12 text-center font-bold border-white/10 placeholder:opacity-40"
                          readOnly
                        />
                        <Button 
                          className="w-full h-12 rounded-xl font-black text-white shadow-lg"
                          style={{ backgroundColor: primaryColor }}
                        >
                          {buttonText}
                        </Button>
                      </div>

                      <div className={cn(
                        "border-t border-dashed border-white/20 pt-6 grid gap-2",
                        cardWidth > 450 ? "grid-cols-2" : "grid-cols-1"
                      )}>
                        {paymentButtons.map((btn) => (
                          <Button 
                            key={btn.id}
                            variant="outline"
                            className="w-full h-10 rounded-xl font-bold border-2 text-xs bg-transparent"
                            style={{ borderColor: primaryColor, color: primaryColor }}
                          >
                            {btn.label}
                          </Button>
                        ))}
                      </div>

                      <div className={cn(
                        "mt-6 pt-6 border-t border-dashed border-white/10 grid gap-2",
                        cardWidth > 450 ? "grid-cols-2" : "grid-cols-1"
                      )}>
                        {extraLinks.map((link) => (
                          <Button 
                            key={link.id}
                            variant="outline"
                            className="w-full h-10 rounded-xl font-bold border-2 text-[10px] bg-transparent flex items-center justify-center gap-2"
                            style={{ borderColor: primaryColor, color: primaryColor }}
                          >
                            {link.type === 'web' && <Globe className="h-3 w-3" />}
                            {link.type === 'apple' && <Smartphone className="h-3 w-3" />}
                            {link.type === 'android' && <DownloadIcon className="h-3 w-3" />}
                            {link.label}
                          </Button>
                        ))}
                      </div>

                      {promoVideoUrl && (
                        <div className={cn(
                          "mt-6 rounded-2xl overflow-hidden border border-white/10 shadow-lg bg-black",
                          cardWidth > 450 && "col-span-2"
                        )}>
                          <video 
                            src={promoVideoUrl} 
                            controls 
                            className="w-full block"
                          />
                        </div>
                      )}

                      <div className={cn(
                        "mt-6 text-[9px] font-black opacity-30 uppercase tracking-widest",
                        cardWidth > 450 && "col-span-2"
                      )}>
                        Crée par D3 Officiel
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="code" className="mt-0 h-[700px] relative overflow-hidden rounded-[48px] border-[12px] border-sky-950 shadow-2xl bg-sky-950 w-full max-h-full">
                <Card className="border-none shadow-none rounded-none bg-transparent h-full flex flex-col overflow-hidden">
                  <div className="p-4 border-b border-sky-900/50 flex items-center justify-between bg-sky-950/50 backdrop-blur-md shrink-0">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-sky-900/30 rounded-lg">
                        <Layout className="h-4 w-4 text-sky-400" />
                      </div>
                      <span className="text-[10px] font-black text-sky-300 uppercase tracking-widest">index.html (pfsense-ready)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className={cn("rounded-xl transition-all", isEditingManually ? "text-emerald-400 bg-emerald-400/10" : "text-sky-400 hover:text-white")} 
                        onClick={toggleManualEdit}
                      >
                        {isEditingManually ? <Save className="h-4 w-4 mr-2" /> : <Pencil className="h-4 w-4 mr-2" />}
                        {isEditingManually ? "Sauvegarder" : "Modifier"}
                      </Button>
                      <Button variant="ghost" size="sm" className="text-sky-400 hover:text-white rounded-xl" onClick={copyCode}>
                        <Copy className="h-4 w-4 mr-2" /> Copier
                      </Button>
                      <Button variant="ghost" size="sm" className="text-sky-400 hover:text-sky-300 rounded-xl" onClick={downloadCode}>
                        <Download className="h-4 w-4 mr-2" /> Exporter
                      </Button>
                    </div>
                  </div>
                  
                  {isEditingManually ? (
                    <Textarea 
                      value={manualCode}
                      onChange={(e) => setManualCode(e.target.value)}
                      className="flex-1 p-8 text-xs font-mono bg-sky-950 border-none text-sky-100/90 focus-visible:ring-0 resize-none rounded-none scrollbar-thin scrollbar-thumb-sky-800 h-full"
                    />
                  ) : (
                    <HighlightedCode code={currentHtml} />
                  )}
                </Card>
              </TabsContent>
            </div>
          </Tabs>
        </div>

        {/* COLONNE DROITE : CONFIGURATION */}
        <div className="lg:col-span-5 h-full overflow-hidden">
          <Card className="border-none shadow-[0_8px_40px_rgba(0,0,0,0.03)] rounded-[40px] bg-white h-full flex flex-col overflow-hidden border border-slate-100">
            <CardHeader className="p-8 border-b border-slate-50 shrink-0 bg-slate-50/20">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-sky-500 rounded-2xl shadow-lg shadow-sky-500/20">
                    <Settings2 className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-xl font-black text-slate-900">Configuration</CardTitle>
                    <CardTitle className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Personnalisation du portail</CardTitle>
                  </div>
                </div>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="rounded-xl border-slate-100 font-black text-[10px] uppercase tracking-widest hover:bg-sky-50 hover:text-sky-500"
                    >
                      <RefreshCw className="mr-2 h-3 w-3" /> Réinitialiser
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent className="rounded-[32px] border-none shadow-2xl p-8 bg-white">
                    <AlertDialogHeader className="space-y-4">
                      <div className="h-16 w-16 bg-amber-50 rounded-2xl flex items-center justify-center mx-auto mb-2">
                        <AlertTriangle className="h-8 w-8 text-amber-500" />
                      </div>
                      <AlertDialogTitle className="text-2xl font-black text-center tracking-tight">Réinitialisation complète ?</AlertDialogTitle>
                      <AlertDialogDescription className="text-center font-medium text-slate-500">
                        Cette action est irréversible. Toutes vos personnalisations actuelles seront supprimées et les paramètres par défaut seront restaurés.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter className="mt-8 flex gap-3">
                      <AlertDialogCancel className="flex-1 rounded-2xl h-12 font-bold border-slate-100 hover:bg-slate-50">Annuler</AlertDialogCancel>
                      <AlertDialogAction 
                        onClick={resetDesign}
                        className="flex-1 rounded-2xl h-12 font-black bg-destructive hover:bg-destructive/90 text-white shadow-lg shadow-destructive/20"
                      >
                        Confirmer
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto p-8 space-y-10 pb-20 custom-scrollbar">
              
              {/* SECTION APPARENCE */}
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                   <Badge className="bg-sky-100 text-sky-600 border-none font-black px-3 py-1 rounded-full text-[9px] uppercase tracking-widest">
                     <Paintbrush className="h-3 w-3 mr-1.5" /> Apparence
                   </Badge>
                   <div className="h-px flex-1 bg-slate-50" />
                </div>
                
                <div className="space-y-6 bg-slate-50/30 p-6 rounded-[28px] border border-slate-100">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Arrière-plan</Label>
                      <Select value={bgType} onValueChange={(val: any) => setBgType(val)}>
                        <SelectTrigger className="rounded-xl border-slate-200 bg-white font-bold h-11">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="rounded-xl">
                          <SelectItem value="solid" className="font-bold">Couleur Unie</SelectItem>
                          <SelectItem value="gradient" className="font-bold">Dégradé</SelectItem>
                          <SelectItem value="animated" className="font-bold">Animé</SelectItem>
                          <SelectItem value="video" className="font-bold">Vidéo</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Design Carte</Label>
                      <Select value={cardDesign} onValueChange={(val: CardDesign) => setCardDesign(val)}>
                        <SelectTrigger className="rounded-xl border-slate-200 bg-white font-bold h-11">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="rounded-xl">
                          <SelectItem value="glass" className="font-bold">Glassmorphism</SelectItem>
                          <SelectItem value="minimalist" className="font-bold">Minimaliste</SelectItem>
                          <SelectItem value="dark" className="font-bold">Sombre Moderne</SelectItem>
                          <SelectItem value="cyberpunk" className="font-bold">Cyberpunk</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                        <Maximize2 className="h-3 w-3" /> Largeur de la Carte
                      </Label>
                      <span className="text-[10px] font-black text-sky-500">{cardWidth}px</span>
                    </div>
                    <Slider 
                      value={[cardWidth]}
                      onValueChange={([val]) => setCardWidth(val)}
                      min={300}
                      max={600}
                      step={10}
                    />
                  </div>

                  {bgType === 'video' ? (
                    <div className="col-span-full space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">URL Vidéo (.mp4)</Label>
                      <Input 
                        placeholder="https://exemple.com/video.mp4"
                        value={videoUrl}
                        onChange={(e) => setVideoUrl(e.target.value)}
                        className="rounded-xl border-slate-200 bg-white font-bold h-11"
                      />
                    </div>
                  ) : (
                    <div className="col-span-full grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Couleur Primaire</Label>
                        <div className="flex gap-2">
                          <Input 
                            type="color"
                            value={primaryColor}
                            onChange={(e) => setPrimaryColor(e.target.value)}
                            className="w-12 h-11 p-1 rounded-xl border-slate-200 cursor-pointer bg-white"
                          />
                          <Input 
                            value={primaryColor}
                            onChange={(e) => setPrimaryColor(e.target.value)}
                            className="flex-1 h-11 rounded-xl border-slate-200 font-mono text-xs font-bold"
                          />
                        </div>
                      </div>
                      {(bgType === 'gradient' || bgType === 'animated') && (
                        <div className="space-y-2">
                          <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Couleur Secondaire</Label>
                          <div className="flex gap-2">
                            <Input 
                              type="color"
                              value={secondaryColor}
                              onChange={(e) => setSecondaryColor(e.target.value)}
                              className="w-12 h-11 p-1 rounded-xl border-slate-200 cursor-pointer bg-white"
                            />
                            <Input 
                              value={secondaryColor}
                              onChange={(e) => setSecondaryColor(e.target.value)}
                              className="flex-1 h-11 rounded-xl border-slate-200 font-mono text-xs font-bold"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* SECTION IDENTITÉ */}
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                   <Badge className="bg-sky-100 text-sky-600 border-none font-black px-3 py-1 rounded-full text-[9px] uppercase tracking-widest">
                     <Layout className="h-3 w-3 mr-1.5" /> Identité visuelle
                   </Badge>
                   <div className="h-px flex-1 bg-slate-50" />
                </div>
                
                <div className="space-y-4 bg-slate-50/30 p-6 rounded-[28px] border border-slate-100">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Nom de marque</Label>
                      <Input 
                        value={brandName}
                        onChange={(e) => setBrandName(e.target.value)}
                        className="rounded-xl border-slate-200 bg-white font-bold h-11"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Texte bouton</Label>
                      <Input 
                        value={buttonText}
                        onChange={(e) => setButtonText(e.target.value)}
                        className="rounded-xl border-slate-200 bg-white font-bold h-11"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Message d'accueil</Label>
                    <Input 
                      value={welcomeMessage}
                      onChange={(e) => setWelcomeMessage(e.target.value)}
                      className="rounded-xl border-slate-200 bg-white font-bold h-11"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">URL du Logo</Label>
                    <div className="flex gap-3">
                      <div className="h-11 w-11 shrink-0 rounded-xl bg-white border border-slate-200 p-2 flex items-center justify-center">
                        <img src={logoUrl} alt="Logo UI" className="h-full w-full object-contain" />
                      </div>
                      <Input 
                        value={logoUrl}
                        onChange={(e) => setLogoUrl(e.target.value)}
                        className="flex-1 rounded-xl border-slate-200 bg-white font-bold h-11"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* SECTION CHAMPS VOUCHER */}
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                   <Badge className="bg-sky-100 text-sky-600 border-none font-black px-3 py-1 rounded-full text-[9px] uppercase tracking-widest">
                     <KeyRound className="h-3 w-3 mr-1.5" /> Champs Voucher
                   </Badge>
                   <div className="h-px flex-1 bg-slate-50" />
                </div>
                
                <div className="space-y-4 bg-slate-50/30 p-6 rounded-[28px] border border-slate-100">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Texte d'aide (Placeholder)</Label>
                    <Input 
                      value={voucherPlaceholder}
                      onChange={(e) => setVoucherPlaceholder(e.target.value)}
                      className="rounded-xl border-slate-200 bg-white font-bold h-11"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Fond Champ</Label>
                      <div className="flex gap-2">
                        <Input 
                          type="color"
                          value={voucherBgColor.startsWith('#') ? voucherBgColor : '#ffffff'}
                          onChange={(e) => setVoucherBgColor(e.target.value)}
                          className="w-12 h-11 p-1 rounded-xl border-slate-200 cursor-pointer bg-white"
                        />
                        <Input 
                          value={voucherBgColor}
                          onChange={(e) => setVoucherBgColor(e.target.value)}
                          className="flex-1 h-11 rounded-xl border-slate-200 font-mono text-xs font-bold"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Couleur Texte</Label>
                      <div className="flex gap-2">
                        <Input 
                          type="color"
                          value={voucherTextColor}
                          onChange={(e) => setVoucherTextColor(e.target.value)}
                          className="w-12 h-11 p-1 rounded-xl border-slate-200 cursor-pointer bg-white"
                        />
                        <Input 
                          value={voucherTextColor}
                          onChange={(e) => setVoucherTextColor(e.target.value)}
                          className="flex-1 h-11 rounded-xl border-slate-200 font-mono text-xs font-bold"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Arrondis (px)</Label>
                      <span className="text-[10px] font-black text-sky-500">{voucherBorderRadius}px</span>
                    </div>
                    <Input 
                      type="range"
                      min="0"
                      max="40"
                      value={voucherBorderRadius}
                      onChange={(e) => setVoucherBorderRadius(e.target.value)}
                      className="h-11 accent-sky-500"
                    />
                  </div>
                </div>
              </div>

              {/* SECTION FORFAITS */}
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                   <Badge className="bg-sky-100 text-sky-600 border-none font-black px-3 py-1 rounded-full text-[9px] uppercase tracking-widest">
                     <Clock className="h-3 w-3 mr-1.5" /> Forfaits affichés
                   </Badge>
                   <div className="h-px flex-1 bg-slate-50" />
                </div>
                
                <div className="space-y-3">
                  <AnimatePresence mode="popLayout">
                    {displayPlans.map((plan) => (
                      <motion.div 
                        key={plan.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="group relative flex items-center gap-3 p-4 bg-white rounded-2xl border border-slate-100 hover:border-sky-200 hover:shadow-md transition-all"
                      >
                        <div className="flex-1 grid grid-cols-2 gap-3">
                          <Input 
                            value={plan.label}
                            onChange={(e) => updateDisplayPlan(plan.id, 'label', e.target.value)}
                            className="h-9 border-slate-100 bg-slate-50/50 rounded-lg text-xs font-bold focus:bg-white"
                          />
                          <Input 
                            value={plan.price}
                            onChange={(e) => updateDisplayPlan(plan.id, 'price', e.target.value)}
                            className="h-9 border-slate-100 bg-slate-50/50 rounded-lg text-xs font-black text-sky-500 focus:bg-white"
                          />
                        </div>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          onClick={() => removeDisplayPlan(plan.id)}
                          className="h-8 w-8 rounded-lg text-slate-300 hover:text-destructive hover:bg-destructive/5"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  
                  <Button 
                    variant="outline" 
                    onClick={addDisplayPlan}
                    className="w-full rounded-2xl h-14 border-dashed border-slate-200 text-slate-400 hover:text-sky-500 hover:border-sky-500 hover:bg-sky-50 transition-all font-black text-[10px] uppercase tracking-widest"
                  >
                    <Plus className="mr-2 h-4 w-4" /> Ajouter un forfait
                  </Button>
                </div>
              </div>

              {/* SECTION PAIEMENTS */}
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                   <Badge className="bg-sky-100 text-sky-600 border-none font-black px-3 py-1 rounded-full text-[9px] uppercase tracking-widest">
                     <CreditCard className="h-3 w-3 mr-1.5" /> Moyens de paiement
                   </Badge>
                   <div className="h-px flex-1 bg-slate-50" />
                </div>
                
                <div className="space-y-3">
                  <AnimatePresence mode="popLayout">
                    {paymentButtons.map((btn) => (
                      <motion.div 
                        key={btn.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="p-5 bg-white rounded-[28px] border border-slate-100 space-y-4 shadow-sm"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-black uppercase text-slate-300 tracking-widest">Bouton de paiement</span>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            onClick={() => removePaymentButton(btn.id)}
                            className="h-7 w-7 text-slate-300 hover:text-destructive"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                        <div className="space-y-3">
                          <div className="space-y-1.5">
                            <Label className="text-[9px] font-black uppercase text-slate-400 ml-1">Libellé</Label>
                            <Input 
                              value={btn.label}
                              onChange={(e) => updatePaymentButton(btn.id, 'label', e.target.value)}
                              className="h-10 rounded-xl border-slate-100 bg-slate-50/50 font-bold text-xs"
                            />
                          </div>
                          <div className="space-y-1.5">
                            <Label className="text-[9px] font-black uppercase text-slate-400 ml-1">URL de Redirection</Label>
                            <div className="relative group">
                              <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-300 group-focus-within:text-sky-500 transition-colors" />
                              <Input 
                                value={btn.url}
                                onChange={(e) => updatePaymentButton(btn.id, 'url', e.target.value)}
                                className="h-10 pl-10 rounded-xl border-slate-100 bg-slate-50/50 font-bold text-xs"
                              />
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  
                  <Button 
                    variant="outline" 
                    onClick={addPaymentButton}
                    className="w-full rounded-2xl h-14 border-dashed border-slate-200 text-slate-400 hover:text-sky-500 hover:border-sky-500 hover:bg-sky-50 transition-all font-black text-[10px] uppercase tracking-widest"
                  >
                    <Plus className="mr-2 h-4 w-4" /> Ajouter un moyen de paiement
                  </Button>
                </div>
              </div>

              {/* SECTION LIENS & APPS */}
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                   <Badge className="bg-sky-100 text-sky-600 border-none font-black px-3 py-1 rounded-full text-[9px] uppercase tracking-widest">
                     <AppWindow className="h-3 w-3 mr-1.5" /> Liens & Applications
                   </Badge>
                   <div className="h-px flex-1 bg-slate-50" />
                </div>
                
                <div className="space-y-3">
                  <AnimatePresence mode="popLayout">
                    {extraLinks.map((link) => (
                      <motion.div 
                        key={link.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="p-5 bg-white rounded-[28px] border border-slate-100 space-y-4 shadow-sm"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Select 
                              value={link.type} 
                              onValueChange={(val: any) => updateExtraLink(link.id, 'type', val)}
                            >
                              <SelectTrigger className="h-7 w-24 rounded-lg text-[8px] font-black uppercase">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent className="rounded-xl">
                                <SelectItem value="web" className="text-[10px] font-bold">SITE WEB</SelectItem>
                                <SelectItem value="apple" className="text-[10px] font-bold">APP STORE</SelectItem>
                                <SelectItem value="android" className="text-[10px] font-bold">PLAY STORE</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            onClick={() => removeExtraLink(link.id)}
                            className="h-7 w-7 text-slate-300 hover:text-destructive"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                        <div className="space-y-3">
                          <div className="space-y-1.5">
                            <Label className="text-[9px] font-black uppercase text-slate-400 ml-1">Libellé du bouton</Label>
                            <Input 
                              value={link.label}
                              onChange={(e) => updateExtraLink(link.id, 'label', e.target.value)}
                              className="h-10 rounded-xl border-slate-100 bg-slate-50/50 font-bold text-xs"
                            />
                          </div>
                          <div className="space-y-1.5">
                            <Label className="text-[9px] font-black uppercase text-slate-400 ml-1">URL</Label>
                            <Input 
                              value={link.url}
                              onChange={(e) => updateExtraLink(link.id, 'url', e.target.value)}
                              className="h-10 rounded-xl border-slate-100 bg-slate-50/50 font-bold text-xs"
                            />
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  
                  <Button 
                    variant="outline" 
                    onClick={addExtraLink}
                    className="w-full rounded-2xl h-14 border-dashed border-slate-200 text-slate-400 hover:text-sky-500 hover:border-sky-500 hover:bg-sky-50 transition-all font-black text-[10px] uppercase tracking-widest"
                  >
                    <Plus className="mr-2 h-4 w-4" /> Ajouter un lien / application
                  </Button>
                </div>
              </div>

              {/* SECTION VIDÉO */}
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                   <Badge className="bg-sky-100 text-sky-600 border-none font-black px-3 py-1 rounded-full text-[9px] uppercase tracking-widest">
                     <Video className="h-3 w-3 mr-1.5" /> Vidéo du portail
                   </Badge>
                   <div className="h-px flex-1 bg-slate-50" />
                </div>
                
                <div className="space-y-4 bg-slate-50/30 p-6 rounded-[28px] border border-slate-100">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">URL Vidéo Promo (.mp4)</Label>
                    <div className="relative group">
                      <Play className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-300 group-focus-within:text-sky-500 transition-colors" />
                      <Input 
                        placeholder="https://exemple.com/promo.mp4"
                        value={promoVideoUrl}
                        onChange={(e) => setPromoVideoUrl(e.target.value)}
                        className="h-11 pl-10 rounded-xl border-slate-200 bg-white font-bold text-sm"
                      />
                    </div>
                    <p className="text-[9px] text-slate-400 font-medium italic mt-1 px-1">
                      Cette vidéo s'affichera en bas de la carte de connexion (facultatif).
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-6 flex flex-col items-center gap-3">
                 <div className="h-12 w-12 bg-sky-50 rounded-full flex items-center justify-center">
                    <Sparkles className="h-6 w-6 text-sky-500" />
                 </div>
                 <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest text-center">
                   Configuration du portail prête pour le déploiement<br/>TASCOWIFI CORE V2
                 </p>
              </div>

            </CardContent>
          </Card>
        </div>
      </div>
      <style jsx global>{`
        .cyberpunk-clip {
          clip-path: polygon(0 0, 95% 0, 100% 5%, 100% 100%, 5% 100%, 0 95%);
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e2e8f0;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #cbd5e1;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}