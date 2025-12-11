"use client";

import { useAuthentication } from "@/context/authenticaion-context";
import InviteUserAction from "./invite-user-action";

export default function RenderEmptyDriverButton() {
  const { user } = useAuthentication();

  if (!user) return;

  return <InviteUserAction driverId={user.id} />;
}
