import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Order Details",
};

export default async function page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return <div>page {id}</div>;
}
