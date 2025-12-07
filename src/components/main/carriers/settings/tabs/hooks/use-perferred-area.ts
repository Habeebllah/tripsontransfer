import { useApplication } from "@/context/application-context";
import { showToast } from "@/lib/toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { Country, IState, State } from "country-state-city";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod/v3";

const preferredPickupAreasSchema = z.object({
  country: z.string().min(1, "Country of operation is required"),
  states: z.array(z.string()).optional(),
});

type PreferredPickupAreasFormValues = z.infer<
  typeof preferredPickupAreasSchema
>;

export default function usePerferredArea() {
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
      states: [],
    },
  });

  const selectedCountryIsoCode = watch("country");
  const selectedStates = watch("states");
  const [availableStates, setAvailableStates] = useState<IState[]>([]);

  useEffect(() => {
    if (!selectedCountryIsoCode) {
      setAvailableStates([]);
      setValue("states", []);
      return;
    }

    const states = State.getStatesOfCountry(selectedCountryIsoCode).sort(
      (a: IState, b: IState) => a.name.localeCompare(b.name),
    );

    setAvailableStates(states);

    setValue(
      "states",
      (selectedStates || []).filter((s) => states.some((st) => st.name === s)),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCountryIsoCode]);

  const handleRemoveState = (stateToRemove: string) => {
    setValue(
      "states",
      selectedStates?.filter((s) => s !== stateToRemove),
    );
  };

  const allCountries = Country.getAllCountries().sort(
    (a: { name: string }, b: { name: string }) => a.name.localeCompare(b.name),
  );

  const countryOptions = allCountries.map((country) => ({
    name: country.name,
    value: country.isoCode,
  }));

  const stateOptions = availableStates.map((state) => ({
    name: state.name,
    value: state.name,
  }));

  const onSubmit = (data: PreferredPickupAreasFormValues) => {
    showToast("Submitted!");
    console.log(data);
  };

  return {
    onSubmit: handleSubmit(onSubmit),
    control,
    countryOptions,
    errors,
    selectedCountryIsoCode,
    selectedStates,
    handleRemoveState,
    isSubmitting,
    stateOptions,
  };
}
