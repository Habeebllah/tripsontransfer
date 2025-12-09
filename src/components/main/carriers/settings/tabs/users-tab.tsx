"use client";
import { Search } from "lucide-react";
import InviteUserAction from "../actions/invite-user-action";
import { useAuthentication } from "@/context/authenticaion-context";

export default function UsersTab() {
  const { user } = useAuthentication();

  return (
    <div className="col-center gap-5">
      <h2 className="text-xl font-semibold text-black">Users</h2>
      <div className="relative w-full py-3">
        <Search className="text-muted-foreground absolute top-[40%] left-[2%] h-4 w-4" />
        <input
          type="text"
          placeholder="search email, phone or name"
          className="border-input bg-Grey-10 ring-offset-Grey-100 placeholder:text-Grey-300 focus-visible:ring-ring flex h-10 w-full rounded-md border px-3 py-2 pl-8 text-sm file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
          // value={searchTerm}
          // onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          //   setSearchTerm(e.target.value)
          // }
        />
      </div>
      {user && (
        <div className="col-start w-full gap-5">
          <div className="col-start border-Grey-100 mb-4 w-full gap-4 rounded-xl border px-3 py-4">
            <span className="text-Grey-900 text-sm font-normal">
              Admin, Carrier’s manager, Driver
            </span>
            <h2 className="text-Grey-900 text-lg font-medium md:text-xl">
              {user.fullname ?? ""}
            </h2>
            <div className="flex flex-wrap items-start justify-start gap-2 sm:items-center">
              <h4 className="border-Grey-100 bg-Grey-10 text-Grey-900 rounded-lg border px-2 py-1.5 text-sm font-semibold md:text-base">
                {user.phone ?? ""}
              </h4>
              <p className="text-Grey-900 text-sm font-medium md:text-base">
                {user.email ?? ""}
              </p>
            </div>
          </div>
          <InviteUserAction user={user} />
        </div>
      )}
    </div>
  );
}
