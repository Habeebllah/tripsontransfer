/* eslint-disable react-hooks/exhaustive-deps */
import { useApplication } from "@/context/application-context";
import { handleSuccess } from "@/helpers/status";
import { createCarrierPreferredPickupAction } from "@/lib/actions/carrier.action";
import { showToast } from "@/lib/toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { Country, State, City, IState, ICity } from "country-state-city";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod/v3";

const preferredPickupAreasSchema = z.object({
  country: z.string().min(1, "Country is required"),
  state: z.string().min(1, "State is required"),
  cities: z.array(z.string()).optional(),
});

type PreferredPickupAreasFormValues = z.infer<
  typeof preferredPickupAreasSchema
>;

export default function usePreferredArea() {
  const { refresh } = useRouter();
  const { userInfo } = useApplication();
  const [openModal, setOpenModal] = useState(false);

  /** HELPER: Get country ISO code from country name */
  const getCountryIsoCode = (countryName: string): string | undefined => {
    const country = Country.getAllCountries().find(
      (c) => c.name === countryName,
    );
    return country?.isoCode;
  };

  /** HELPER: Get country name from ISO code */
  const getCountryNameFromIsoCode = (isoCode: string): string | undefined => {
    const country = Country.getCountryByCode(isoCode);
    return country?.name;
  };

  // Get default country name from userInfo (which contains ISO code)
  const defaultCountryName = userInfo?.country
    ? getCountryNameFromIsoCode(userInfo.country) ?? ""
    : "";

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<PreferredPickupAreasFormValues>({
    resolver: zodResolver(preferredPickupAreasSchema),
    defaultValues: {
      country: defaultCountryName,
      state: "",
      cities: [],
    },
  });

  // watched values
  const selectedCountry = watch("country");
  const selectedState = watch("state");
  const selectedCities = watch("cities");

  // typed lists
  const [availableStates, setAvailableStates] = useState<IState[]>([]);
  const [availableCities, setAvailableCities] = useState<ICity[]>([]);

  /** LOAD STATES BASED ON COUNTRY */
  useEffect(() => {
    if (!selectedCountry) {
      setAvailableStates([]);
      setValue("state", "");
      setValue("cities", []);
      return;
    }

    // Convert country name to ISO code for lookup
    const countryIsoCode = getCountryIsoCode(selectedCountry);
    if (!countryIsoCode) {
      setAvailableStates([]);
      setValue("state", "");
      setValue("cities", []);
      return;
    }

    const states: IState[] = State.getStatesOfCountry(countryIsoCode).sort(
      (a, b) => a.name.localeCompare(b.name),
    );

    setAvailableStates(states);
    setValue("state", "");
    setValue("cities", []);
  }, [selectedCountry]);

  /** LOAD CITIES BASED ON STATE */
  useEffect(() => {
    if (!selectedCountry || !selectedState) {
      setAvailableCities([]);
      setValue("cities", []);
      return;
    }

    // Convert country name to ISO code for lookup
    const countryIsoCode = getCountryIsoCode(selectedCountry);
    if (!countryIsoCode) {
      setAvailableCities([]);
      setValue("cities", []);
      return;
    }

    // Get state ISO code from state name
    const stateData = availableStates.find((s) => s.name === selectedState);
    if (!stateData) {
      setAvailableCities([]);
      setValue("cities", []);
      return;
    }

    const cities: ICity[] = City.getCitiesOfState(
      countryIsoCode,
      stateData.isoCode,
    ).sort((a, b) => a.name.localeCompare(b.name));

    setAvailableCities(cities);

    // keep only valid cities
    setValue(
      "cities",
      (selectedCities || []).filter((c) => cities.some((ct) => ct.name === c)),
    );
  }, [selectedCountry, selectedState, availableStates]);

  /** REMOVE A CITY */
  const handleRemoveCity = (cityToRemove: string) => {
    setValue(
      "cities",
      selectedCities?.filter((c) => c !== cityToRemove),
    );
  };

  /** COUNTRY OPTIONS */
  const countryOptions = Country.getAllCountries()
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((country) => ({
      name: country.name,
      value: country.name,
    }));

  /** STATE OPTIONS */
  const stateOptions = availableStates.map((state) => ({
    name: state.name,
    value: state.name,
  }));

  /** CITY OPTIONS */
  const cityOptions = availableCities.map((city) => ({
    name: city.name,
    value: city.name,
  }));

  const onSubmit = async (data: PreferredPickupAreasFormValues) => {
    try {
      const payload: CarrierPreferredPickupAreaPayload = {
        country: data.country,
        state: data.state,
        cities: Object.fromEntries((data.cities ?? []).map((c, i) => [i, c])),
      };

      const response = await createCarrierPreferredPickupAction(payload);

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
