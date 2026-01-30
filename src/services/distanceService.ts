import type { Geocode } from "@/types/types";

// Fetches the geocode (latitude and longitude) for a given address.
// Returns the geocode or null if the address cannot be geocoded.
export const getGeocode = async (address: string): Promise<Geocode | null> => {
  if (!address || address.length < 3) return null;

  const response = await fetch(
    `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
      address
    )}`,
    {
      headers: {
        "User-Agent": "CDForm/1.0 (contact@example.com)",
      },
    }
  );
  const data = await response.json();

  if (data.length > 0) {
    return {
      lat: parseFloat(data[0].lat),
      lng: parseFloat(data[0].lon),
    };
  }
  return null;
};

// Fetches geocodes for multiple addresses concurrently.
// Returns an array of geocodes, with null for addresses that cannot be geocoded.
export const getGeocodes = async (
  addresses: string[]
): Promise<Map<string, Geocode | null>> => {
  const results = new Map<string, Geocode | null>();
  const uniqueAddresses = [...new Set(addresses)];

  for (const address of uniqueAddresses) {
    results.set(address, await getGeocode(address));
    await delay(100);
  }

  return results;
};

// Calculates the distance between two geocodes using the Haversine formula.
// Returns the distance in kilometers.
export const calculateDistance = (coord1: Geocode, coord2: Geocode): number => {
  const R = 6371;
  const dLat = (coord2.lat - coord1.lat) * (Math.PI / 180);
  const dLon = (coord2.lng - coord1.lng) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(coord1.lat * (Math.PI / 180)) *
      Math.cos(coord2.lat * (Math.PI / 180)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
