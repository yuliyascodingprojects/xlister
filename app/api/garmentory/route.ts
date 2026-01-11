import { NextResponse } from "next/server";
import { createGarmentoryListing } from "@/services/garmentory/client";

export async function POST() {
  try {
    const result = await createGarmentoryListing({
      brandName: "Aviator Nation",
      title: "Venice Pullover Hoodie - Neon Red",
      size: "S",
      conditionId: "3",
      description: `
Good used condition; please note two small repairs done around kangaroo pocket as shown in last two photos. 

Approximate Measurements
25 inches long 
20 inches to pit
      `,
      retailPrice: "189",
      price: "75",
      imagePaths: [
        "./public/aviatornation/av1.jpg",
        "./public/aviatornation/av2.jpg",
        "./public/aviatornation/av3.jpg",
        "./public/aviatornation/av4.jpg",
        "./public/aviatornation/av5.jpg",
        "./public/aviatornation/av6.jpg"
      ],
    });

    return NextResponse.json({
      success: true,
      result,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 }
    );
  }
}
