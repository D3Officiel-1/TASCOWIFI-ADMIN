import { NextResponse } from 'next/server';
import { initializeFirebase } from '@/firebase';
import { doc, getDoc, Timestamp } from 'firebase/firestore';

/**
 * Endpoint de vérification de voucher.
 * Reçoit un code et vérifie s'il existe et s'il est encore actif.
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { code } = body;

    if (!code) {
      return NextResponse.json({ 
        valid: false, 
        error: 'Code requis' 
      }, { status: 400 });
    }

    // Initialisation de Firebase
    const { firestore } = initializeFirebase();
    const voucherRef = doc(firestore, 'vouchers', code);
    const voucherSnap = await getDoc(voucherRef);

    if (!voucherSnap.exists()) {
      return NextResponse.json({ 
        valid: false, 
        error: 'Voucher inexistant' 
      }, { status: 404 });
    }

    const data = voucherSnap.data();

    // Transformation des données pour la sérialisation JSON (Timestamps -> ISO String)
    const sanitizedData = {
      ...data,
      timestamp: data.timestamp instanceof Timestamp ? data.timestamp.toDate().toISOString() : data.timestamp,
      createdAt: data.createdAt // Déjà une chaîne ISO normalement
    };

    // Vérification de l'état
    if (sanitizedData.status !== 'ACTIF') {
      return NextResponse.json({ 
        valid: false, 
        message: 'Ce code est déjà utilisé ou expiré',
        status: sanitizedData.status,
        plan: sanitizedData.plan
      }, { status: 403 });
    }

    // Le voucher est valide
    return NextResponse.json({
      valid: true,
      plan: sanitizedData.plan,
      price: sanitizedData.price,
      createdAt: sanitizedData.createdAt,
      user: sanitizedData.user
    });

  } catch (error: any) {
    console.error('API Error:', error);
    return NextResponse.json({ 
      valid: false,
      error: 'Erreur interne', 
      details: error.message 
    }, { status: 500 });
  }
}
