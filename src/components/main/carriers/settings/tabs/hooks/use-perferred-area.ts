/* eslint-disable react-hooks/exhaustive-deps */
import { useApplication } from "@/context/application-context";
import { showToast } from "@/lib/toast";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Country,
  State,
  City,
  IState,
  ICity,
} from "country-state-city";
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
  const { userInfo } = useApplication();

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<PreferredPickupAreasFormValues>({
    resolver: zodResolver(preferredPickupAreasSchema),
    defaultValues: {
      country: userInfo?.country ?? "",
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

    const states: IState[] = State.getStatesOfCountry(selectedCountry).sort(
      (a, b) => a.name.localeCompare(b.name)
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

    const cities: ICity[] = City.getCitiesOfState(
      selectedCountry,
      selectedState
    ).sort((a, b) => a.name.localeCompare(b.name));

    setAvailableCities(cities);

    // keep only valid cities
    setValue(
      "cities",
      (selectedCities || []).filter((c) =>
        cities.some((ct) => ct.name === c)
      )
    );
  }, [selectedCountry, selectedState]);

  /** REMOVE A CITY */
  const handleRemoveCity = (cityToRemove: string) => {
    setValue(
      "cities",
      selectedCities?.filter((c) => c !== cityToRemove)
    );
  };

  /** COUNTRY OPTIONS */
  const countryOptions = Country.getAllCountries()
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((country) => ({
      name: country.name,
      value: country.isoCode,
    }));

  /** STATE OPTIONS */
  const stateOptions = availableStates.map((state) => ({
    name: state.name,
    value: state.isoCode,
  }));

  /** CITY OPTIONS */
  const cityOptions = availableCities.map((city) => ({
    name: city.name,
    value: city.name,
  }));

  /** SUBMIT HANDLER */
  const onSubmit = (data: PreferredPickupAreasFormValues) => {
    showToast("Submitted!");
    console.log("Form Data:", data);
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
  };
}
