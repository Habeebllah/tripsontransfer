/* eslint-disable react-hooks/exhaustive-deps */
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  LegalEntityCarrierFormSchema,
  LegalEntityCarrierFormSchemaType,
} from "../schemas";
import { showToast } from "@/lib/toast";
import { Country, State, City, IState, ICity } from "country-state-city";
import { useState, useEffect } from "react";
import { useApplication } from "@/context/application-context";
import { useAuthentication } from "@/context/authenticaion-context";

export const useLegalEntityCarrierForm = () => {
  const { userInfo } = useApplication();
  const { user } = useAuthentication();

  const {
    control,
    handleSubmit,
    formState: { isSubmitting, isValid, errors },
    register,
    reset,
    setValue,
    watch,
  } = useForm<LegalEntityCarrierFormSchemaType>({
    resolver: zodResolver(LegalEntityCarrierFormSchema),
    mode: "onChange",
    defaultValues: {
      country: userInfo?.country ?? "",
      state: "",
      city: "",
      residentialAddress: "",
      fullName: user?.fullname ?? "",
      registrationNumber: "",
      taxIdentificationNumber: "",
      language: "",
      companyResidentialAddress: "",
    },
  });

  // Watch fields
  const selectedCountry = watch("country");
  const selectedState = watch("state");
  const selectedCity = watch("city");

  // Typed data lists
  const [availableStates, setAvailableStates] = useState<IState[]>([]);
  const [availableCities, setAvailableCities] = useState<ICity[]>([]);

  // Load states when country changes
  useEffect(() => {
    if (!selectedCountry) {
      setAvailableStates([]);
      setValue("state", "");
      setValue("city", "");
      return;
    }

    const states = State.getStatesOfCountry(selectedCountry).sort((a, b) =>
      a.name.localeCompare(b.name),
    );

    setAvailableStates(states);

    // Reset state + city when the country changes
    setValue("state", "");
    setValue("city", "");
  }, [selectedCountry]);

  // Load cities when state changes
  useEffect(() => {
    if (!selectedCountry || !selectedState) {
      setAvailableCities([]);
      setValue("city", "");
      return;
    }

    const cities = City.getCitiesOfState(selectedCountry, selectedState).sort(
      (a, b) => a.name.localeCompare(b.name),
    );

    setAvailableCities(cities);

    // Reset city if no longer valid
    const selectedCity = watch("city");
    if (!cities.some((c) => c.name === selectedCity)) {
      setValue("city", "");
    }
  }, [selectedCountry, selectedState]);

  // Options for UI selects
  const countryOptions = Country.getAllCountries()
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((c) => ({
      name: c.name,
      value: c.isoCode,
    }));

  const stateOptions = availableStates.map((state) => ({
    name: state.name,
    value: state.isoCode,
  }));

  const cityOptions = availableCities.map((city) => ({
    name: city.name,
    value: city.name,
  }));

  const onSubmit = async (data: LegalEntityCarrierFormSchemaType) => {
    console.log("Legal Entity Carrier Profile Data:", data);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    showToast("Updated legal entity carrier profile successfully");
  };

  return {
    control,
    isValid,
    isSubmitting,
    onSubmit: handleSubmit(onSubmit),
    register,
    errors,
    reset,
    setValue,
    watch,

    // Select dropdown values
    countryOptions,
    stateOptions,
    cityOptions,

    selectedCountry,
    selectedState,
    selectedCity,
  };
};
