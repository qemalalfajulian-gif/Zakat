/**
 * WARNING: This is a temporary, one-time-use script.
 *
 * This script is designed to grant administrative privileges to a specific user
 * by creating a document for them in the `/roles_admin` collection. In a production
 * environment, you would typically manage roles through a secure admin interface
 * or a trusted server-side process.
 *
 * This function is now designed to be called directly from a client component.
 */
import { getFirestore, doc, setDoc } from 'firebase/firestore';
import type { User } from 'firebase/auth';

export function setAdminRole(user: User) {
  const db = getFirestore();
  
  if (!user) {
    const errorMsg = 'Error: No user object provided.';
    console.error(errorMsg);
    return Promise.reject(new Error(errorMsg));
  }

  const userId = user.uid;
  const userEmail = user.email;
  const adminRoleRef = doc(db, 'roles_admin', userId);

  const roleData = {
    email: userEmail,
    role: 'admin',
    assignedAt: new Date().toISOString(),
    id: userId,
  };

  console.log(`Attempting to set admin role for user: ${userEmail} (UID: ${userId})`);

  // This function now returns a promise from setDoc
  return setDoc(adminRoleRef, roleData);
}
