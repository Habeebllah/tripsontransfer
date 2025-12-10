import { getVehicleDriverApi } from "@/services/apis/carrier.api";
import ErrorUI from "@/components/ui/error-ui/error-ui";
import EmptyUI from "@/components/ui/empty-ui/empty-ui";
import RenderEmptyDriverButton from "../actions/render-empty-driver-button";
import DeleteDriverUnderMeModal from "./modals/delete-driver-under-me-modal";

export default async function UsersTab() {
  const rsp = await getVehicleDriverApi();

  if (!rsp.ok) {
    const code = rsp.body.code;
    const message = rsp.body.message;
    const description = rsp.body.message;

    const errorDetails = {
      code,
      message,
      description,
    };

    return (
      <div className="col-center gap-5">
        <h2 className="text-xl font-semibold text-black">Drivers Under me</h2>
        <div className="w-full flex-1 space-y-6 bg-white group-has-data-pending/pending:animate-pulse">
          <ErrorUI {...errorDetails} />
        </div>
      </div>
    );
  }

  const drivers = rsp.body.results;

  return (
    <div className="col-center gap-5">
      <h2 className="text-xl font-semibold text-black">Drivers Under me</h2>
      {/* <div className="relative w-full py-3">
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
      </div> */}
      {drivers.length === 0 ? (
        <div className="w-full rounded-lg bg-white">
          <EmptyUI content="No drivers yet" />
          <RenderEmptyDriverButton />
        </div>
      ) : (
        drivers.map((user) => (
          <div key={user.id} className="col-start relative w-full gap-5">
            <div className="absolute top-2 right-4">
              <DeleteDriverUnderMeModal
                id={String(user.id)}
                name={`${user.fullname}`}
              />
            </div>
            <div className="col-start border-Grey-100 mb-4 w-full gap-4 rounded-xl border px-3 py-4">
              <span className="text-Grey-900 text-sm font-normal capitalize">
                {user.role}
              </span>
              <h2 className="text-Grey-900 text-lg font-medium md:text-xl">
                {user.fullname ?? ""}
              </h2>
              <div className="flex flex-wrap items-start justify-start gap-2 sm:items-center">
                {/* <h4 className="border-Grey-100 bg-Grey-10 text-Grey-900 rounded-lg border px-2 py-1.5 text-sm font-semibold md:text-base">
                  {user.email ?? ""}
                </h4> */}
                <p className="text-Grey-900 text-sm font-medium md:text-base">
                  {user.email ?? ""}
                </p>
              </div>
            </div>
            <RenderEmptyDriverButton />
          </div>
        ))
      )}
    </div>
  );
}
