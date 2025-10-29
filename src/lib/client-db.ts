'use client';

import { Firestore, collection, getDocs, QuerySnapshot, DocumentData } from "firebase/firestore";

const cache = new Map<string, any[]>();
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes
const cacheTimestamps = new Map<string, number>();

export async function getCachedData(db: Firestore, collectionName: string): Promise<any[]> {
    const now = Date.now();
    const lastFetch = cacheTimestamps.get(collectionName);

    if (cache.has(collectionName) && lastFetch && (now - lastFetch < CACHE_TTL)) {
        console.log(`[Cache] HIT for ${collectionName}`);
        return cache.get(collectionName)!;
    }

    console.log(`[Cache] MISS for ${collectionName}. Fetching from Firestore.`);
    const collectionRef = collection(db, collectionName);
    const snapshot: QuerySnapshot<DocumentData> = await getDocs(collectionRef);
    const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

    cache.set(collectionName, data);
    cacheTimestamps.set(collectionName, now);

    return data;
}

export function clearCache(collectionName: string) {
    console.log(`[Cache] CLEAR for ${collectionName}`);
    cache.delete(collectionName);
    cacheTimestamps.delete(collectionName);
}
