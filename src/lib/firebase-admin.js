import { initializeApp, getApps, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';

function getAdminApp() {
  if (getApps().length > 0) {
    return getApps()[0];
  }

  // Support both service account and application default credentials
  const privateKey = process.env.FIREBASE_ADMIN_PRIVATE_KEY;
  const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL;
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;

  if (privateKey && clientEmail) {
    return initializeApp({
      credential: cert({
        projectId,
        clientEmail,
        // Handle escaped newlines in env vars
        privateKey: privateKey.replace(/\\n/g, '\n'),
      }),
    });
  }

  // Fallback to application default credentials (useful in GCP/Firebase hosting)
  return initializeApp({ projectId });
}

const adminApp = getAdminApp();
const db = getFirestore(adminApp);
const adminAuth = getAuth(adminApp);

export { db, adminAuth };
