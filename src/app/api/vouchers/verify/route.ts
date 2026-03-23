
import { NextResponse } from 'next/server';
import { initializeFirebase } from '@/firebase';
import { doc, getDoc } from 'firebase/firestore';

/**
 * Endpoint de vérification de voucher.
 * Reçoit un code et vérifie s'il existe et s'il est encore actif.
 * 
 * @param {Request} request - Objet de la requête contenant le code en JSON.
 * @returns {NextResponse} - Réponse JSON avec l'état de validité.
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

    // Initialisation de Firebase côté serveur (uniquement via le SDK client comme requis)
    const { firestore } = initializeFirebase();
    const voucherRef = doc(firestore, 'vouchers', code);
    const voucherSnap = await getDoc(voucherRef);

    if (!voucherSnap.exists()) {
      return NextResponse.json({ 
        valid: false, 
        error: 'Voucher inexistant' 
      }, { status: 404 });
    }

    const voucherData = voucherSnap.data();

    // Vérification de l'état
    if (voucherData.status !== 'ACTIF') {
      return NextResponse.json({ 
        valid: false, 
        message: 'Ce code est déjà utilisé ou expiré',
        status: voucherData.status 
      }, { status: 403 });
    }

    // Le voucher est valide
    return NextResponse.json({
      valid: true,
      plan: voucherData.plan,
      price: voucherData.price,
      createdAt: voucherData.createdAt
    });

  } catch (error: any) {
    console.error('API Error:', error);
    return NextResponse.json({ 
      error: 'Erreur lors de la vérification', 
      details: error.message 
    }, { status: 500 });
  }
}
