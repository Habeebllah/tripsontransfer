import {
  getIndividualCarrierProfilesApi,
  getLegalCarrierProfilesApi,
} from "@/services/apis/carrier.api";
import CarrierProfileForm from "./carrier-profile-group/carrier-profile-form";
import ErrorUI from "@/components/ui/error-ui/error-ui";

export default async function CarrierProfileTab() {
  const individualRsp = await getIndividualCarrierProfilesApi();
  const legalRsp = await getLegalCarrierProfilesApi();

  if (!individualRsp.ok && !legalRsp.ok) {
    const rsp = individualRsp.ok ? individualRsp : legalRsp;

    const code = rsp.body.code;
    const message = rsp.body.message;
    const description = rsp.body.message;

    const errorDetails = {
      code,
      message,
      description,
    };

    return (
      <div className="col-center gap-5">
        <h2 className="text-xl font-semibold text-black">Carrier Profile</h2>
        <div className="w-full flex-1 space-y-6 bg-white group-has-data-pending/pending:animate-pulse">
          <ErrorUI {...errorDetails} />
        </div>
      </div>
    );
  }

  return (
    <div className="col-center gap-5">
      <h2 className="text-xl font-semibold text-black">Carrier Profile</h2>
      <CarrierProfileForm
        individualProfile={individualRsp.ok ? individualRsp.body : null}
        legalProfile={legalRsp.ok ? legalRsp.body : null}
      />
    </div>
  );
}
