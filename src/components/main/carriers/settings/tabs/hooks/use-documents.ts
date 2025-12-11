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

