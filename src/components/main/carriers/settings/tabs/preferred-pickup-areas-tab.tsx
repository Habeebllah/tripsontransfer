import ErrorUI from "@/components/ui/error-ui/error-ui";
import CreatePreferredPickupModal from "./modals/create-preferred-pickup-modal";
import { getPreferredPickupAreasApi } from "@/services/apis/carrier.api";
import EmptyUI from "@/components/ui/empty-ui/empty-ui";
import { getCountryName, getStateName, mapCities } from "@/helpers/location";
import EditPreferredPickupModal from "./modals/edit-preferred-pickup-modal";
import DeletePreferredPickUpModal from "./modals/delete-preferred-pickup-modal";

export default async function PreferredPickupAreasTab() {
  const rsp = await getPreferredPickupAreasApi();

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
        <h2 className="text-xl font-semibold text-black">
          Preferred Pickup Areas
        </h2>
        <div className="w-full flex-1 space-y-6 bg-white group-has-data-pending/pending:animate-pulse">
          <ErrorUI {...errorDetails} />
        </div>
      </div>
    );
  }

  const preferredPickupAreas = rsp.body.results;

  return (
    <div className="col-center gap-5 rounded-lg">
      <h2 className="text-2xl font-bold text-gray-800">
        Preferred Pickup Areas
      </h2>
      {preferredPickupAreas.length === 0 ? (
        <div className="w-full rounded-lg bg-white">
          <EmptyUI content="No preferred areas added yet" />
        </div>
      ) : (
        preferredPickupAreas.map((area) => (
          <div key={area.id} className="col-start w-full gap-5">
            <div className="border-Grey-100 mb-4 grid w-full grid-cols-2 gap-4 rounded-xl border px-3 py-4">
              <div className="col-start">
                <h3 className="text-Grey-600 text-sm font-normal">Country</h3>
                <span className="text-Grey-900 text-base font-semibold md:text-lg">
                  {getCountryName(area.country)}
                </span>
              </div>
              <div className="col-start">
                <h3 className="text-Grey-600 text-sm font-normal">State</h3>
                <h2 className="text-Grey-900 text-base font-semibold md:text-lg">
                  {getStateName(area.country, area.state)}
                </h2>
              </div>
              <div className="col-start w-full gap-1">
                <h3 className="text-Grey-600 text-sm font-normal">Cities</h3>
                <div className="flex flex-wrap items-start justify-start gap-2 sm:items-center">
                  {mapCities(area.cities).map((city) => (
                    <h4
                      key={city}
                      className="border-Secondary-900 bg-Secondary-900 rounded-full border px-2 py-1 text-sm font-semibold text-white"
                    >
                      {city}
                    </h4>
                  ))}
                </div>
              </div>
              <div className="flex w-full items-center justify-end gap-2">
                <EditPreferredPickupModal area={area} />
                <DeletePreferredPickUpModal
                  id={String(area.id)}
                  name={`${getCountryName(area.country)}`}
                />
              </div>
            </div>
          </div>
        ))
      )}
      <CreatePreferredPickupModal />
    </div>
  );
}
