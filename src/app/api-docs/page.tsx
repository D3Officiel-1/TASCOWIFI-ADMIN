'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, 
  Code, 
  Shield, 
  Globe, 
  Terminal, 
  Copy, 
  Download,
  Zap, 
  Info,
  Server,
  Layout,
  Play,
  RefreshCw,
  Search,
  AlertCircle,
  Cpu,
  Coffee
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export default function ApiDocsPage() {
  const { toast } = useToast();
  const [testCode, setTestCode] = useState('');
  const [testResult, setTestResult] = useState<any>(null);
  const [isTesting, setIsTesting] = useState(false);
  const [baseUrl, setBaseUrl] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setBaseUrl(window.location.origin);
    }
  }, []);

  const apiEndpoint = `${baseUrl}/api/vouchers/verify`;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copié !",
      description: "Le code a été copié dans le presse-papier.",
    });
  };

  const downloadToFile = (content: string, filename: string) => {
    const element = document.createElement("a");
    const file = new Blob([content], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = filename;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    toast({
      title: "Téléchargé !",
      description: `Le fichier ${filename} a été enregistré.`,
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
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ code: testCode })
      });
      
      const data = await response.json();
      setTestResult(data);
      
      if (response.ok && data.valid) {
        toast({
          title: "Succès !",
          description: "Le voucher est valide et actif.",
        });
      } else if (!response.ok) {
        toast({
          variant: "destructive",
          title: "Erreur",
          description: data.error || "Une erreur est survenue lors du test.",
        });
      } else if (data.message) {
        toast({
          variant: "destructive",
          title: "Code Invalide",
          description: data.message,
        });
      }
    } catch (error: any) {
      setTestResult({ 
        valid: false, 
        error: "Erreur de connexion", 
        details: "Impossible de contacter l'API. Cela peut être dû au fait que l'environnement de développement est privé ou à une erreur CORS.",
        message: error.message 
      });
      toast({
        variant: "destructive",
        title: "Erreur réseau",
        description: "Vérifiez la console du navigateur pour plus de détails.",
      });
    } finally {
      setIsTesting(false);
    }
  };

  const examples = {
    html: `<!-- Formulaire de vérification TASCOWIFI -->
<div style="font-family: sans-serif; max-width: 400px; margin: 20px auto; padding: 20px; border: 1px solid #eee; border-radius: 10px; background: white; box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);">
  <h3 style="margin-top:0; color: #0ea5e9;">Vérifier mon Voucher</h3>
  <form id="voucherVerifyForm">
    <input type="text" id="vCode" placeholder="Code Voucher (ex: TW-ABCD12)" required style="width:100%; padding:12px; margin-bottom:12px; border:1px solid #ddd; border-radius:8px; box-sizing: border-box; font-weight: bold;">
    <button type="submit" style="width:100%; padding:12px; background:#0ea5e9; color:white; border:none; border-radius:8px; cursor:pointer; font-weight: bold;">Vérifier le Code</button>
  </form>
  <div id="result" style="margin-top:15px; font-size:13px; padding:12px; border-radius:8px; display:none; line-height: 1.5;"></div>
</div>

<script>
  document.getElementById('voucherVerifyForm').onsubmit = async (e) => {
    e.preventDefault();
    const code = document.getElementById('vCode').value;
    const resultDiv = document.getElementById('result');
    
    resultDiv.style.display = 'block';
    resultDiv.style.background = '#f8fafc';
    resultDiv.style.color = '#64748b';
    resultDiv.innerHTML = '<i>⏳ Vérification en cours...</i>';
    
    try {
      // Note: L'URL doit être accessible publiquement pour fonctionner depuis un fichier local
      const response = await fetch('${apiEndpoint}', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        mode: 'cors',
        body: JSON.stringify({ code: code })
      });
      
      const data = await response.json();
      
      if (data.valid) {
        resultDiv.style.background = '#f0fdf4';
        resultDiv.style.color = '#166534';
        resultDiv.innerHTML = '<b>✅ Code Valide !</b><br>Forfait : ' + data.plan + '<br>Prix : ' + data.price;
      } else {
        resultDiv.style.background = '#fef2f2';
        resultDiv.style.color = '#991b1b';
        resultDiv.innerHTML = '<b>❌ Erreur :</b> ' + (data.error || data.message || 'Code invalide');
      }
    } catch (err) {
      console.error('Erreur de fetch:', err);
      resultDiv.style.background = '#fff7ed';
      resultDiv.style.color = '#9a3412';
      resultDiv.innerHTML = '<b>⚠️ Problème de connexion :</b><br>' + err.message + '<br><small>Assurez-vous que le serveur est accessible publiquement.</small>';
    }
  };
</script>`,

    javascript: `// Utilisation avec Fetch API moderne
async function verifyVoucher(code) {
  const url = '${apiEndpoint}';
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      mode: 'cors',
      body: JSON.stringify({ code: code })
    });
    const data = await response.json();
    console.log('Résultat:', data);
    return data;
  } catch (error) {
    console.error('Erreur réseau:', error.message);
  }
}`,

    nodejs: `const fetch = require('node-fetch');

async function verifyVoucher(code) {
  const url = '${apiEndpoint}';
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({ code: code })
    });
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error('Erreur:', error.message);
  }
}`,

    python: `import requests
import json

url = "${apiEndpoint}"
payload = {"code": "VOTRE-CODE"}
headers = {"Content-Type": "application/json"}

try:
    response = requests.post(url, data=json.dumps(payload), headers=headers)
    print(response.json())
except Exception as e:
    print(f"Erreur: {e}")`,

    php: `<?php
$url = "${apiEndpoint}";
$data = array("code" => "VOTRE-CODE");
$payload = json_encode($data);

$ch = curl_init($url);
curl_setopt($ch, CURLOPT_POSTFIELDS, $payload);
curl_setopt($ch, CURLOPT_HTTPHEADER, array('Content-Type:application/json'));
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);

$result = curl_exec($ch);
if(curl_errno($ch)) {
    echo 'Erreur :' . curl_error($ch);
} else {
    echo $result;
}
curl_close($ch);
?>`,

    curl: `curl -X POST ${apiEndpoint} \\
  -H "Content-Type: application/json" \\
  -d '{"code": "VOTRE-CODE"}'`
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto space-y-8 pb-12"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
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
        
        <Link href="/dashboard">
          <Button variant="outline" className="rounded-xl font-bold border-slate-200">
            Retour au Dashboard
          </Button>
        </Link>
      </div>

      <div className="p-4 bg-amber-50 border border-amber-100 rounded-2xl flex gap-3 text-amber-800 text-sm">
        <AlertCircle className="h-5 w-5 shrink-0 text-amber-500" />
        <p className="font-medium">
          <strong>Note de Déploiement :</strong> L'API est configurée avec des en-têtes CORS permissifs. Cependant, votre URL actuelle est privée. Pour une utilisation réelle en production, le domaine doit être public.
        </p>
      </div>

      {/* Testeur d'API */}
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
                    {testResult.valid ? "200 OK" : "INFO/ERREUR"}
                  </Badge>
                </div>
                <div className="relative group">
                  <pre className="p-6 bg-slate-900 rounded-[28px] text-xs font-mono text-sky-400 border border-slate-800 overflow-x-auto leading-relaxed shadow-inner">
                    {JSON.stringify(testResult, null, 2)}
                  </pre>
                  <div className="absolute top-4 right-4 flex gap-2">
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => copyToClipboard(JSON.stringify(testResult, null, 2))} 
                      className="text-slate-500 hover:text-white"
                      title="Copier"
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => downloadToFile(JSON.stringify(testResult, null, 2), "api-response.json")} 
                      className="text-slate-500 hover:text-white"
                      title="Télécharger"
                    >
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>

      {/* Onglets d'Intégration */}
      <Card className="border-none shadow-sm rounded-[32px] overflow-hidden bg-white">
        <CardHeader className="p-8 border-b border-slate-50">
          <CardTitle className="flex items-center gap-3 text-xl font-black">
            <Code className="h-6 w-6 text-sky-500" />
            Exemples d'Intégration Multi-langages
          </CardTitle>
          <CardDescription className="font-medium">Implémentez la vérification dans votre langage préféré.</CardDescription>
        </CardHeader>
        <CardContent className="p-8">
          <Tabs defaultValue="html" className="w-full">
            <TabsList className="grid grid-cols-3 md:grid-cols-6 h-auto p-1 bg-slate-50 rounded-2xl mb-6">
              <TabsTrigger value="html" className="rounded-xl font-bold py-2.5 data-[state=active]:bg-white data-[state=active]:shadow-sm">HTML</TabsTrigger>
              <TabsTrigger value="javascript" className="rounded-xl font-bold py-2.5 data-[state=active]:bg-white data-[state=active]:shadow-sm">JS (Fetch)</TabsTrigger>
              <TabsTrigger value="nodejs" className="rounded-xl font-bold py-2.5 data-[state=active]:bg-white data-[state=active]:shadow-sm">Node.js</TabsTrigger>
              <TabsTrigger value="python" className="rounded-xl font-bold py-2.5 data-[state=active]:bg-white data-[state=active]:shadow-sm">Python</TabsTrigger>
              <TabsTrigger value="php" className="rounded-xl font-bold py-2.5 data-[state=active]:bg-white data-[state=active]:shadow-sm">PHP</TabsTrigger>
              <TabsTrigger value="curl" className="rounded-xl font-bold py-2.5 data-[state=active]:bg-white data-[state=active]:shadow-sm">cURL</TabsTrigger>
            </TabsList>

            <AnimatePresence mode="wait">
              {Object.entries(examples).map(([key, code]) => (
                <TabsContent key={key} value={key} className="mt-0 focus-visible:ring-0">
                  <div className="relative group">
                    <pre className="p-6 bg-slate-900 rounded-[24px] text-xs font-mono text-sky-300 border border-slate-800 overflow-x-auto leading-relaxed shadow-inner min-h-[200px]">
                      {code}
                    </pre>
                    <div className="absolute top-4 right-4 flex gap-2">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => copyToClipboard(code)} 
                        className="text-slate-500 hover:text-white"
                        title="Copier"
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => downloadToFile(code, `integration-example.${key === 'curl' ? 'sh' : key === 'nodejs' || key === 'javascript' ? 'js' : key}`)} 
                        className="text-slate-500 hover:text-white"
                        title="Télécharger"
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="absolute bottom-4 right-4 text-[9px] font-black text-slate-600 uppercase tracking-widest opacity-50">
                      {key.toUpperCase()} Example
                    </div>
                  </div>
                </TabsContent>
              ))}
            </AnimatePresence>
          </Tabs>
        </CardContent>
      </Card>

      <Card className="border-none shadow-sm rounded-[32px] overflow-hidden bg-white">
        <CardHeader className="p-8 border-b border-slate-50">
          <CardTitle className="flex items-center gap-3 text-xl font-black">
            <Layout className="h-6 w-6 text-sky-500" />
            Structure de la Réponse
          </CardTitle>
          <CardDescription className="font-medium">Détails des champs renvoyés par l'API.</CardDescription>
        </CardHeader>
        <CardContent className="p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                <Badge className="bg-emerald-50 text-emerald-600 border-none font-black text-[9px]">200 OK</Badge> Succès
              </h3>
              <pre className="p-4 bg-emerald-50 rounded-2xl text-[11px] font-mono text-emerald-700 border border-emerald-100">
{`{
  "valid": true,
  "plan": "1 Heure",
  "price": "100 FCFA",
  "user": "CLIENT",
  "createdAt": "2023-10-27T..."
}`}
              </pre>
            </div>
            <div className="space-y-4">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                <Badge className="bg-destructive/5 text-destructive border-none font-black text-[9px]">200 / 404</Badge> Info / Erreur
              </h3>
              <pre className="p-4 bg-red-50 rounded-2xl text-[11px] font-mono text-red-700 border border-red-100">
{`{
  "valid": false,
  "error": "Voucher inexistant"
  // OU
  "message": "Ce code est déjà utilisé ou expiré"
}`}
              </pre>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
