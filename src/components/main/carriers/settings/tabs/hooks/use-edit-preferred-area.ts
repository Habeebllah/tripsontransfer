/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod/v3";
import { Country, State, City, IState, ICity } from "country-state-city";
import { zodResolver } from "@hookform/resolvers/zod";
import { showToast } from "@/lib/toast";
import { editCarrierPreferredPickupAction } from "@/lib/actions/carrier.action";
import { handleSuccess } from "@/helpers/status";
import { useRouter } from "next/navigation";

const preferredPickupAreasSchema = z.object({
  country: z.string().min(1, "Country is required"),
  state: z.string().min(1, "State is required"),
  cities: z.array(z.string()).optional(),
});

export type PreferredPickupAreasFormValues = z.infer<
  typeof preferredPickupAreasSchema
>;

export function useEditPreferredArea(area: CarrierPreferredPickupArea) {
  const { refresh } = useRouter();
  const [openModal, setOpenModal] = useState(false);
  const mappedCities = Object.values(area.cities ?? {});

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<PreferredPickupAreasFormValues>({
    resolver: zodResolver(preferredPickupAreasSchema),
    defaultValues: {
      country: area.country,
      state: area.state,
      cities: mappedCities,
    },
  });

  // watch fields
  const selectedCountry = watch("country");
  const selectedState = watch("state");
  const selectedCities = watch("cities");

  // state lists
  const [availableStates, setAvailableStates] = useState<IState[]>([]);
  const [availableCities, setAvailableCities] = useState<ICity[]>([]);

  /** LOAD STATES */
  useEffect(() => {
    if (!selectedCountry) return;

    const states = State.getStatesOfCountry(selectedCountry).sort((a, b) =>
      a.name.localeCompare(b.name),
    );

    setAvailableStates(states);
  }, [selectedCountry]);

  /** LOAD CITIES */
  useEffect(() => {
    if (!selectedCountry || !selectedState) return;

    const cities = City.getCitiesOfState(selectedCountry, selectedState).sort(
      (a, b) => a.name.localeCompare(b.name),
    );

    setAvailableCities(cities);

    // keep only valid cities
    setValue(
      "cities",
      (selectedCities || []).filter((c) => cities.some((ct) => ct.name === c)),
    );
  }, [selectedCountry, selectedState]);

  /** REMOVE CITY */
  const handleRemoveCity = (cityToRemove: string) => {
    setValue(
      "cities",
      selectedCities?.filter((c) => c !== cityToRemove),
    );
  };

  /** OPTIONS */
  const countryOptions = Country.getAllCountries()
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((c) => ({ name: c.name, value: c.isoCode }));

  const stateOptions = availableStates.map((s) => ({
    name: s.name,
    value: s.isoCode,
  }));

  const cityOptions = availableCities.map((c) => ({
    name: c.name,
    value: c.name,
  }));

  const onSubmit = async (data: PreferredPickupAreasFormValues) => {
    try {
      const payload: CarrierPreferredPickupAreaPayload = {
        country: data.country,
        state: data.state,
        cities: Object.fromEntries((data.cities ?? []).map((c, i) => [i, c])),
      };

      const response = await editCarrierPreferredPickupAction(
        String(area.id),
        payload,
      );

      if (response.error) {
        showToast(response.message, "error");
      } else {
        handleSuccess(response.message);
        setOpenModal(false);
        refresh();
      }
    } catch (error: unknown) {
      let errorMessage = "Something went wrong";
      if (error instanceof Error) {
        errorMessage = error.message;
      }
      showToast(errorMessage, "error");
    }
  };

  return {
    onSubmit: handleSubmit(onSubmit),
    control,
    errors,
    isSubmitting,

    selectedCountry,
    selectedState,
    selectedCities,

    countryOptions,
    stateOptions,
    cityOptions,

    handleRemoveCity,
    openModal,
    setOpenModal,
  };
}
