'use client';

import React, { useState, useMemo } from 'react';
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
  Settings2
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

type CardDesign = 'glass' | 'minimalist' | 'dark' | 'cyberpunk';
type ViewMode = 'desktop' | 'tablet' | 'mobile';

export default function PortalEditorPage() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('design');
  const [viewMode, setViewMode] = useState<ViewMode>('desktop');

  // État de personnalisation
  const [brandName, setBrandName] = useState('TASCOWIFI');
  const [primaryColor, setPrimaryColor] = useState('#0ea5e9');
  const [secondaryColor, setSecondaryColor] = useState('#6366f1');
  const [bgType, setBgType] = useState('solid');
  const [cardDesign, setCardDesign] = useState<CardDesign>('glass');
  const [videoUrl, setVideoUrl] = useState('');
  const [welcomeMessage, setWelcomeMessage] = useState('Accès Internet Gratuit');
  const [buttonText, setButtonText] = useState('Se Connecter');
  const [logoUrl, setLogoUrl] = useState('https://i.postimg.cc/MH10bCsH/tascowifi.png');
  
  const [displayPlans, setDisplayPlans] = useState<PlanDisplay[]>([
    { id: '1', label: '1 Heure', price: '100 FCFA' },
    { id: '2', label: '3 Heures', price: '200 FCFA' }
  ]);

  const [paymentButtons, setPaymentButtons] = useState<PaymentButton[]>([
    { id: 'pay1', label: 'Payer par Mobile Money', url: '#' }
  ]);

  const resetDesign = () => {
    setBrandName('TASCOWIFI');
    setPrimaryColor('#0ea5e9');
    setSecondaryColor('#6366f1');
    setBgType('solid');
    setCardDesign('glass');
    setVideoUrl('');
    setWelcomeMessage('Accès Internet Gratuit');
    setButtonText('Se Connecter');
    setLogoUrl('https://i.postimg.cc/MH10bCsH/tascowifi.png');
    setDisplayPlans([
      { id: '1', label: '1 Heure', price: '100 FCFA' },
      { id: '2', label: '3 Heures', price: '200 FCFA' }
    ]);
    setPaymentButtons([{ id: 'pay1', label: 'Payer par Mobile Money', url: '#' }]);
    toast({
      title: "Réinitialisé",
      description: "Les paramètres par défaut ont été restaurés.",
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

  const captivePortalHtml = useMemo(() => {
    const plansHtml = displayPlans.map(plan => `
        <div class="plan-box">
            <span class="plan-label">${plan.label}</span>
            <span class="plan-value">${plan.price}</span>
        </div>`).join('');

    const paymentsHtml = paymentButtons.map(btn => `
        <a href="${btn.url}" class="btn-payment">${btn.label}</a>`).join('');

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
            max-width: 400px;
            text-align: center;
            position: relative;
            z-index: 10;
            box-sizing: border-box;
            ${cardCss}
        }
        .logo { width: 80px; margin-bottom: 20px; }
        h1 { font-size: 24px; font-weight: 800; margin: 0 0 10px; }
        p { opacity: 0.8; font-size: 14px; margin-bottom: 25px; }
        .plans-list { margin-bottom: 30px; }
        .plan-box {
            background: rgba(128, 128, 128, 0.1);
            padding: 12px 15px;
            border-radius: 12px;
            margin-bottom: 10px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            border: 1px solid rgba(128, 128, 128, 0.1);
        }
        .plan-label { font-size: 11px; font-weight: 700; opacity: 0.6; text-transform: uppercase; }
        .plan-value { font-size: 14px; font-weight: 800; color: var(--primary); }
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
        .payment-list { margin-top: 20px; border-top: 1px dashed rgba(128, 128, 128, 0.2); padding-top: 20px; }
        .btn-payment {
            display: block;
            background: transparent;
            color: var(--primary);
            border: 2px solid var(--primary);
            padding: 12px;
            border-radius: 12px;
            font-weight: 700;
            text-decoration: none;
            margin-bottom: 8px;
            font-size: 14px;
            transition: all 0.2s;
        }
        .btn-payment:hover { background: var(--primary); color: #fff; }
        .footer { margin-top: 25px; font-size: 10px; opacity: 0.5; text-transform: uppercase; letter-spacing: 1px; }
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
            <input type="hidden" name="auth_user" value="guest">
            <input type="hidden" name="auth_pass" value="guest">
            <input type="hidden" name="redirurl" value="$PORTAL_REDIRURL$">
            <button type="submit" class="btn">${buttonText}</button>
        </form>

        <div class="payment-list">
            ${paymentsHtml}
        </div>

        <div class="footer">Powered by TASCOWIFI</div>
    </div>
</body>
</html>`;
  }, [brandName, primaryColor, secondaryColor, bgType, videoUrl, welcomeMessage, buttonText, logoUrl, displayPlans, paymentButtons, cardDesign]);

  const copyCode = () => {
    navigator.clipboard.writeText(captivePortalHtml);
    toast({
      title: "Copié !",
      description: "Le code HTML a été copié dans le presse-papier.",
    });
  };

  const downloadCode = () => {
    const element = document.createElement("a");
    const file = new Blob([captivePortalHtml], {type: 'text/html'});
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
    <div className="max-w-[1600px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:h-[calc(100vh-80px)] px-4">
        {/* COLONNE GAUCHE : PROTOTYPE (FIXE SUR LG) */}
        <div className="lg:col-span-7 lg:sticky lg:top-0 lg:h-full flex flex-col gap-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col min-h-0">
            <div className="flex items-center justify-between mb-4">
              <TabsList className="bg-slate-100 rounded-2xl p-1 h-12">
                <TabsTrigger value="design" className="rounded-xl font-bold px-6 data-[state=active]:bg-white data-[state=active]:shadow-sm">
                  <Eye className="mr-2 h-4 w-4" /> Prévisualisation
                </TabsTrigger>
                <TabsTrigger value="code" className="rounded-xl font-bold px-6 data-[state=active]:bg-white data-[state=active]:shadow-sm">
                  <Code className="mr-2 h-4 w-4" /> Code HTML
                </TabsTrigger>
              </TabsList>

              {activeTab === 'design' && (
                <div className="flex items-center gap-1 bg-slate-100 rounded-xl p-1">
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

            <div className="flex-1 flex items-center justify-center overflow-hidden bg-slate-50/50 rounded-[48px] p-4">
              <TabsContent 
                value="design" 
                className={cn(
                  "mt-0 relative overflow-hidden rounded-[48px] border-[12px] border-slate-900 shadow-2xl bg-slate-100 transition-all duration-500 mx-auto max-w-full max-h-full",
                  viewMode === 'mobile' ? "w-[375px] h-full max-h-[667px]" : viewMode === 'tablet' ? "w-[768px] h-full max-h-[1024px]" : "w-full h-full"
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
                  
                  <div className="w-full h-full flex items-center justify-center p-4 md:p-8 overflow-y-auto relative z-10 scrollbar-hide">
                    <div className={cn(
                      "p-6 md:p-10 transition-all duration-300 w-[90%] max-w-[400px] text-center border relative",
                      currentCardClasses
                    )}>
                      <img src={logoUrl} alt="Logo Preview" className="w-16 mx-auto mb-6" />
                      <h2 className="text-xl font-black mb-2">{brandName}</h2>
                      <p className="opacity-70 font-medium mb-6 text-[12px]">{welcomeMessage}</p>
                      
                      <div className="space-y-2 mb-6">
                        {displayPlans.map((plan) => (
                          <div key={plan.id} className="bg-white/10 p-3 rounded-xl border border-white/10 flex justify-between items-center">
                              <span className="text-[9px] font-black uppercase opacity-60 tracking-widest">{plan.label}</span>
                              <span className="text-xs font-black" style={{ color: primaryColor }}>{plan.price}</span>
                          </div>
                        ))}
                      </div>

                      <Button 
                        className="w-full h-12 rounded-xl font-black text-white shadow-lg mb-4"
                        style={{ backgroundColor: primaryColor }}
                      >
                        {buttonText}
                      </Button>

                      <div className="space-y-2 border-t border-dashed border-white/20 pt-6">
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

                      <div className="mt-6 text-[9px] font-black opacity-30 uppercase tracking-widest">
                        Powered by TASCOWIFI
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="code" className="mt-0 flex-1 relative overflow-hidden rounded-[48px] border-[12px] border-slate-900 shadow-2xl bg-slate-900 mx-auto w-full max-h-full">
                <Card className="border-none shadow-none rounded-none bg-transparent h-full flex flex-col">
                  <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/50 backdrop-blur-md">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">index.html (pfsense-ready)</span>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white" onClick={copyCode}>
                        <Copy className="h-4 w-4 mr-2" /> Copier
                      </Button>
                      <Button variant="ghost" size="sm" className="text-sky-400 hover:text-sky-300" onClick={downloadCode}>
                        <Download className="h-4 w-4 mr-2" /> Exporter
                      </Button>
                    </div>
                  </div>
                  <pre className="flex-1 p-8 text-xs font-mono text-emerald-400 overflow-y-auto leading-relaxed scrollbar-hide">
                    {captivePortalHtml}
                  </pre>
                </Card>
              </TabsContent>
            </div>
          </Tabs>
        </div>

        {/* COLONNE DROITE : CONFIGURATION (SCROLLABLE SUR LG) */}
        <div className="lg:col-span-5 h-full relative overflow-hidden">
          <div className="h-full overflow-y-auto pr-2 pb-10 scrollbar-hide">
            <Card className="border-none shadow-sm rounded-[32px] bg-white overflow-hidden">
              <CardHeader className="p-8 border-b border-slate-50">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-3 text-xl font-black">
                    <Settings2 className="h-6 w-6 text-sky-500" />
                    Configuration
                  </CardTitle>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="rounded-xl border-slate-100 font-bold text-xs" 
                    onClick={resetDesign}
                  >
                    <RefreshCw className="mr-2 h-3 w-3" /> Réinitialiser
                  </Button>
                </div>
                <CardDescription className="mt-1">Ajustez l'apparence et le contenu de votre portail.</CardDescription>
              </CardHeader>
              <CardContent className="p-8 space-y-8">
                <div className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                      <Paintbrush className="h-4 w-4 text-sky-500" /> Apparence & Fond
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="text-xs font-bold uppercase tracking-widest text-slate-400">Arrière-plan</Label>
                        <Select value={bgType} onValueChange={(val: any) => setBgType(val)}>
                          <SelectTrigger className="rounded-xl border-slate-100 font-bold">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="rounded-xl">
                            <SelectItem value="solid">Couleur Unie</SelectItem>
                            <SelectItem value="gradient">Dégradé</SelectItem>
                            <SelectItem value="animated">Animé</SelectItem>
                            <SelectItem value="video">Vidéo</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
                          <Box className="h-3 w-3" /> Design de la Carte
                        </Label>
                        <Select value={cardDesign} onValueChange={(val: CardDesign) => setCardDesign(val)}>
                          <SelectTrigger className="rounded-xl border-slate-100 font-bold">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="rounded-xl">
                            <SelectItem value="glass">Glassmorphism</SelectItem>
                            <SelectItem value="minimalist">Minimaliste</SelectItem>
                            <SelectItem value="dark">Sombre Moderne</SelectItem>
                            <SelectItem value="cyberpunk">Cyberpunk</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {bgType === 'video' ? (
                      <div className="space-y-2">
                        <Label className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
                          <Video className="h-3 w-3" /> URL de la Vidéo (Direct .mp4)
                        </Label>
                        <Input 
                          placeholder="https://exemple.com/video.mp4"
                          value={videoUrl}
                          onChange={(e) => setVideoUrl(e.target.value)}
                          className="rounded-xl border-slate-100 font-bold"
                        />
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label className="text-xs font-bold uppercase tracking-widest text-slate-400">Couleur 1</Label>
                          <Input 
                            type="color"
                            value={primaryColor}
                            onChange={(e) => setPrimaryColor(e.target.value)}
                            className="w-full h-10 p-1 rounded-lg border-none cursor-pointer"
                          />
                        </div>
                        {(bgType === 'gradient' || bgType === 'animated') && (
                          <div className="space-y-2">
                            <Label className="text-xs font-bold uppercase tracking-widest text-slate-400">Couleur 2</Label>
                            <Input 
                              type="color"
                              value={secondaryColor}
                              onChange={(e) => setSecondaryColor(e.target.value)}
                              className="w-full h-10 p-1 rounded-lg border-none cursor-pointer"
                            />
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <Separator className="bg-slate-50" />

                  <div className="space-y-4">
                    <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                      <Layout className="h-4 w-4 text-sky-500" /> Contenu Identitaire
                    </h3>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label className="text-xs font-bold uppercase tracking-widest text-slate-400">Nom de l'Entreprise</Label>
                        <Input 
                          value={brandName}
                          onChange={(e) => setBrandName(e.target.value)}
                          className="rounded-xl border-slate-100 font-bold"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label className="text-xs font-bold uppercase tracking-widest text-slate-400">URL du Logo</Label>
                        <Input 
                          value={logoUrl}
                          onChange={(e) => setLogoUrl(e.target.value)}
                          className="rounded-xl border-slate-100 font-bold"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label className="text-xs font-bold uppercase tracking-widest text-slate-400">Message de Bienvenue</Label>
                        <Input 
                          value={welcomeMessage}
                          onChange={(e) => setWelcomeMessage(e.target.value)}
                          className="rounded-xl border-slate-100 font-bold"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label className="text-xs font-bold uppercase tracking-widest text-slate-400">Texte du Bouton</Label>
                        <Input 
                          value={buttonText}
                          onChange={(e) => setButtonText(e.target.value)}
                          className="rounded-xl border-slate-100 font-bold"
                        />
                      </div>
                    </div>
                  </div>

                  <Separator className="bg-slate-50" />

                  <div className="space-y-4">
                    <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                      <Clock className="h-4 w-4 text-sky-500" /> Forfaits & Prix Affichés
                    </h3>
                    <div className="space-y-4">
                      <AnimatePresence mode="popLayout">
                        {displayPlans.map((plan) => (
                          <motion.div 
                            key={plan.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            className="grid grid-cols-[1fr_1fr_auto] items-end gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100"
                          >
                            <div className="space-y-1.5">
                              <Label className="text-[10px] font-black uppercase text-slate-400">Libellé</Label>
                              <Input 
                                value={plan.label}
                                onChange={(e) => updateDisplayPlan(plan.id, 'label', e.target.value)}
                                className="h-9 rounded-lg border-white bg-white font-bold text-xs"
                              />
                            </div>
                            <div className="space-y-1.5">
                              <Label className="text-[10px] font-black uppercase text-slate-400">Prix</Label>
                              <Input 
                                value={plan.price}
                                onChange={(e) => updateDisplayPlan(plan.id, 'price', e.target.value)}
                                className="h-9 rounded-lg border-white bg-white font-bold text-xs"
                              />
                            </div>
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              onClick={() => removeDisplayPlan(plan.id)}
                              className="h-9 w-9 text-slate-400 hover:text-destructive hover:bg-destructive/5"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                      <Button 
                        variant="outline" 
                        onClick={addDisplayPlan}
                        className="w-full rounded-xl h-12 border-dashed border-slate-200 text-slate-400 hover:text-sky-500 hover:border-sky-500 hover:bg-sky-50 transition-all font-bold"
                      >
                        <Plus className="mr-2 h-4 w-4" /> Ajouter un forfait
                      </Button>
                    </div>
                  </div>

                  <Separator className="bg-slate-50" />

                  <div className="space-y-4">
                    <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                      <CreditCard className="h-4 w-4 text-sky-500" /> Boutons de Paiement
                    </h3>
                    <div className="space-y-4">
                      <AnimatePresence mode="popLayout">
                        {paymentButtons.map((btn) => (
                          <motion.div 
                            key={btn.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            className="space-y-3 p-4 bg-slate-50 rounded-2xl border border-slate-100"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] font-black uppercase text-slate-400">Option de Paiement</span>
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                onClick={() => removePaymentButton(btn.id)}
                                className="h-6 w-6 text-slate-400 hover:text-destructive"
                              >
                                <Trash2 className="h-3 w-3" />
                              </Button>
                            </div>
                            <div className="grid grid-cols-1 gap-2">
                              <div className="space-y-1">
                                <Label className="text-[9px] font-black uppercase text-slate-400">Libellé</Label>
                                <Input 
                                  value={btn.label}
                                  onChange={(e) => updatePaymentButton(btn.id, 'label', e.target.value)}
                                  className="h-9 rounded-lg border-white bg-white font-bold text-xs"
                                />
                              </div>
                              <div className="space-y-1">
                                <Label className="text-[9px] font-black uppercase text-slate-400 flex items-center gap-1">
                                  <LinkIcon className="h-2 w-2" /> URL de Redirection
                                </Label>
                                <Input 
                                  value={btn.url}
                                  onChange={(e) => updatePaymentButton(btn.id, 'url', e.target.value)}
                                  className="h-9 rounded-lg border-white bg-white font-bold text-xs"
                                />
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                      <Button 
                        variant="outline" 
                        onClick={addPaymentButton}
                        className="w-full rounded-xl h-12 border-dashed border-slate-200 text-slate-400 hover:text-sky-500 hover:border-sky-500 hover:bg-sky-50 transition-all font-bold"
                      >
                        <Plus className="mr-2 h-4 w-4" /> Ajouter un bouton de paiement
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      <style jsx global>{`
        .cyberpunk-clip {
          clip-path: polygon(0 0, 95% 0, 100% 5%, 100% 100%, 5% 100%, 0 95%);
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
