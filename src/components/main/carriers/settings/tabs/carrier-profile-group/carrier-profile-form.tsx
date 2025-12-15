"use client";

import RadioButton from "@/components/ui/form/radio-button";
import { useCarrierProfile } from "./hooks/use-carrier-profile";
import IndividualCarrierForm from "./individual-carrier-form";
import LegalEntityCarrierForm from "./legal-entity-carrier-form";
import { cn } from "@/lib/utils";

const ENTITYTYPES: {
  name: string;
  value: "individual" | "legalEntity";
  desc: string;
}[] = [
  {
    name: "Individual (Driver)",
    value: "individual",
    desc: "",
  },
  {
    name: "Legal Entity",
    value: "legalEntity",
    desc: "company or sole proprietor",
  },
];

type CarrierProfileFormProps = {
  individualProfile: IndividualCarrierData | null;
  legalProfile: LegalCarrierData | null;
};

export default function CarrierProfileForm({
  individualProfile,
  legalProfile,
}: CarrierProfileFormProps) {
  const { setValue, entityType } = useCarrierProfile();

  const renderSetupStep = () => {
    switch (entityType) {
      case "individual":
        return <IndividualCarrierForm profile={individualProfile} />;
      case "legalEntity":
        return <LegalEntityCarrierForm profile={legalProfile} />;
      default:
        return;
    }
  };

  return (
    <div className="col-start w-full gap-6">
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
