import EmptyUI from "@/components/ui/empty-ui/empty-ui";
import { requestWithMyOfferData } from "@/mocks/offers";
import RequestCard from "../request-card";

export default function MyRequestOfferTab() {
  return (
    <div className="space-y-6 pb-20 lg:pb-5">
      {requestWithMyOfferData.length === 0 ? (
        <EmptyUI
          content="No request is available currently"
          className="text-Grey-400 max-w-[170px]"
        />
      ) : (
        requestWithMyOfferData.map((request, idx) => (
          <RequestCard {...request} key={idx} />
        ))
      )}
    </div>
  );
}
