import { Alert, AlertDescription } from "@/components/ui/alert";

export default function SiteUnderConstructionInfo() {
  return (
    <Alert variant="info" className="border-none">
      <AlertDescription>
        GetTranzport is now fully operational on web. Book rides seamlessly on
        desktop and mobile while our apps complete final approval on Google Play
        & the Apple stores.
      </AlertDescription>
    </Alert>
  );
}
