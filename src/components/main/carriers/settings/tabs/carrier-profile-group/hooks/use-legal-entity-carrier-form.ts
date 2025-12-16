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
import { createCarrierLegalProfileAction } from "@/lib/actions/carrier.action";

export const useLegalEntityCarrierForm = (profile: LegalCarrierData | null) => {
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
      fullName: user?.fullname ?? "",
      phone: user?.phone ?? "",
      email: user?.email ?? "",
      companyName: "",
      registrationNumber: "",
      taxIdentificationNumber: "",
      language: profile?.languages ?? [],
      residentialAddress: "",
      companyResidentialAddress: "",
    },
  });

  useEffect(() => {
    if (profile) {
      reset({
        country: profile.country,
        state: profile.state,
        city: profile.city,
        fullName: profile.account_handler_fullname,
        email: profile.email,
        phone: profile.phone,
        residentialAddress: profile.account_handler_address,
        companyName: profile.company_name,
        registrationNumber: profile.company_registration_number ?? "",
        companyResidentialAddress: profile.company_address,
        taxIdentificationNumber: profile.company_tax_number ?? "",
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

  const onSubmit = async (data: LegalEntityCarrierFormSchemaType) => {
    try {
      const payload: CarrierLegalProfilePayload = {
        account_handler_fullname: data.fullName,
        account_handler_address: data.residentialAddress,
        company_name: data.companyName,
        email: data.email,
        phone: data.phone,
        company_address: data.companyResidentialAddress,
        city: data.city,
        state: data.state,
        country: data.country,
        company_registration_number: data.registrationNumber,
        company_tax_number: data.taxIdentificationNumber,
        languages: data.language,
      };

      const response = await createCarrierLegalProfileAction(payload);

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
