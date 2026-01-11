import { NextResponse } from "next/server";
import { parseClosetHtml } from "@/services/poshmark/parser";
import { savePoshmarkListings } from "@/services/poshmark/repository";
import { fetchAllClosetListings } from "@/services/poshmark/indexing";
import { saveIndexListings } from "@/services/poshmark/repository";

/* export async function POST(req: Request) {

    console.log("inside import poshmark route");
    const { username } = await req.json();

    if (!username) {
        return NextResponse.json(
        { error: "Missing username" },
        { status: 400 }
        );
    }

    const res = await fetch(
        `https://poshmark.com/closet/${username}`,
        {
        headers: {
            "User-Agent": "Mozilla/5.0",
            "Accept-Language": "en-US,en;q=0.9",
        },
        }
    );

    if (!res.ok) {
        return NextResponse.json(
        { error: "Failed to fetch closet page" },
        { status: 500 }
        );
    }

    const html = await res.text();
    console.log(html.slice(0, 2000));

    const listings = parseClosetHtml(html);

    await savePoshmarkListings(listings);

    return NextResponse.json({
        imported: listings.length,
    });
} */



export async function POST(req: Request) {
  const { username } = await req.json();

  const listings = await fetchAllClosetListings(username);

  await saveIndexListings(listings);

  return NextResponse.json({
    imported: listings.length,
  });
}

