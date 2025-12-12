import { DocumentDisplay } from "./document-schema";

const DocumentStatusBadge = ({
  status,
}: {
  status: DocumentDisplay["status"];
}) => {
  let bgColor = "bg-gray-200";
  let textColor = "text-gray-800";

  switch (status) {
    case "Pending":
      bgColor = "bg-gray-200";
      textColor = "text-gray-800";
      break;
    case "Under Review":
      bgColor = "bg-yellow-100";
      textColor = "text-yellow-800";
      break;
    case "Verified":
      bgColor = "bg-green-100";
      textColor = "text-green-800";
      break;
    case "Rejected":
      bgColor = "bg-red-100";
      textColor = "text-red-800";
      break;
    default:
      break;
  }

  return (
    <span
      className={`rounded-full px-2 py-1 text-xs font-medium ${bgColor} ${textColor}`}
    >
      {status}
    </span>
  );
};

export default DocumentStatusBadge;
