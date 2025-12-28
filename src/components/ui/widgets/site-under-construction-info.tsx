import { Alert, AlertDescription } from "@/components/ui/alert";

export default function SiteUnderConstructionInfo() {
  return (
    <Alert variant="info" className="border-none">
      <AlertDescription>
        We are currently in partial operations, because our site is under
        construction, coming fully very soon!
      </AlertDescription>
    </Alert>
  );
}
