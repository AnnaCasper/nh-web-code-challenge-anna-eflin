import React from "react";
import { Input, Switch } from "antd";
import { HomeOutlined } from "@ant-design/icons";

interface CDFormProps {
  address: string;
  setAddress: (val: string) => void;
  dropOffRequired: boolean;
  setDropOffRequired: (val: boolean) => void;
  onSubmit: (event: React.FormEvent) => void;
  onClear: () => void;
  addressError?: string;
}

const CDForm = ({
  address,
  setAddress,
  dropOffRequired,
  setDropOffRequired,
  onSubmit,
  onClear,
  addressError,
}: CDFormProps) => {
  return (
    <form onSubmit={onSubmit}>
      <div className="mt-8">
        <Input
          size="large"
          placeholder="Patient's Address"
          prefix={<HomeOutlined />}
          value={address}
          allowClear
          onClear={onClear}
          onChange={(e) => setAddress(e.target.value)}
        />
        {addressError && (
          <p className="text-red-500 text-sm mt-1 text-left">{addressError}</p>
        )}
      </div>
      <div className="mt-4">
        <Switch
          checked={dropOffRequired}
          style={{
            backgroundColor: dropOffRequired
              ? "var(--purple-medium)"
              : "var(--gray)",
          }}
          onChange={() => setDropOffRequired(!dropOffRequired)}
        />
        <label className="m-2">Lab Dropoff Required</label>
      </div>
      <button className="mt-12" type="submit">
        Find Optimal Clinician
      </button>
    </form>
  );
};

export default CDForm;
