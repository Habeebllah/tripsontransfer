import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  IndividualCarrierFormSchema,
  IndividualCarrierFormSchemaType,
} from "../schemas";
import { showToast } from "@/lib/toast";
import { Country, State, City, IState, ICity } from "country-state-city";
import { useState, useEffect, useMemo } from "react";
import { useAuthentication } from "@/context/authenticaion-context";
import { createCarrierIndividualProfileAction } from "@/lib/actions/carrier.action";

export const useIndividualCarrierForm = (
  profile: IndividualCarrierData | null,
) => {
  const { user } = useAuthentication();

  const normalizedProfile = useMemo(() => {
    if (!profile) return null;

    const allCountries = Country.getAllCountries();
    const foundCountry = allCountries.find(
      (c) =>
        c.isoCode === profile.country ||
        c.name.toLowerCase() === profile.country?.toLowerCase(),
    );
    const countryValue = foundCountry ? foundCountry.isoCode : profile.country;

    let stateValue = profile.state;
    if (countryValue) {
      const states = State.getStatesOfCountry(countryValue);
      const foundState = states.find(
        (s) =>
          s.isoCode === profile.state ||
          s.name.toLowerCase() === profile.state?.toLowerCase(),
      );
      if (foundState) {
        stateValue = foundState.isoCode;
      }
    }

    let cityValue = profile.city;
    if (countryValue && stateValue) {
      const cities = City.getCitiesOfState(countryValue, stateValue);
      const foundCity = cities.find(
        (c) => c.name.toLowerCase() === profile.city?.toLowerCase(),
      );
      if (foundCity) {
        cityValue = foundCity.name;
      }
    }

    return {
      ...profile,
      country: countryValue,
      state: stateValue,
      city: cityValue,
    };
  }, [profile]);

  const {
    control,
    handleSubmit,
    formState: { isSubmitting, isValid, errors },
    register,
    reset,
    setValue,
    watch,
    getValues,
  } = useForm<IndividualCarrierFormSchemaType>({
    resolver: zodResolver(IndividualCarrierFormSchema),
    mode: "onChange",
    defaultValues: {
      country: normalizedProfile?.country ?? "",
      state: normalizedProfile?.state ?? "",
      city: normalizedProfile?.city ?? "",
      fullName: normalizedProfile?.fullname ?? user?.fullname ?? "",
      taxIdentificationNumber: normalizedProfile?.tax_number ?? "",
      language: normalizedProfile?.languages ?? [],
      residentialAddress: normalizedProfile?.address ?? "",
      phone: normalizedProfile?.phone ?? user?.phone ?? "",
      email: normalizedProfile?.email ?? user?.email ?? "",
    },
  });

  useEffect(() => {
    if (normalizedProfile) {
      reset({
        country: normalizedProfile.country,
        state: normalizedProfile.state,
        city: normalizedProfile.city,
        fullName: normalizedProfile.fullname,
        email: normalizedProfile.email,
        phone: normalizedProfile.phone,
        residentialAddress: normalizedProfile.address,
        taxIdentificationNumber: normalizedProfile.tax_number ?? "",
        language: normalizedProfile.languages ?? [],
      });
    }
  }, [normalizedProfile, reset]);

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

    const currentState = getValues("state");

    if (
      normalizedProfile &&
      currentState === normalizedProfile.state &&
      selectedCountry === normalizedProfile.country
    ) {
      return;
    }

    const isStateValid = states.some((state) => state.isoCode === currentState);
    if (!isStateValid) {
      setValue("state", "");
      setValue("city", "");
    }
  }, [selectedCountry, setValue, getValues, normalizedProfile]);

  // Load cities when state changes
  useEffect(() => {
    const currentCity = getValues("city");

    if (!selectedCountry || !selectedState) {
      setAvailableCities([]);
      if (
        normalizedProfile &&
        currentCity === normalizedProfile.city &&
        selectedCountry === normalizedProfile.country
      ) {
        return;
      }
      setValue("city", "");
      return;
    }

    const cities = City.getCitiesOfState(selectedCountry, selectedState).sort(
      (a, b) => a.name.localeCompare(b.name),
    );

    setAvailableCities(cities);

    if (
      normalizedProfile &&
      currentCity === normalizedProfile.city &&
      selectedCountry === normalizedProfile.country &&
      selectedState === normalizedProfile.state
    ) {
      return;
    }

    // Reset city if no longer valid
    if (!cities.some((c) => c.name === currentCity)) {
      setValue("city", "");
    }
  }, [selectedCountry, selectedState, setValue, getValues, normalizedProfile]);

  // Options for UI selects
  const countryOptions = useMemo(
    () =>
      Country.getAllCountries()
        .sort((a, b) => a.name.localeCompare(b.name))
        .map((c) => ({
          name: c.name,
          value: c.isoCode,
        })),
    [],
  );

  const stateOptions = availableStates.map((state) => ({
    name: state.name,
    value: state.isoCode,
  }));

  const cityOptions = useMemo(() => {
    const options = availableCities.map((city) => ({
      name: city.name,
      value: city.name,
    }));

    if (selectedCity && !options.some((o) => o.value === selectedCity)) {
      options.unshift({
        name: selectedCity,
        value: selectedCity,
      });
    }

    return options;
  }, [availableCities, selectedCity]);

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
    } catch {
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
