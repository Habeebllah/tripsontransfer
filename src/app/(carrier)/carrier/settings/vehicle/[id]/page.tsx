import { redirect } from "next/navigation";
import { use } from "react";

export default function Page(props: { params: Promise<{ id: string }> }) {
  const { id } = use(props.params);
  return redirect(`/carrier/settings/vehicle/${id}/edit`);
}
