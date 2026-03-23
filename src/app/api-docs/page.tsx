'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, 
  Code, 
  Shield, 
  Globe, 
  Terminal, 
  Copy, 
  Zap, 
  Info,
  Server,
  Layout,
  Play,
  RefreshCw,
  Search
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

export default function ApiDocsPage() {
  const { toast } = useToast();
  const [testCode, setTestCode] = useState('');
  const [testResult, setTestResult] = useState<any>(null);
  const [isTesting, setIsTesting] = useState(false);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copié !",
      description: "Le texte a été copié dans le presse-papier.",
    });
  };

  const handleTestApi = async () => {
    if (!testCode) {
      toast({
        variant: "destructive",
        title: "Code requis",
        description: "Veuillez entrer un code voucher à tester.",
      });
      return;
    }

    setIsTesting(true);
    setTestResult(null);

    try {
      const response = await fetch('/api/vouchers/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: testCode })
      });
      const data = await response.json();
      setTestResult(data);
    } catch (error: any) {
      setTestResult({ error: "Erreur de connexion", details: error.message });
    } finally {
      setIsTesting(false);
    }
  };

  const htmlExample = `<!DOCTYPE html>
<html>
<head>
    <title>Test TASCOWIFI</title>
</head>
<body>
    <input type="text" id="voucherCode" placeholder="Code Voucher">
    <button onclick="verifyVoucher()">Vérifier</button>
    <div id="result"></div>

    <script>
        async function verifyVoucher() {
            const code = document.getElementById('voucherCode').value;
            const response = await fetch('https://tascowifi.app/api/vouchers/verify', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ code: code })
            });
            const data = await response.json();
            document.getElementById('result').innerText = JSON.stringify(data, null, 2);
        }
    </script>
</body>
</html>`;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto space-y-8 pb-12"
    >
      <div className="flex items-center gap-4">
        <div className="p-3 bg-sky-500 rounded-2xl shadow-lg shadow-sky-500/20">
          <Server className="h-8 w-8 text-white" />
        </div>
        <div>
          <h1 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight">
            Documentation <span className="text-sky-500">API</span>
          </h1>
          <p className="text-slate-500 font-medium mt-1">
            Guide d'intégration pour portails captifs et systèmes tiers.
          </p>
        </div>
      </div>

      {/* WIDGET DE TEST EN TEMPS RÉEL */}
      <Card className="border-none shadow-xl rounded-[40px] overflow-hidden bg-white border border-sky-100/50">
        <CardHeader className="p-8 bg-slate-900 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500/10 rounded-full blur-[80px] -mr-32 -mt-32" />
          <CardTitle className="flex items-center gap-3 text-xl font-black relative z-10">
            <Zap className="h-6 w-6 text-sky-400" />
            Testeur d'API en Direct
          </CardTitle>
          <CardDescription className="text-slate-400 font-bold uppercase tracking-widest text-[10px] relative z-10">
            Simulez une requête de vérification en temps réel
          </CardDescription>
        </CardHeader>
        <CardContent className="p-8 space-y-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              <Input 
                placeholder="Entrez un code voucher (ex: TW-ABCD12)"
                value={testCode}
                onChange={(e) => setTestCode(e.target.value)}
                className="h-14 pl-12 rounded-2xl border-slate-100 bg-slate-50/50 font-bold focus-visible:ring-sky-500/20"
                onKeyDown={(e) => e.key === 'Enter' && handleTestApi()}
              />
            </div>
            <Button 
              onClick={handleTestApi}
              disabled={isTesting}
              className="h-14 px-8 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-black shadow-lg shadow-sky-500/20 active:scale-95 transition-all"
            >
              {isTesting ? (
                <RefreshCw className="h-5 w-5 animate-spin" />
              ) : (
                <>
                  <Play className="h-4 w-4 mr-2" /> TESTER L'API
                </>
              )}
            </Button>
          </div>

          <AnimatePresence>
            {testResult && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-3"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Réponse du Serveur</h3>
                  <Badge className={cn(
                    "rounded-lg font-black text-[9px]",
                    testResult.valid ? "bg-emerald-50 text-emerald-600 border-emerald-100" : "bg-destructive/5 text-destructive border-destructive/10"
                  )}>
                    {testResult.valid ? "200 OK" : testResult.error ? "ERREUR" : "RÉSULTAT"}
                  </Badge>
                </div>
                <div className="relative group">
                  <pre className="p-6 bg-slate-900 rounded-[28px] text-xs font-mono text-sky-400 border border-slate-800 overflow-x-auto leading-relaxed shadow-inner">
                    {JSON.stringify(testResult, null, 2)}
                  </pre>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => copyToClipboard(JSON.stringify(testResult, null, 2))} 
                    className="absolute top-4 right-4 text-slate-500 hover:text-white"
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>

      <Card className="border-none shadow-sm rounded-[32px] overflow-hidden bg-white">
        <CardHeader className="p-8 border-b border-slate-50">
          <CardTitle className="flex items-center gap-3 text-xl font-black">
            <Globe className="h-6 w-6 text-sky-500" />
            Vérification de Voucher
          </CardTitle>
          <CardDescription className="font-medium">Validez les codes d'accès WiFi en temps réel.</CardDescription>
        </CardHeader>
        <CardContent className="p-8 space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-slate-900 rounded-2xl text-white font-mono text-sm overflow-x-auto">
              <span className="flex items-center gap-3">
                <Badge className="bg-sky-500 hover:bg-sky-500 text-white border-none font-black px-2 py-0.5">POST</Badge>
                <code className="text-sky-300">https://tascowifi.app/api/vouchers/verify</code>
              </span>
              <Button variant="ghost" size="icon" onClick={() => copyToClipboard('https://tascowifi.app/api/vouchers/verify')} className="text-slate-400 hover:text-white">
                <Copy className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-black text-slate-900 flex items-center gap-2 uppercase tracking-widest">
                <Terminal className="h-4 w-4 text-sky-500" /> Payload de la Requête
              </h3>
              <div className="relative group">
                <pre className="p-4 bg-slate-50 rounded-2xl text-xs font-mono text-slate-600 border border-slate-100">
{`{
  "code": "TW-ABCD12"
}`}
                </pre>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => copyToClipboard('{\n  "code": "TW-ABCD12"\n}')} 
                  className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Copy className="h-3 w-3" />
                </Button>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Réponse (Succès)</h3>
              <pre className="p-4 bg-emerald-50 rounded-2xl text-xs font-mono text-emerald-700 border border-emerald-100">
{`{
  "valid": true,
  "plan": "1 Heure",
  "price": "100 FCFA",
  "createdAt": "2023-10-27T10:00:00Z"
}`}
              </pre>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-none shadow-sm rounded-[32px] overflow-hidden bg-white">
        <CardHeader className="p-8 border-b border-slate-50">
          <CardTitle className="flex items-center gap-3 text-xl font-black">
            <Layout className="h-6 w-6 text-sky-500" />
            Exemple d'Intégration HTML/JS
          </CardTitle>
          <CardDescription className="font-medium">Testez la vérification directement dans une page Web.</CardDescription>
        </CardHeader>
        <CardContent className="p-8 space-y-4">
          <p className="text-sm text-slate-500 font-medium">
            Copiez ce code dans un fichier <code className="text-sky-500 font-bold">test.html</code> pour simuler un formulaire de connexion :
          </p>
          <div className="relative group">
            <pre className="p-6 bg-slate-900 rounded-2xl text-xs font-mono text-emerald-400 border border-slate-800 overflow-x-auto leading-relaxed">
{htmlExample}
            </pre>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => copyToClipboard(htmlExample)} 
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <Copy className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="border-none shadow-sm rounded-[32px] overflow-hidden bg-white">
        <CardHeader className="p-8 border-b border-slate-50">
          <CardTitle className="flex items-center gap-3 text-xl font-black">
            <Shield className="h-6 w-6 text-sky-500" />
            Authentification & Clés API
          </CardTitle>
          <CardDescription className="font-medium">Utilisation des clés générées par Zone.</CardDescription>
        </CardHeader>
        <CardContent className="p-8 space-y-6">
          <div className="space-y-4 text-slate-600 text-sm leading-relaxed">
            <p className="font-medium">
              Chaque <span className="text-sky-500 font-bold">Zone</span> dispose d'une clé API unique. Bien que l'endpoint de vérification actuel ne l'exige pas encore strictement, il est recommandé de l'inclure dans vos en-têtes pour préparer les futures mises à jour de sécurité.
            </p>
            
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase text-slate-400">En-tête Recommandé</span>
                <Badge variant="outline" className="border-slate-200 text-[10px]">Header</Badge>
              </div>
              <div className="flex items-center justify-between font-mono text-xs">
                <code className="text-slate-900 font-bold">X-Zone-API-Key</code>
                <code className="text-sky-500 font-black">VOTRE_CLE_API</code>
              </div>
            </div>

            <div className="p-4 bg-sky-50 border border-sky-100 rounded-2xl text-sky-800 flex gap-3 italic text-xs">
              <Info className="h-5 w-5 shrink-0 text-sky-500" />
              <p>
                Vous pouvez trouver et configurer vos clés API directement dans la section <strong>"Zones"</strong> de votre console d'administration.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-none shadow-sm rounded-[32px] overflow-hidden bg-white">
        <CardHeader className="p-8 border-b border-slate-50">
          <CardTitle className="flex items-center gap-3 text-xl font-black">
            <Code className="h-6 w-6 text-sky-500" />
            Exemple d'Intégration cURL
          </CardTitle>
          <CardDescription className="font-medium">Testez rapidement votre intégration.</CardDescription>
        </CardHeader>
        <CardContent className="p-8">
          <div className="relative group">
            <pre className="p-6 bg-slate-900 rounded-2xl text-xs font-mono text-sky-400 border border-slate-800 overflow-x-auto whitespace-pre leading-loose">
{`curl -X POST https://tascowifi.app/api/vouchers/verify \\
  -H "Content-Type: application/json" \\
  -H "X-Zone-API-Key: CLÉ_DE_VOTRE_ZONE" \\
  -d '{"code": "VOTRE_CODE_VOUCHER"}'`}
            </pre>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => copyToClipboard('curl -X POST https://tascowifi.app/api/vouchers/verify \\\n  -H "Content-Type: application/json" \\\n  -H "X-Zone-API-Key: CLÉ_DE_VOTRE_ZONE" \\\n  -d \'{"code": "VOTRE_CODE_VOUCHER"}\'')} 
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <Copy className="h-4 w-4" />
            </Button>
          </div>
          <div className="mt-4 flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-xl border border-slate-100">
            <Zap className="h-4 w-4 text-sky-500" />
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Temps de réponse moyen : &lt; 200ms</span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
