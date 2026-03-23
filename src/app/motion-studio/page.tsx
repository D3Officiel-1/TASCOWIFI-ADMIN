'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Square, 
  Circle, 
  Type, 
  Trash2, 
  Play, 
  Save, 
  Layers, 
  Palette, 
  Move,
  RotateCw,
  Zap,
  ArrowLeft,
  MousePointer2
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

type ElementType = 'square' | 'circle' | 'text';
type AnimationType = 'float' | 'pulse' | 'rotate' | 'slide' | 'none';

interface MotionElement {
  id: string;
  type: ElementType;
  x: number;
  y: number;
  size: number;
  color: string;
  text?: string;
  animation: AnimationType;
  duration: number;
  opacity: number;
}

export default function MotionStudioPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [elements, setElements] = useState<MotionElement[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const addElement = (type: ElementType) => {
    const newElement: MotionElement = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      x: 50,
      y: 50,
      size: type === 'text' ? 24 : 100,
      color: '#0ea5e9',
      text: type === 'text' ? 'Votre Texte' : undefined,
      animation: 'float',
      duration: 3,
      opacity: 0.8,
    };
    setElements([...elements, newElement]);
    setSelectedId(newElement.id);
  };

  const removeElement = (id: string) => {
    setElements(elements.filter(el => el.id !== id));
    if (selectedId === id) setSelectedId(null);
  };

  const updateElement = (id: string, updates: Partial<MotionElement>) => {
    setElements(elements.map(el => el.id === id ? { ...el, ...updates } : el));
  };

  const selectedElement = elements.find(el => el.id === selectedId);

  const getAnimationProps = (el: MotionElement) => {
    switch (el.animation) {
      case 'float':
        return {
          animate: { y: [0, -20, 0] },
          transition: { duration: el.duration, repeat: Infinity, ease: "easeInOut" }
        };
      case 'pulse':
        return {
          animate: { scale: [1, 1.1, 1] },
          transition: { duration: el.duration, repeat: Infinity, ease: "easeInOut" }
        };
      case 'rotate':
        return {
          animate: { rotate: [0, 360] },
          transition: { duration: el.duration, repeat: Infinity, ease: "linear" }
        };
      case 'slide':
        return {
          animate: { x: [-10, 10, -10] },
          transition: { duration: el.duration, repeat: Infinity, ease: "easeInOut" }
        };
      default:
        return {};
    }
  };

  return (
    <div className="max-w-[1600px] mx-auto space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => router.back()} className="rounded-full">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">Studio <span className="text-sky-500">Motion</span></h1>
            <p className="text-slate-500 font-medium text-sm">Créez des arrière-plans animés sans IA pour votre portail.</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <Button variant="outline" className="rounded-2xl border-slate-100 font-bold" onClick={() => setElements([])}>
            Effacer Tout
          </Button>
          <Button 
            className="rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-bold"
            onClick={() => {
              toast({ title: "Sauvegardé", description: "L'animation a été enregistrée pour votre portail." });
              router.push('/portal-editor');
            }}
          >
            <Save className="mr-2 h-4 w-4" /> Appliquer au Portail
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-200px)]">
        {/* Barre d'outils Gauche */}
        <div className="lg:col-span-1 flex lg:flex-col gap-3">
          <Button 
            variant="outline" 
            className="flex-1 lg:flex-none aspect-square rounded-2xl flex flex-col gap-1 border-slate-100 hover:border-sky-500 hover:text-sky-500"
            onClick={() => addElement('square')}
          >
            <Square className="h-5 w-5" />
            <span className="text-[10px] font-black uppercase">Carré</span>
          </Button>
          <Button 
            variant="outline" 
            className="flex-1 lg:flex-none aspect-square rounded-2xl flex flex-col gap-1 border-slate-100 hover:border-sky-500 hover:text-sky-500"
            onClick={() => addElement('circle')}
          >
            <Circle className="h-5 w-5" />
            <span className="text-[10px] font-black uppercase">Cercle</span>
          </Button>
          <Button 
            variant="outline" 
            className="flex-1 lg:flex-none aspect-square rounded-2xl flex flex-col gap-1 border-slate-100 hover:border-sky-500 hover:text-sky-500"
            onClick={() => addElement('text')}
          >
            <Type className="h-5 w-5" />
            <span className="text-[10px] font-black uppercase">Texte</span>
          </Button>
        </div>

        {/* Canevas Central */}
        <div className="lg:col-span-7 relative bg-slate-900 rounded-[40px] shadow-inner overflow-hidden border border-slate-800 flex items-center justify-center">
          <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
          
          <div className="w-full h-full relative" onClick={() => setSelectedId(null)}>
            {elements.map((el) => (
              <motion.div
                key={el.id}
                drag
                dragMomentum={false}
                onDragEnd={(_, info) => {
                  // Calcul simple de position relative
                  const rect = document.getElementById('motion-canvas')?.getBoundingClientRect();
                  if (rect) {
                    const newX = ((el.x / 100 * rect.width) + info.offset.x) / rect.width * 100;
                    const newY = ((el.y / 100 * rect.height) + info.offset.y) / rect.height * 100;
                    updateElement(el.id, { x: newX, y: newY });
                  }
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedId(el.id);
                }}
                className={cn(
                  "absolute cursor-grab active:cursor-grabbing",
                  selectedId === el.id && "ring-2 ring-sky-500 ring-offset-4 ring-offset-slate-900 rounded-sm"
                )}
                style={{
                  left: `${el.x}%`,
                  top: `${el.y}%`,
                  transform: 'translate(-50%, -50%)',
                  opacity: el.opacity,
                }}
                {...getAnimationProps(el)}
              >
                {el.type === 'square' && (
                  <div style={{ width: el.size, height: el.size, backgroundColor: el.color }} className="rounded-lg shadow-2xl" />
                )}
                {el.type === 'circle' && (
                  <div style={{ width: el.size, height: el.size, backgroundColor: el.color }} className="rounded-full shadow-2xl" />
                )}
                {el.type === 'text' && (
                  <div style={{ fontSize: el.size, color: el.color }} className="font-black whitespace-nowrap drop-shadow-lg">
                    {el.text}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
          
          <div className="absolute bottom-6 left-6 text-[10px] font-black text-slate-500 uppercase tracking-widest bg-slate-800/50 backdrop-blur-md px-4 py-2 rounded-full border border-slate-700/50">
            Aperçu Interactif
          </div>
        </div>

        {/* Propriétés Droite */}
        <div className="lg:col-span-4 h-full overflow-y-auto pr-2">
          <Card className="border-none shadow-none bg-white rounded-[32px] h-full">
            <CardHeader className="p-8 border-b border-slate-50">
              <CardTitle className="text-xl font-black flex items-center gap-2">
                <Zap className="h-5 w-5 text-sky-500" /> Propriétés
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              {selectedElement ? (
                <div className="space-y-8">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase text-slate-400">Élément : {selectedElement.type}</span>
                    <Button variant="ghost" size="icon" onClick={() => removeElement(selectedElement.id)} className="text-destructive hover:bg-destructive/5 rounded-xl">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>

                  {selectedElement.type === 'text' && (
                    <div className="space-y-3">
                      <Label className="text-xs font-bold uppercase tracking-widest">Contenu du Texte</Label>
                      <Input 
                        value={selectedElement.text}
                        onChange={(e) => updateElement(selectedElement.id, { text: e.target.value })}
                        className="rounded-xl border-slate-100 font-bold"
                      />
                    </div>
                  )}

                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest">Couleur</Label>
                    <div className="flex gap-3">
                      <Input 
                        type="color" 
                        value={selectedElement.color}
                        onChange={(e) => updateElement(selectedElement.id, { color: e.target.value })}
                        className="w-12 h-12 p-1 rounded-xl cursor-pointer border-none"
                      />
                      <Input 
                        value={selectedElement.color}
                        onChange={(e) => updateElement(selectedElement.id, { color: e.target.value })}
                        className="flex-1 rounded-xl border-slate-100 font-mono"
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <Label className="text-xs font-bold uppercase tracking-widest">Taille</Label>
                      <span className="text-xs font-black text-sky-500">{selectedElement.size}px</span>
                    </div>
                    <Slider 
                      value={[selectedElement.size]}
                      onValueChange={([val]) => updateElement(selectedElement.id, { size: val })}
                      min={10}
                      max={400}
                      step={1}
                    />
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <Label className="text-xs font-bold uppercase tracking-widest">Opacité</Label>
                      <span className="text-xs font-black text-sky-500">{Math.round(selectedElement.opacity * 100)}%</span>
                    </div>
                    <Slider 
                      value={[selectedElement.opacity]}
                      onValueChange={([val]) => updateElement(selectedElement.id, { opacity: val })}
                      min={0}
                      max={1}
                      step={0.01}
                    />
                  </div>

                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest">Animation</Label>
                    <Select 
                      value={selectedElement.animation}
                      onValueChange={(val: AnimationType) => updateElement(selectedElement.id, { animation: val })}
                    >
                      <SelectTrigger className="rounded-xl border-slate-100 font-bold">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="rounded-xl">
                        <SelectItem value="none">Aucune</SelectItem>
                        <SelectItem value="float">Flottaison (Y)</SelectItem>
                        <SelectItem value="pulse">Pulsation</SelectItem>
                        <SelectItem value="rotate">Rotation 360°</SelectItem>
                        <SelectItem value="slide">Glissement (X)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <Label className="text-xs font-bold uppercase tracking-widest">Vitesse (Durée)</Label>
                      <span className="text-xs font-black text-sky-500">{selectedElement.duration}s</span>
                    </div>
                    <Slider 
                      value={[selectedElement.duration]}
                      onValueChange={([val]) => updateElement(selectedElement.id, { duration: val })}
                      min={0.5}
                      max={10}
                      step={0.5}
                    />
                  </div>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 text-slate-400">
                  <div className="p-4 bg-slate-50 rounded-3xl">
                    <MousePointer2 className="h-10 w-10" />
                  </div>
                  <div>
                    <p className="font-bold">Aucun élément sélectionné</p>
                    <p className="text-xs">Ajoutez un élément à gauche ou cliquez sur un objet existant pour le modifier.</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
