import { NextResponse } from 'next/server';
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore, doc, getDoc, Timestamp } from 'firebase/firestore';
import { firebaseConfig } from '@/firebase/config';

/**
 * Initialisation sécurisée pour le serveur (API Route)
 */
function getDb() {
  const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
  return getFirestore(app);
}

/**
 * Gestionnaire OPTIONS pour les requêtes de pré-vérification (CORS Preflight)
 */
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Access-Control-Max-Age': '86400',
    },
  });
}

/**
 * Gestionnaire GET pour fournir des instructions d'utilisation.
 */
export async function GET() {
  return NextResponse.json({ 
    message: 'Système de vérification TASCOWIFI actif.',
    instruction: 'Utilisez la méthode POST avec un corps JSON pour vérifier un voucher.',
    exemple_payload: { code: 'TW-XXXXXX' }
  }, { 
    status: 405,
    headers: { 'Access-Control-Allow-Origin': '*' }
  });
}

/**
 * Endpoint de vérification de voucher.
 * Reçoit un code et vérifie s'il existe et s'il est encore actif.
 */
export async function POST(request: Request) {
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  };

  try {
    // Vérification du type de contenu
    const contentType = request.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
      return NextResponse.json({ 
        valid: false, 
        error: 'Le corps de la requête doit être au format JSON' 
      }, { status: 400, headers: corsHeaders });
    }

    const body = await request.json();
    const { code } = body;

    if (!code) {
      return NextResponse.json({ 
        valid: false, 
        error: 'Le champ "code" est requis dans le JSON' 
      }, { status: 400, headers: corsHeaders });
    }

    const db = getDb();
    const voucherRef = doc(db, 'vouchers', code);
    const voucherSnap = await getDoc(voucherRef);

    if (!voucherSnap.exists()) {
      return NextResponse.json({ 
        valid: false, 
        error: 'Voucher inexistant' 
      }, { status: 404, headers: corsHeaders });
    }

    const data = voucherSnap.data();

    // Transformation des données pour la sérialisation JSON
    const sanitizedData = {
      ...data,
      timestamp: data.timestamp instanceof Timestamp ? data.timestamp.toDate().toISOString() : data.timestamp,
    };

    // Vérification de l'état
    if (sanitizedData.status !== 'ACTIF') {
      return NextResponse.json({ 
        valid: false, 
        message: 'Ce code est déjà utilisé ou expiré',
        status: sanitizedData.status,
        plan: sanitizedData.plan
      }, { status: 403, headers: corsHeaders });
    }

    // Le voucher est valide
    return NextResponse.json({
      valid: true,
      plan: sanitizedData.plan,
      price: sanitizedData.price,
      createdAt: sanitizedData.createdAt,
      user: sanitizedData.user
    }, { headers: corsHeaders });

  } catch (error: any) {
    console.error('Erreur API Vouchers:', error);
    return NextResponse.json({ 
      valid: false,
      error: 'Erreur interne du serveur', 
      details: error.message 
    }, { status: 500, headers: corsHeaders });
  }
}
