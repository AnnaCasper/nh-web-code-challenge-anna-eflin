import { getGeocode, calculateDistance } from "@/services/distanceService";
import type { ClinicianDistance, Geocode } from "@/types/types";
import { useState, useCallback } from "react";
import { getClinicians, getLabs } from "@/api/api";

// Hook to calculate the shortest visit distance for a patient.
// It determines the closest clinician and optionally the closest lab if a drop-off is required.
// Returns the calculated data, loading state, and utility functions.
export const useVisitDistance = () => {
  const [data, setData] = useState<ClinicianDistance | null>(null); // Stores the result of the calculation.
  const [isLoading, setIsLoading] = useState(false); // Tracks whether the calculation is in progress.

  const calculateVisitDistance = useCallback(
    async (patientAddress: string, dropOffRequired: boolean) => {
      setIsLoading(true); // Set loading state to true while processing.

      // Fetch the geocode for the patient's address.
      const patientGeocode = await getGeocode(patientAddress);
      if (!patientGeocode) {
        setIsLoading(false);
        throw new Error("Could not geocode patient address");
      }

      // Fetch clinicians and labs data.
      const clinicians = await getClinicians();
      const labs = await getLabs();

      // Create a map of addresses to their geocodes using the data from clinicians and labs.
      const geocodeMap = new Map<string, Geocode | null>([
        ...clinicians.map((c): [string, Geocode] => [
          c.address,
          { lat: c.lat, lng: c.lng },
        ]),
        ...labs.map((l): [string, Geocode] => [
          l.address,
          { lat: l.lat, lng: l.lng },
        ]),
      ]);

      // Calculate distances for each clinician and optionally include labs if drop-off is required.
      const results: ClinicianDistance[] = clinicians
        .map((clinician) => {
          const clinicianGeocode = geocodeMap.get(clinician.address);
          if (!clinicianGeocode) return null;

          // Calculate the distance between the clinician and the patient.
          const clinicianToPatient = calculateDistance(
            clinicianGeocode,
            patientGeocode
          );

          if (dropOffRequired) {
            // If a lab drop-off is required, calculate distances to labs.
            const labsWithDistance = labs
              .map((lab) => {
                const labGeocode = geocodeMap.get(lab.address);
                if (!labGeocode) return null;
                return {
                  ...lab,
                  geocode: labGeocode,
                  dist: calculateDistance(labGeocode, patientGeocode),
                };
              })
              .filter((l): l is NonNullable<typeof l> => l !== null);

            if (labsWithDistance.length === 0) return null;

            // Find the closest lab to the patient.
            const closestLab = labsWithDistance.reduce((prev, curr) =>
              prev.dist < curr.dist ? prev : curr
            );

            // Calculate the distance from the closest lab to the clinician.
            const labToClinician = calculateDistance(
              closestLab.geocode,
              clinicianGeocode
            );

            // Return the total distance including clinician-to-patient, patient-to-lab, and lab-to-clinician.
            return {
              suggestedClinician: clinician.name,
              suggestedLab: closestLab.name,
              distance: clinicianToPatient + closestLab.dist + labToClinician,
            };
          } else {
            // If no lab drop-off is required, return the round-trip distance for the clinician.
            return {
              suggestedClinician: clinician.name,
              distance: clinicianToPatient * 2,
            };
          }
        })
        .filter((r): r is NonNullable<typeof r> => r !== null);

      // Find the clinician with the shortest total distance.
      const shortestDistanceClinician = results.reduce((prev, curr) =>
        prev.distance < curr.distance ? prev : curr
      );

      setData(shortestDistanceClinician); // Update the state with the result.
      setIsLoading(false); // Set loading state to false after processing.
    },
    []
  );

  // Clears the calculated data.
  const clearData = useCallback(() => {
    setData(null);
  }, []);

  // Return the calculated data, loading state, and utility functions.
  return { data, isLoading, calculateVisitDistance, clearData };
};
