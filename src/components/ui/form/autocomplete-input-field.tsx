"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import InputField from "./input-field";
import { useDebounce } from "@/hooks/use-debounce";
import { useMapAutocomplete } from "@/hooks/use-map-autocomplete";
import {
  FieldError,
  FieldValues,
  Path,
  PathValue,
  UseFormRegisterReturn,
  UseFormSetValue,
  UseFormWatch,
} from "react-hook-form";
import { StaticImageData } from "next/image";
import { cn } from "@/lib/utils";
import { Locate, X } from "lucide-react";
import { useMapsLibrary } from "@vis.gl/react-google-maps";
import { showToast } from "@/lib/toast";

type AutocompleteInputFieldProps<
  TFieldValues extends FieldValues = FieldValues,
> = {
  label: string;
  placeholder: string;
  icon: string | StaticImageData;
  errorMessage?: FieldError;
  register: UseFormRegisterReturn;
  setValue: UseFormSetValue<TFieldValues>;
  watch: UseFormWatch<TFieldValues>;
  name: Path<TFieldValues>;
  inputClassName?: string;
  className?: string;
  useCurrentLocation?: boolean;
  currentLocationText?: string;
};

export default function AutocompleteInputField<
  TFieldValues extends FieldValues = FieldValues,
>({
  label,
  placeholder,
  icon,
  errorMessage,
  register,
  setValue,
  watch,
  name,
  inputClassName,
  className,
  useCurrentLocation = false,
  currentLocationText = "Use current location",
}: AutocompleteInputFieldProps<TFieldValues>) {
  const inputValue = (watch(name) as string) || "";
  const debouncedInputValue = useDebounce(inputValue, 500);

  const [showSuggestionsList, setShowSuggestionsList] = useState(false);
  const [isAddressConfirmed, setIsAddressConfirmed] = useState(false);
  const componentRef = useRef<HTMLDivElement>(null);

  const { placesLib, suggestions, setSuggestions } = useMapAutocomplete(
    debouncedInputValue,
    isAddressConfirmed,
  );
  const geocodingLib = useMapsLibrary("geocoding");

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        componentRef.current &&
        !componentRef.current.contains(event.target as Node)
      ) {
        setShowSuggestionsList(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [componentRef]);

  const handleGetCurrentLocation = () => {
    if (!navigator.geolocation) {
      showToast("Geolocation is not supported by this browser.", "error");
      return;
    }

    if (!geocodingLib) {
      showToast("Geocoding service is not available.", "error");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        try {
          const geocoder = new geocodingLib.Geocoder();
          const latlng = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };
          geocoder.geocode({ location: latlng }, (results, status) => {
            if (status === "OK" && results?.[0]) {
              if (results?.[0]) {
                setValue(
                  name,
                  results[0].formatted_address as PathValue<
                    TFieldValues,
                    Path<TFieldValues>
                  >,
                );
                setShowSuggestionsList(false);
                setIsAddressConfirmed(true);
              } else {
                alert("No results found for your location.");
              }
            } else {
              showToast(`Location search failed: ${status}`, "error");
            }
          });
        } catch {
          showToast("Service error. Check Google Console Billing.", "error");
        }
      },
      () => {
        showToast("Service error. Check Google Console Billing.", "error");
      },
    );
  };

  const handleSelectSuggestion = (
    suggestion: google.maps.places.AutocompleteSuggestion,
  ) => {
    if (!placesLib) return;
    if (!suggestion.placePrediction) return;

    setValue(
      name,
      suggestion.placePrediction?.text.text as PathValue<
        TFieldValues,
        Path<TFieldValues>
      >,
    );
    setSuggestions([]);
    setShowSuggestionsList(false);
    setIsAddressConfirmed(true);
  };

  const handleInputChange = useMemo(
    () => (e: React.ChangeEvent<HTMLInputElement>) => {
      setValue(
        name,
        e.target.value as PathValue<TFieldValues, Path<TFieldValues>>,
      );
      setShowSuggestionsList(true);
      setIsAddressConfirmed(false);
      // resetSession();
    },
    [setValue, name],
  );

  return (
    <div className={cn("relative", className)} ref={componentRef}>
      <InputField
        icon={icon}
        showIcon={true}
        label={label}
        placeholder={placeholder}
        type="text"
        {...register}
        onChange={handleInputChange}
        onFocus={() => setShowSuggestionsList(true)}
        errorMessage={errorMessage}
        inputClassName={inputClassName}
        showRenderLabel={useCurrentLocation}
        renderLabel={
          <button
            type="button"
            className="flex-center text-Secondary-900 gap-1 text-sm font-semibold"
            onClick={handleGetCurrentLocation}
          >
            <Locate className="size-5" />
            <span>{currentLocationText}</span>
          </button>
        }
      />
      {inputValue.length > 0 && (
        <button
          type="button"
          onClick={() => {
            setValue(name, "" as PathValue<TFieldValues, Path<TFieldValues>>);
            setSuggestions([]);
            setShowSuggestionsList(false);
            setIsAddressConfirmed(false);
          }}
          className="bg-Grey-10 text-Grey-700 hover:text-Grey-900 flex-center absolute top-12.75 right-0 h-10 w-12 -translate-y-1/2"
        >
          <X className="size-4 md:size-6" />
        </button>
      )}
      {suggestions.length > 0 &&
        showSuggestionsList &&
        debouncedInputValue.length > 0 &&
        !isAddressConfirmed && (
          <ul className="absolute z-10 mt-1 max-h-60 w-full overflow-y-auto rounded-lg border border-gray-300 bg-white shadow-lg">
            {suggestions.map((suggestion, index) => (
              <li
                key={index}
                className="cursor-pointer p-2 hover:bg-gray-100"
                onClick={() => handleSelectSuggestion(suggestion)}
              >
                {suggestion.placePrediction?.text.text}
                <span className="text-sm text-gray-500">
                  {suggestion.placePrediction?.secondaryText?.text}
                </span>
              </li>
            ))}
          </ul>
        )}
    </div>
  );
}
