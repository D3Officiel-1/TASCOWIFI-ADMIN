'use client';

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  Palette, 
  Layout, 
  Eye, 
  Code, 
  Download, 
  Copy, 
  Zap,
  Smartphone,
  Monitor, 
  RefreshCw,
  Image as ImageIcon,
  Type,
  Check,
  Banknote,
  Clock
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

export default function PortalEditorPage() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('design');
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');

  // État de personnalisation
  const [brandName, setBrandName] = useState('TASCOWIFI');
  const [primaryColor, setPrimaryColor] = useState('#0ea5e9');
  const [welcomeMessage, setWelcomeMessage] = useState('Accès Internet Gratuit');
  const [buttonText, setButtonText] = useState('Se Connecter');
  const [logoUrl, setLogoUrl] = useState('https://i.postimg.cc/MH10bCsH/tascowifi.png');
  const [planName, setPlanName] = useState('1 Heure');
  const [planPrice, setPlanPrice] = useState('100 FCFA');

  const captivePortalHtml = useMemo(() => {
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
            background: #f8fafc; 
            display: flex; 
            align-items: center; 
            justify-content: center; 
            min-height: 100vh;
        }
        .card {
            background: white;
            padding: 40px;
            border-radius: 24px;
            box-shadow: 0 10px 25px -5px rgba(0,0,0,0.1);
            width: 100%;
            max-width: 360px;
            text-align: center;
        }
        .logo { width: 80px; margin-bottom: 20px; }
        h1 { font-size: 24px; font-weight: 800; color: #0f172a; margin: 0 0 10px; }
        p { color: #64748b; font-size: 14px; margin-bottom: 20px; }
        .plan-box {
            background: #f1f5f9;
            padding: 15px;
            border-radius: 16px;
            margin-bottom: 25px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            border: 1px solid #e2e8f0;
        }
        .plan-label { font-size: 12px; font-weight: 700; color: #64748b; text-transform: uppercase; }
        .plan-value { font-size: 16px; font-weight: 800; color: var(--primary); }
        .btn {
            background: var(--primary);
            color: white;
            border: none;
            padding: 14px 24px;
            border-radius: 12px;
            font-weight: 700;
            width: 100%;
            cursor: pointer;
            transition: opacity 0.2s;
        }
        .btn:hover { opacity: 0.9; }
        .footer { margin-top: 20px; font-size: 10px; color: #94a3b8; text-transform: uppercase; letter-spacing: 1px; }
    </style>
</head>
<body>
    <div class="card">
        <img src="${logoUrl}" alt="Logo" class="logo">
        <h1>${brandName}</h1>
        <p>${welcomeMessage}</p>
        
        <div class="plan-box">
            <span class="plan-label">${planName}</span>
            <span class="plan-value">${planPrice}</span>
        </div>

        <form action="$PORTAL_ACTION$" method="post">
            <input type="hidden" name="auth_user" value="guest">
            <input type="hidden" name="auth_pass" value="guest">
            <input type="hidden" name="redirurl" value="$PORTAL_REDIRURL$">
            <button type="submit" class="btn">${buttonText}</button>
        </form>
        <div class="footer">Powered by TASCOWIFI</div>
    </div>
</body>
</html>`;
  }, [brandName, primaryColor, welcomeMessage, buttonText, logoUrl, planName, planPrice]);

  const copyCode = () => {
    navigator.clipboard.writeText(captivePortalHtml);
    toast({
      title: "Copié !",
      description: "Le code HTML a été copié dans le presse-papier.",
    });
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight">
            Éditeur de <span className="text-sky-500">Portail</span>
          </h1>
          <p className="text-slate-500 font-medium mt-1">
            Personnalisez votre page de connexion pour pfSense, MikroTik ou OpenWRT.
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <Button variant="outline" className="rounded-2xl h-12 border-slate-100 font-bold" onClick={() => {
            setBrandName('TASCOWIFI');
            setPrimaryColor('#0ea5e9');
            setWelcomeMessage('Accès Internet Gratuit');
            setButtonText('Se Connecter');
            setPlanName('1 Heure');
            setPlanPrice('100 FCFA');
          }}>
            <RefreshCw className="mr-2 h-4 w-4" /> Réinitialiser
          </Button>
          <Button className="rounded-2xl h-12 bg-sky-500 hover:bg-sky-600 text-white font-bold" onClick={copyCode}>
            <Download className="mr-2 h-4 w-4" /> Exporter le Code
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Panneau de configuration */}
        <div className="lg:col-span-4 space-y-6">
          <Card className="border-none shadow-sm rounded-[32px] overflow-hidden bg-white">
            <CardHeader className="p-8 border-b border-slate-50">
              <CardTitle className="flex items-center gap-3 text-xl font-black">
                <Palette className="h-6 w-6 text-sky-500" />
                Configuration
              </CardTitle>
              <CardDescription>Ajustez le style de votre portail.</CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
                    <Layout className="h-3 w-3" /> Nom de l'Entreprise
                  </Label>
                  <Input 
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    className="rounded-xl border-slate-100 font-bold"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
                    <Palette className="h-3 w-3" /> Couleur Principale
                  </Label>
                  <div className="flex gap-2">
                    <Input 
                      type="color"
                      value={primaryColor}
                      onChange={(e) => setPrimaryColor(e.target.value)}
                      className="w-12 h-10 p-1 rounded-lg border-none cursor-pointer"
                    />
                    <Input 
                      value={primaryColor}
                      onChange={(e) => setPrimaryColor(e.target.value)}
                      className="rounded-xl border-slate-100 font-mono font-bold"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
                    <ImageIcon className="h-3 w-3" /> URL du Logo
                  </Label>
                  <Input 
                    value={logoUrl}
                    onChange={(e) => setLogoUrl(e.target.value)}
                    className="rounded-xl border-slate-100 font-bold"
                  />
                </div>

                <Separator className="bg-slate-50" />

                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
                    <Type className="h-3 w-3" /> Message de Bienvenue
                  </Label>
                  <Input 
                    value={welcomeMessage}
                    onChange={(e) => setWelcomeMessage(e.target.value)}
                    className="rounded-xl border-slate-100 font-bold"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
                      <Clock className="h-3 w-3" /> Forfait
                    </Label>
                    <Input 
                      value={planName}
                      onChange={(e) => setPlanName(e.target.value)}
                      placeholder="Ex: 1 Heure"
                      className="rounded-xl border-slate-100 font-bold"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
                      <Banknote className="h-3 w-3" /> Prix
                    </Label>
                    <Input 
                      value={planPrice}
                      onChange={(e) => setPlanPrice(e.target.value)}
                      placeholder="Ex: 100 FCFA"
                      className="rounded-xl border-slate-100 font-bold"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
                    <Zap className="h-3 w-3" /> Texte du Bouton
                  </Label>
                  <Input 
                    value={buttonText}
                    onChange={(e) => setButtonText(e.target.value)}
                    className="rounded-xl border-slate-100 font-bold"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Prévisualisation et Code */}
        <div className="lg:col-span-8">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <div className="flex items-center justify-between">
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
                  >
                    <Monitor className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant={viewMode === 'mobile' ? 'secondary' : 'ghost'} 
                    size="icon"
                    onClick={() => setViewMode('mobile')}
                    className="h-8 w-8 rounded-lg"
                  >
                    <Smartphone className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </div>

            <TabsContent value="design" className="mt-0">
              <div className={cn(
                "mx-auto transition-all duration-500 border-[12px] border-slate-900 rounded-[48px] overflow-hidden bg-slate-100 shadow-2xl",
                viewMode === 'mobile' ? "max-w-[340px] aspect-[9/19]" : "w-full aspect-video"
              )}>
                <div className="w-full h-full bg-[#f8fafc] flex items-center justify-center p-8 overflow-y-auto">
                  <div className="bg-white p-10 rounded-[32px] shadow-xl w-full max-w-[320px] text-center border border-slate-100">
                    <img src={logoUrl} alt="Logo Preview" className="w-20 mx-auto mb-6" />
                    <h2 className="text-2xl font-black text-slate-900 mb-2">{brandName}</h2>
                    <p className="text-slate-400 font-medium mb-6 text-sm">{welcomeMessage}</p>
                    
                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 mb-8 flex justify-between items-center">
                        <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">{planName}</span>
                        <span className="text-sm font-black text-sky-500">{planPrice}</span>
                    </div>

                    <Button 
                      className="w-full h-14 rounded-2xl font-black text-white shadow-lg shadow-sky-500/20"
                      style={{ backgroundColor: primaryColor }}
                    >
                      {buttonText}
                    </Button>
                    <div className="mt-6 text-[10px] font-black text-slate-300 uppercase tracking-widest">
                      Powered by TASCOWIFI
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="code" className="mt-0">
              <Card className="border-none shadow-sm rounded-[32px] overflow-hidden bg-slate-900">
                <div className="p-4 border-b border-slate-800 flex items-center justify-between">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">index.html (pfsense-ready)</span>
                  <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white" onClick={copyCode}>
                    <Copy className="h-4 w-4 mr-2" /> Copier
                  </Button>
                </div>
                <pre className="p-8 text-xs font-mono text-emerald-400 overflow-x-auto leading-relaxed max-h-[600px]">
                  {captivePortalHtml}
                </pre>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
