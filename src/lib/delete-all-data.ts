import { Firestore, collection, getDocs, writeBatch, query } from 'firebase/firestore';

const COLLECTIONS_TO_DELETE = ['muzakkis', 'mustahiks', 'zakat_transactions'];

/**
 * Deletes all documents from specified collections in Firestore.
 * This is a destructive operation.
 * @param db The Firestore instance.
 */
export async function deleteAllData(db: Firestore) {
  if (!db) {
    throw new Error('Firestore instance is not available.');
  }

  console.log(`Starting deletion process for collections: ${COLLECTIONS_TO_DELETE.join(', ')}`);

  for (const collectionName of COLLECTIONS_TO_DELETE) {
    console.log(`Querying collection: ${collectionName}`);
    const collectionRef = collection(db, collectionName);
    const q = query(collectionRef);
    const snapshot = await getDocs(q);

    if (snapshot.empty) {
      console.log(`Collection '${collectionName}' is already empty. Skipping.`);
      continue;
    }

    // Firestore allows a maximum of 500 operations in a single batch.
    const batchSize = 500;
    let batch = writeBatch(db);
    let count = 0;

    console.log(`Found ${snapshot.size} documents in '${collectionName}'. Preparing batches...`);

    for (const doc of snapshot.docs) {
      batch.delete(doc.ref);
      count++;
      if (count === batchSize) {
        console.log('Committing a batch of 500 deletions...');
        await batch.commit();
        // Start a new batch
        batch = writeBatch(db);
        count = 0;
      }
    }

    // Commit the final batch if it has any operations
    if (count > 0) {
      console.log(`Committing the final batch of ${count} deletions...`);
      await batch.commit();
    }

    console.log(`Successfully deleted all documents from '${collectionName}'.`);
  }
  
  console.log('All specified collections have been cleared.');
}

    