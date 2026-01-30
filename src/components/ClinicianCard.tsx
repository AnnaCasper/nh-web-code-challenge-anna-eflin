import { Card } from "antd";

const ClinicianCard = ({
  suggestedClinician,
  distance,
  suggestedLab,
}: {
  suggestedClinician: string | null;
  distance: number | null;
  suggestedLab?: string | null;
}) => {
  return (
    <div className="mt-20">
      {suggestedClinician && (
        <Card
          variant="borderless"
          style={{
            border: "1px solid var(--gray)",
            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
          }}
        >
          <h2 className="m-4">Clinician Name: {suggestedClinician}</h2>
          <p className="m-4">
            Total Estimated Round Trip: {distance?.toFixed(2)} miles
          </p>
          {suggestedLab && <h3 className="m-4">Lab Name: {suggestedLab}</h3>}
        </Card>
      )}
    </div>
  );
};

export default ClinicianCard;
