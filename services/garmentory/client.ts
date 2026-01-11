import FormData from "form-data";
import fs from "fs";
import fetch from "node-fetch";

type GarmentoryListingInput = {
  brandName: string;
  title: string;
  size: string;
  conditionId: string;
  description: string;
  retailPrice: string;
  price: string;
  imagePaths: string[];
};

export async function createGarmentoryListing(
  input: GarmentoryListingInput
) {
  const form = new FormData();

  form.append("product[brand_name]", input.brandName);
  form.append("product[name]", input.title);
  form.append("size", input.size);
  form.append("product[product_condition_id]", input.conditionId);
  form.append("product[description]", input.description);
  form.append("retail_price", input.retailPrice);
  form.append("price", input.price);

    for (const imagePath of input.imagePaths) {
        form.append(
        "product_images[]",
        fs.createReadStream(imagePath)
        );
    }

    const cookie = process.env.GARMENTORY_COOKIE
        ?.replace(/\r?\n|\r/g, "")
        .trim();

    if (!cookie) {
    throw new Error("Missing GARMENTORY_COOKIE");
    }

    if (/[{}]/.test(cookie)) {
    throw new Error("Invalid characters in Cookie header");
    }


  const response = await fetch(
    "https://www.garmentory.com/resale/listings",
    {
      method: "POST",
      headers: {
        ...form.getHeaders(),
        Cookie: process.env.GARMENTORY_COOKIE!,
        "X-CSRF-Token": process.env.GARMENTORY_CSRF_TOKEN!,
      },
      body: form,
    }
  );

  const text = await response.text();

  if (!response.ok) {
    throw new Error(
      `Garmentory error ${response.status}: ${text}`
    );
  }

  return text;
}
