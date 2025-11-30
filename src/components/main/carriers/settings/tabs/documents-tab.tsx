"use client"
import { ChevronRight } from "lucide-react";
import { useDocuments } from "./useDocuments";

const DocumentStatusBadge = ({ status }: { status: "Pending" | "Submitted" | "Verified" | "Rejected" }) => {
  let bgColor = "bg-gray-200";
  let textColor = "text-gray-800";

  switch (status) {
    case "Pending":
      bgColor = "bg-gray-200";
      textColor = "text-gray-800";
      break;
    case "Submitted":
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
    <span className={`px-2 py-1 rounded-full text-xs font-medium ${bgColor} ${textColor}`}>
      {status}
    </span>
  );
};

export default function DocumentsTab() {
  const { documents, loading, error } = useDocuments();

  if (loading) {
    return (
      <div className="col-center gap-5">
        <h2 className="text-xl font-semibold text-black">Documents</h2>
        <p>Loading documents...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="col-center gap-5">
        <h2 className="text-xl font-semibold text-black">Documents</h2>
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  return (
    <div className="col-center gap-5 w-full max-w-2xl mx-auto">
      <h2 className="text-xl font-semibold text-black mb-4">Documents</h2>
      <div className="w-full space-y-3">
        {documents.map((doc) => (
          <div key={doc.id} className="flex items-center justify-between px-4 py-5 bg-white rounded-lg border border-Grey-50">
            <p className="text-sm font-medium text-gray-900">{doc.name}</p>
            <div className="flex items-center gap-2">
              <DocumentStatusBadge status={doc.status} />
             <ChevronRight className="size-4 text-Grey-500" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
