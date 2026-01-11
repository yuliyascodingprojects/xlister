import { db } from "@/services/firebase/admin";
import { ParsedPoshmarkListing } from "./parser";

export async function savePoshmarkListings(
  listings: ParsedPoshmarkListing[]
) {
  const batch = db.batch();

  listings.forEach((listing) => {
    const ref = db
      .collection("poshmark_listings")
      .doc(listing.poshmark_id);

    batch.set(
      ref,
      {
        ...listing,
        status: "available",
        imported_at: new Date(),
        source: "poshmark",
      },
      { merge: true }
    );
  });

  await batch.commit();
}

export async function saveIndexListings(
  listings: {
    id: string;
    title: string;
    description: string;
    size: string;
    brand: string;
    department: string;
    category: string;
    condition: string;
    listed: string;
    price: number;
    original_price?: number;
    images: string[];
    url: string;
    }[]
) {
  const batch = db.batch();

  listings.forEach((listing) => {
    const ref = db
      .collection("poshmark_listings")
      .doc(listing.id);

    batch.set(
      ref,
      {
        poshmark_id: listing.id,
        title: listing.title,
        description: listing.description,
        size: listing.size,
        brand: listing.brand,
        department: listing.department,
        category: listing.category,
        condition: listing.condition || null,
        listed_at: listing.listed,
        price: listing.price,
        original_price: listing.original_price || null,
        images: listing.images,
        url: listing.url,
        status: "available",
        imported_at: new Date(),
        source: "poshmark_vm_rest",
      },
      { merge: true }
    );
  });

  await batch.commit();
}

