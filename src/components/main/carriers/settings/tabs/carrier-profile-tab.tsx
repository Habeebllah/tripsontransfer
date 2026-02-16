import {
  getIndividualCarrierProfilesApi,
  getLegalCarrierProfilesApi,
} from "@/services/apis/carrier.api";
import CarrierProfileForm from "./carrier-profile-group/carrier-profile-form";

export default async function CarrierProfileTab({
  entityType,
}: {
  entityType: "individual" | "legalEntity";
}) {
  const individualRsp = await getIndividualCarrierProfilesApi();
  const legalRsp = await getLegalCarrierProfilesApi();

  return (
    <div className="col-center gap-5">
      <h2 className="text-xl font-semibold text-black">
        {entityType === "individual"
          ? "Individual Driver Profile"
          : "Carrier / Legal Entity Profile"}
      </h2>
      <CarrierProfileForm
        entityType={entityType}
        individualProfile={individualRsp.ok ? individualRsp.body : null}
        legalProfile={legalRsp.ok ? legalRsp.body : null}
      />
    </div>
  );
}
