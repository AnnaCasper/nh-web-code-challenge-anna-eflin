import {
  getGeocode,
  getGeocodes,
  calculateDistance,
} from "@/services/distanceService";
import type { ClinicianDistance } from "@/types/types";
import { useState, useCallback } from "react";
import { getClinicians, getLabs } from "@/api/api";

export const useVisitDistance = () => {
  const [data, setData] = useState<ClinicianDistance | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const calculateVisitDistance = useCallback(
    async (patientAddress: string, dropOffRequired: boolean) => {
      setIsLoading(true);

      const patientGeocode = await getGeocode(patientAddress);
      if (!patientGeocode) {
        setIsLoading(false);
        throw new Error("Could not geocode patient address");
      }

      const clinicians = await getClinicians();
      const labs = await getLabs();

      const otherAddresses = [
        ...clinicians.map((c) => c.address),
        ...labs.map((l) => l.address),
      ];

      const geocodeMap = await getGeocodes(otherAddresses);

      const results: ClinicianDistance[] = clinicians
        .map((clinician) => {
          const clinicianGeocode = geocodeMap.get(clinician.address);
          if (!clinicianGeocode) return null;

          const clinicianToPatient = calculateDistance(
            clinicianGeocode,
            patientGeocode
          );

          if (dropOffRequired) {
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

            const closestLab = labsWithDistance.reduce((prev, curr) =>
              prev.dist < curr.dist ? prev : curr
            );

            const labToClinician = calculateDistance(
              closestLab.geocode,
              clinicianGeocode
            );

            return {
              suggestedClinician: clinician.name,
              suggestedLab: closestLab.name,
              distance: clinicianToPatient + closestLab.dist + labToClinician,
            };
          } else {
            return {
              suggestedClinician: clinician.name,
              distance: clinicianToPatient * 2,
            };
          }
        })
        .filter((r): r is NonNullable<typeof r> => r !== null);

      const shortestDistanceClinician = results.reduce((prev, curr) =>
        prev.distance < curr.distance ? prev : curr
      );
      console.log(shortestDistanceClinician);
      setData(shortestDistanceClinician);
      setIsLoading(false);
    },
    []
  );

  const clearData = useCallback(() => {
    setData(null);
  }, []);

  return { data, isLoading, calculateVisitDistance, clearData };
};
