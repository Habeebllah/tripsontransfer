import { Alert, AlertDescription } from "@/components/ui/alert";

export default function SiteUnderConstructionInfo() {
  return (
    <Alert variant="info" className="border-none">
      <AlertDescription>
      GetTranzport is now fully operational on the web. Passengers can book rides seamlessly on desktop and mobile, while intending drivers can register and complete onboarding online, as our mobile apps undergo final approval on Google Play and the Apple App Stores.
      </AlertDescription>
    </Alert>
  );
}
