import React, { useEffect } from "react";
import CDForm from "../../components/CDForm";
import ClinicianCard from "../../components/ClinicianCard";
import { useVisitDistance } from "../../lib/hooks/useVisitDistance";
import niceLogo from "../../assets/nice_logo_lilac.webp";

const CDDashboard = () => {
  const { data, isLoading, calculateVisitDistance, clearData } =
    useVisitDistance();
  const [address, setAddress] = React.useState("");
  const [dropOffRequired, setDropOffRequired] = React.useState(false);
  const [addressError, setAddressError] = React.useState("");

  useEffect(() => {
    if (address === "") {
      clearData();
    }
  }, [address, clearData]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!address.trim()) {
      setAddressError("Please provide a valid address");
      return;
    }
    setAddressError("");
    try {
      await calculateVisitDistance(address, dropOffRequired);
    } catch (error) {
      setAddressError(
        error instanceof Error ? error.message : "Could not geocode address"
      );
    }
  };

  const handleClear = () => {
    setAddress("");
    setAddressError("");
    clearData();
  };

  return (
    <div>
      <img className="m-auto w-40 mb-8" src={niceLogo} alt="Nice Logo" />
      <h1 className="mt-25">Clinician Dispatch Dashboard</h1>
      <CDForm
        address={address}
        dropOffRequired={dropOffRequired}
        setAddress={setAddress}
        setDropOffRequired={setDropOffRequired}
        onSubmit={handleSubmit}
        onClear={handleClear}
        addressError={addressError}
      />
      {isLoading && <p className="mt-10">Searching...</p>}
      {!isLoading && data && (
        <ClinicianCard
          suggestedClinician={data.suggestedClinician}
          distance={data.distance}
          suggestedLab={data.suggestedLab}
        />
      )}
    </div>
  );
};

export default CDDashboard;
