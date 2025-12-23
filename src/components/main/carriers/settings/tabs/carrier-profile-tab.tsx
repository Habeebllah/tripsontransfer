import {
  getIndividualCarrierProfilesApi,
  getLegalCarrierProfilesApi,
} from "@/services/apis/carrier.api";
import CarrierProfileForm from "./carrier-profile-group/carrier-profile-form";

export default async function CarrierProfileTab() {
  const individualRsp = await getIndividualCarrierProfilesApi();
  const legalRsp = await getLegalCarrierProfilesApi();

  return (
    <div className="col-center gap-5">
      <h2 className="text-xl font-semibold text-black">Service Provider&apos;s Profile</h2>
      <CarrierProfileForm
        individualProfile={individualRsp.ok ? individualRsp.body : null}
        legalProfile={legalRsp.ok ? legalRsp.body : null}
      />
    </div>
  );
}
