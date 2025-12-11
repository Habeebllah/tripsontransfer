import { useState, useEffect } from "react";
import { DocumentDisplay } from "../document-schema";

const mockDocuments: DocumentDisplay[] = [
  {
    id: "1332",
    name: "Upload a digital passport photo",
    status: "Pending",
    type: "image",
  },
  {
    id: "1",
    name: "Selfie with your drivers license",
    status: "Pending",
    type: "image",
  },
  {
    id: "2",
    name: "Vehicle's registration certificate",
    status: "Pending",
    type: "file",
  },
  {
    id: "3",
    name: "Front-view of your driver license",
    status: "Pending",
    type: "image",
  },
  {
    id: "4",
    name: "Back-view of your driver license",
    status: "Pending",
    type: "image",
  },
  { id: "5", name: "Vehicle's Insurance", status: "Pending", type: "file" },
  {
    id: "7",
    name: "Transportation license- Vehicle’s Safety Inspection / Road Worthiness (according to law and regulations in your country)",
    status: "Pending",
    type: "file",
  },
];

export const useDocuments = () => {
  const [documents, setDocuments] = useState<DocumentDisplay[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Simulate API call
    const fetchDocuments = async () => {
      try {
        setLoading(true);
        setError(null);
        // In a real application, you would fetch data from an API here
        await new Promise((resolve) => setTimeout(resolve, 500)); // Simulate network delay
        setDocuments(mockDocuments);
      } catch (err) {
        setError("Failed to fetch documents.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDocuments();
  }, []);

  const updateDocumentStatus = (
    id: string,
    newStatus: DocumentDisplay["status"],
  ) => {
    setDocuments((prevDocuments) =>
      prevDocuments.map((doc) =>
        doc.id === id ? { ...doc, status: newStatus } : doc,
      ),
    );
  };

  return { documents, loading, error, updateDocumentStatus };
};
