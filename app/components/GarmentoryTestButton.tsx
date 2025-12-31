"use client";

export function GarmentoryTestButton() {
  async function handleClick() {
    const res = await fetch("/api/garmentory", {
      method: "POST",
    });

    const data = await res.json();

    if (!res.ok) {
      alert("Error: " + data.error);
      return;
    }

    alert("Garmentory listing created!");
  }

  return (
    <button onClick={handleClick}>
      Create Garmentory Listing
    </button>
  );
}
