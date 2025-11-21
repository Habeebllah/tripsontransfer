"use client";

import countriesData from "@/utils/country.json";
import SelectField from "@/components/ui/form/select-field";
import RadioButton from "@/components/ui/form/radio-button";
import { useCarrierProfile } from "./hooks/use-carrier-profile";
import IndividualCarrierForm from "./individual-carrier-form";
import LegalEntityCarrierForm from "./legal-entity-carrier-form";
import { Controller } from "react-hook-form";
import { cn } from "@/lib/utils";

const ENTITYTYPES: {
  name: string;
  value: "individual" | "legalEntity";
  desc: string;
}[] = [
  {
    name: "Individual",
    value: "individual",
    desc: "",
  },
  {
    name: "Legal Entity",
    value: "legalEntity",
    desc: "company or sole proprietor",
  },
];

export default function CarrierProfileForm() {
  const { control, setValue, entityType } = useCarrierProfile();

  const countryOptions = Object.entries(countriesData).map(([code, name]) => ({
    name: name,
    value: code,
  }));

  const renderSetupStep = () => {
    switch (entityType) {
      case "individual":
        return <IndividualCarrierForm />;
      case "legalEntity":
        return <LegalEntityCarrierForm />;
      default:
        return;
    }
  };

  return (
    <div className="col-start w-full gap-6">
      <Controller
        name="country"
        control={control}
        render={({ field }) => (
          <SelectField
            {...field}
            label="Country/Region of residence"
            placeholder="Select country"
            options={countryOptions}
            handleValue={field.onChange}
            className="bg-Grey-10 border-Grey-100 min-h-12 w-full"
          />
        )}
      />
      <div className="col-start w-full gap-2">
        {ENTITYTYPES.map((type, idx) => (
          <button
            onClick={() => setValue("entityType", type.value)}
            className={cn(
              "flex-start w-full gap-4 rounded-xl border bg-white px-4 py-3",
              entityType === type.value
                ? "border-Primary-50"
                : "border-Grey-100",
            )}
            key={idx}
          >
            <RadioButton selected={entityType === type.value} />
            <div className="col-start gap-1">
              <span className="text-base font-medium">{type.name}</span>
              {type.desc && (
                <span className="text-xs font-medium">{type.desc}</span>
              )}
            </div>
          </button>
        ))}
      </div>
      <div className="w-full">{renderSetupStep()}</div>
    </div>
  );
}
