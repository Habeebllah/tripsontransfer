import { newRequestData } from "@/mocks/offers";
import RequestCard from "../request-card";
import EmptyUI from "@/components/ui/empty-ui/empty-ui";

export default function NewRequestTab() {
  return (
    <div className="space-y-6 pb-20 lg:pb-5">
      {newRequestData.length === 0 ? (
        <EmptyUI
          content="No request is available currently"
          className="text-Grey-400 max-w-[170px]"
        />
      ) : (
        newRequestData.map((request, idx) => (
          <RequestCard {...request} key={idx} />
        ))
      )}
    </div>
  );
}
