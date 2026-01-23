import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { getGeocode, getGeocodes, calculateDistance } from "./distanceService";

const mockFetch = vi.fn();

describe("distanceService", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", mockFetch);
  });

  afterEach(() => {
    vi.restoreAllMocks();
    mockFetch.mockReset();
  });

  describe("getGeocode", () => {
    it("returns null for empty address", async () => {
      expect(await getGeocode("")).toBeNull();
    });

    it("returns null for address shorter than 3 characters", async () => {
      expect(await getGeocode("ab")).toBeNull();
    });

    it("returns geocode for valid address", async () => {
      mockFetch.mockResolvedValueOnce({
        json: async () => [{ lat: "44.9778", lon: "-93.2650" }],
      });

      const result = await getGeocode("Minneapolis, MN");

      expect(result).toEqual({ lat: 44.9778, lng: -93.265 });
    });

    it("returns null when no results found", async () => {
      mockFetch.mockResolvedValueOnce({
        json: async () => [],
      });

      const result = await getGeocode("Invalid Address 12345");

      expect(result).toBeNull();
    });

    it("includes User-Agent header in request", async () => {
      mockFetch.mockResolvedValueOnce({
        json: async () => [],
      });

      await getGeocode("Test Address");

      expect(mockFetch).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({
          headers: { "User-Agent": "CDForm/1.0 (contact@example.com)" },
        })
      );
    });
  });

  describe("getGeocodes", () => {
    it("returns map with geocodes for all addresses", async () => {
      mockFetch
        .mockResolvedValueOnce({
          json: async () => [{ lat: "44.9778", lon: "-93.2650" }],
        })
        .mockResolvedValueOnce({
          json: async () => [{ lat: "45.0000", lon: "-93.0000" }],
        });

      const result = await getGeocodes(["Address 1", "Address 2"]);

      expect(result.get("Address 1")).toEqual({ lat: 44.9778, lng: -93.265 });
      expect(result.get("Address 2")).toEqual({ lat: 45, lng: -93 });
    });

    it("deduplicates addresses", async () => {
      mockFetch.mockResolvedValue({
        json: async () => [{ lat: "44.9778", lon: "-93.2650" }],
      });

      await getGeocodes(["Same Address", "Same Address", "Same Address"]);

      expect(mockFetch).toHaveBeenCalledTimes(1);
    });
  });

  describe("calculateDistance", () => {
    it("returns 0 for same coordinates", () => {
      const coord = { lat: 44.9778, lng: -93.265 };
      expect(calculateDistance(coord, coord)).toBe(0);
    });

    it("calculates distance between two coordinates", () => {
      const minneapolis = { lat: 44.9778, lng: -93.265 };
      const stPaul = { lat: 44.9537, lng: -93.09 };

      const distance = calculateDistance(minneapolis, stPaul);

      expect(distance).toBeGreaterThan(10);
      expect(distance).toBeLessThan(20);
    });

    it("returns same distance regardless of order", () => {
      const coord1 = { lat: 44.9778, lng: -93.265 };
      const coord2 = { lat: 45.0, lng: -93.0 };

      const distance1 = calculateDistance(coord1, coord2);
      const distance2 = calculateDistance(coord2, coord1);

      expect(distance1).toBeCloseTo(distance2, 10);
    });
  });
});
