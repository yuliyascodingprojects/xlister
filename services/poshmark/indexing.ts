type PoshmarkIndexListing = {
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
};

type PoshmarkIndexResponse = {
  data: any[];
  next_max_id?: number;
};

export async function fetchAllClosetListings(
  username: string
): Promise<PoshmarkIndexListing[]> {
  const allListings: PoshmarkIndexListing[] = [];
  let maxId: string | number | undefined = undefined;

  while (true) {
        const requestPayload: any = {
        filters: {
            department: "All",
            inventory_status: ["available"],

        },
        experience: "all",
        sort_by:"added_desc",
        count: 48,
        static_facets: false,
        shouldFetchFacetsForClosetRerank: false,
        shouldFetchFacetsForMobile: false,
        };

    if (maxId !== undefined) {
        requestPayload.max_id = maxId;
    }

    const encodedRequest = encodeURIComponent(
      JSON.stringify(requestPayload)
    );

    const url =
    `https://poshmark.com/vm-rest/users/${username}/posts/filtered` +
    `?request=${encodedRequest}&summarize=true` +
    `&app_version=2.55` +
    `&pm_version=2025.51.1`;

    const res = await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
        "Accept": "application/json",
      },
    });

    if (!res.ok) {
      throw new Error(`Poshmark index fetch failed`);
    }

    const json: PoshmarkIndexResponse = await res.json();

    if (!json.data || json.data.length === 0) {
      break;
    }

    console.log(json.data)

    for (const item of json.data) {

        if (item.condition == null) {
            var firstWord = item.description.split(' ')[0];
            if (firstWord == "Excellent"){
                item.condition = "uln";
            }
            else {
                item.condition = "ug";
            }
        }
      allListings.push({
        id: item.id,
        title: item.title,
        description: item.description,
        size: item.size,
        brand: item.brand,
        department: item.department.display,
        category: item.category,
        condition: item.condition,
        listed: item.first_available_at,
        price: item.price,
        original_price: item.original_price || 0,
        images: item.pictures?.map((p: any) => p.url) || [],
        url: `https://poshmark.com/listing/${item.id}`,
      });
    }

    if (!json.next_max_id) {
      break;
    }

    maxId = json.next_max_id;

    // Throttle to be polite
    await new Promise((r) => setTimeout(r, 1200));
  }

  return allListings;
}
