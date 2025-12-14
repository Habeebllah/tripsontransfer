import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  IndividualCarrierFormSchema,
  IndividualCarrierFormSchemaType,
} from "../schemas";
import { showToast } from "@/lib/toast";
import { Country, State, City, IState, ICity } from "country-state-city";
import { useState, useEffect } from "react";
import { useApplication } from "@/context/application-context";
import { useAuthentication } from "@/context/authenticaion-context";
import { createCarrierIndividualProfileAction } from "@/lib/actions/carrier.action";

export const useIndividualCarrierForm = (
  profile: IndividualCarrierData | null,
) => {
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
  } = useForm<IndividualCarrierFormSchemaType>({
    resolver: zodResolver(IndividualCarrierFormSchema),
    mode: "onChange",
    defaultValues: {
      country: userInfo?.country ?? "",
      state: "",
      city: "",
      fullName: user?.fullname ?? "",
      taxIdentificationNumber: "",
      language: profile?.languages ?? [],
      residentialAddress: "",
      phone: user?.phone ?? "",
      email: user?.email ?? "",
    },
  });

  useEffect(() => {
    if (profile) {
      reset({
        country: profile.country,
        state: profile.state,
        city: profile.city,
        fullName: profile.fullname,
        email: profile.email,
        phone: profile.phone,
        residentialAddress: profile.address,
        taxIdentificationNumber: profile.tax_number ?? "",
        language: profile.languages ?? [],
      });
    }
  }, [profile, reset]);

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
  }, [selectedCountry, setValue]);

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
  }, [selectedCountry, selectedState, setValue, watch]);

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

  const onSubmit = async (data: IndividualCarrierFormSchemaType) => {
    try {
      const payload: CarrierProfilePayload = {
        country: data.country,
        state: data.state,
        city: data.city,
        address: data.residentialAddress,
        email: data.email,
        phone: data.phone,
        fullname: data.fullName,
        tax_number: data.taxIdentificationNumber,
        languages: data.language,
      };
      const response = await createCarrierIndividualProfileAction(payload);

      if (response.error) {
        showToast(response.message, "error");
      } else {
        showToast(
          response.message ||
            "Carrier individual profile Updated successfully!",
        );
      }
    } catch (error) {
      console.log("🚀 ~ onSubmit ~ error:", error);
      showToast("Something went wrong", "error");
    }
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
