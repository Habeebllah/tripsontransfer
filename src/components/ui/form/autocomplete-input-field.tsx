"use client";

import React, { useState, useRef, useEffect } from "react";
import InputField from "./input-field";
import { useDebounce } from "@/hooks/use-debounce";
import { useMapAutocomplete } from "@/hooks/use-map-autocomplete";
import {
  UseFormRegisterReturn,
  FieldError,
  UseFormSetValue,
  UseFormWatch,
  FieldValues,
  Path,
  PathValue,
} from "react-hook-form";
import { StaticImageData } from "next/image";
import { useMemo } from "react";
import { cn } from "@/lib/utils";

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
  className?: string; // Add className to props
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
}: AutocompleteInputFieldProps<TFieldValues>) {
  const inputValue = (watch(name) as string) || "";
  const debouncedInputValue = useDebounce(inputValue, 500);

  const [showSuggestionsList, setShowSuggestionsList] = useState(false);
  const [isAddressConfirmed, setIsAddressConfirmed] = useState(false); // New state to track if an address is confirmed
  const componentRef = useRef<HTMLDivElement>(null);

  const { placesLib, suggestions, setSuggestions, resetSession } =
    useMapAutocomplete(debouncedInputValue, isAddressConfirmed); // Pass isAddressConfirmed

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
    setSuggestions([]); // Clear suggestions
    resetSession(); // Reset session token
    setShowSuggestionsList(false); // Close suggestion list
    setIsAddressConfirmed(true); // Mark address as confirmed
  };

  const handleInputChange = useMemo(
    () => (e: React.ChangeEvent<HTMLInputElement>) => {
      setValue(
        name,
        e.target.value as PathValue<TFieldValues, Path<TFieldValues>>,
      );
      setShowSuggestionsList(true);
      setIsAddressConfirmed(false); // Input changed, address is no longer confirmed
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
      />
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
