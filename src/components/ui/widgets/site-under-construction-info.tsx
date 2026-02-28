import { Alert, AlertDescription } from "@/components/ui/alert";

export default function SiteUnderConstructionInfo() {
  return (
    <Alert variant="info" className="border-none">
      <AlertDescription>
        GetTranzport is now operational on the web. Passengers can book rides
        and drivers can register while our apps await final approval.
      </AlertDescription>
    </Alert>
  );
}
