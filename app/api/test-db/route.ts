import { NextResponse } from "next/server";
import { db } from "@/services/firebase/admin";

export async function POST() {
  const ref = await db.collection("test").add({
    message: "Hello Firebase",
    createdAt: new Date(),
  });

  return NextResponse.json({
    success: true,
    id: ref.id,
  });
}
