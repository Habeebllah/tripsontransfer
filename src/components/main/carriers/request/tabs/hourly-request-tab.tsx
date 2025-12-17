import EmptyUI from "@/components/ui/empty-ui/empty-ui";
import ErrorUI from "@/components/ui/error-ui/error-ui";
import { getAllAvailableRequestsApi } from "@/services/apis/carrier.api";
import HourlyRequestCard from "../hourly-request-card";

export default async function HourlyRequestTab() {
  const rsp = await getAllAvailableRequestsApi();

  if (!rsp.ok) {
    const code = rsp.body.code;
    const message = rsp.body.message;
    const description = rsp.body.message;

    const errorDetails = {
      code,
      message,
      description,
    };

    return (
      <div className="w-full flex-1 space-y-6 bg-white group-has-data-pending/pending:animate-pulse">
        <ErrorUI {...errorDetails} />
      </div>
    );
  }

  const newRequestData = rsp.body.hourly_rides;
  console.log("🚀 ~ HourlyRequestTab ~ newRequestData:", newRequestData)

  return (
    <div className="space-y-6 pb-20 lg:pb-5">
      {newRequestData.length === 0 ? (
        <EmptyUI
          content="No request is available currently"
          className="text-Grey-400 max-w-[170px]"
        />
      ) : (
        newRequestData.map((request) => (
          <HourlyRequestCard data={request} key={request.id} />
        ))
      )}
    </div>
  );
}
