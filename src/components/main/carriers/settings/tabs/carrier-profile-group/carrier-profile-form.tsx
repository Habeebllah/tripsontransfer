"use client";

import IndividualCarrierForm from "./individual-carrier-form";
import LegalEntityCarrierForm from "./legal-entity-carrier-form";

// const ENTITYTYPES: {
//   name: string;
//   value: "individual" | "legalEntity";
//   desc: string;
// }[] = [
//   {
//     name: "Driver (Individual)",
//     value: "individual",
//     desc: "",
//   },
//   {
//     name: "Carrier (Company or Sole Proprietor)",
//     value: "legalEntity",
//     desc: "",
//   },
// ];

type CarrierProfileFormProps = {
  individualProfile: IndividualCarrierData | null;
  legalProfile: LegalCarrierData | null;
  entityType: "individual" | "legalEntity";
};

export default function CarrierProfileForm({
  individualProfile,
  legalProfile,
  entityType,
}: CarrierProfileFormProps) {
  const renderSetupStep = () => {
    switch (entityType) {
      case "individual":
        return <IndividualCarrierForm profile={individualProfile} />;
      case "legalEntity":
        return <LegalEntityCarrierForm profile={legalProfile} />;
      default:
        return null;
    }
  };

  return (
    <div className="w-full pb-10">
      {/* <div className="col-start w-full gap-2">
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
      </div> */}
      <div className="w-full">{renderSetupStep()}</div>
    </div>
  );
}
