import { clinicians } from "./mockData/clinicians";
import { labs } from "./mockData/labs";

export const getClinicians = async () => {
  // mocked fetch call for example
  // const response = await fetch("/api/clinicians");
  // const data = await response.json();
  const data = clinicians;
  return data;
};

export const getLabs = async () => {
  // mocked fetch call for example
  // const response = await fetch("/api/labs");
  // const data = await response.json();
  const data = labs;
  return data;
};
