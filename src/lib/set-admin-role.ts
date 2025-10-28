/**
 * WARNING: This is a temporary, one-time-use script.
 *
 * This script is designed to grant administrative privileges to a specific user
 * by creating a document for them in the `/roles_admin` collection. In a production
 * environment, you would typically manage roles through a secure admin interface
 * or a trusted server-side process.
 *
 * TO USE THIS SCRIPT:
 * 1. Make sure you are logged into the application as the user you want to make an admin.
 * 2. Open the browser's developer console.
 * 3. Copy and paste the entire content of this function (the `setAdminRole` function block)
 *    into the console.
 * 4. Call the function by typing `setAdminRole()` and pressing Enter.
 * 5. You should see a confirmation message in the console.
 * 6. Refresh the application. You should now have admin access.
 *
 * After running this script successfully, you can and should delete this file.
 */
import { getFirestore, doc, setDoc, getAuth } from 'firebase/firestore';

export function setAdminRole() {
  const auth = getAuth();
  const db = getFirestore();
  const currentUser = auth.currentUser;

  if (!currentUser) {
    console.error('Error: No user is currently logged in.');
    alert('Error: No user is currently logged in. Please log in before running this script.');
    return;
  }

  const userId = currentUser.uid;
  const userEmail = currentUser.email;
  const adminRoleRef = doc(db, 'roles_admin', userId);

  const roleData = {
    email: userEmail,
    role: 'admin',
    assignedAt: new Date().toISOString(),
  };

  console.log(`Attempting to set admin role for user: ${userEmail} (UID: ${userId})`);

  setDoc(adminRoleRef, roleData)
    .then(() => {
      const successMsg = `Successfully assigned 'admin' role to ${userEmail}. Please refresh the page to see the changes.`;
      console.log(successMsg);
      alert(successMsg);
    })
    .catch((error) => {
      console.error('Error setting admin role:', error);
      alert(`Failed to set admin role. See the console for details. Error: ${error.message}`);
    });
}
