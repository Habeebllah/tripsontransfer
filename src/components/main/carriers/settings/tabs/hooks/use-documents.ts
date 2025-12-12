import { DocumentDisplayWithKey } from "../document-schema";

export const mockDocuments: DocumentDisplayWithKey[] = [
  {
    id: "1",
    name: "Upload a digital passport photo",
    status: "Pending",
    type: "image",
    serverKey: "digitalPassport",
  },
  {
    id: "2",
    name: "Selfie with your drivers license",
    status: "Pending",
    type: "image",
    serverKey: "selfieWithDl",
  },
  {
    id: "3",
    name: "Vehicle's registration certificate",
    status: "Pending",
    type: "file",
    serverKey: "vehicleReg",
  },
  {
    id: "4",
    name: "Front-view of your driver license",
    status: "Pending",
    type: "image",
    serverKey: "dlFront",
  },
  {
    id: "5",
    name: "Back-view of your driver license",
    status: "Pending",
    type: "image",
    serverKey: "dlBack",
  },
  {
    id: "6",
    name: "Vehicle's Insurance",
    status: "Pending",
    type: "file",
    serverKey: "insurance",
  },
  {
    id: "7",
    name: "Transportation license - Vehicle’s Safety Inspection (according to law and regulations in your country)",
    status: "Pending",
    type: "file",
    serverKey: "vehicleInspection",
  },
];

export function mapStatus(
  doc: { status?: BackendDocumentStatus } | null,
): "Pending" | "Under Review" | "Verified" | "Rejected" {
  if (!doc || !doc.status) return "Pending";

  switch (doc.status) {
    case "pending":
      return "Under Review";
    case "under_review":
      return "Under Review";
    case "verified":
      return "Verified";
    case "rejected":
      return "Rejected";
    default:
      return "Pending";
  }
}
