"use client";

import React, { useState, useRef, useEffect } from "react";
import InputField from "./input-field";
import { useDebounce } from "@/hooks/use-debounce";
import { useMapAutocomplete } from "@/hooks/use-map-autocomplete";
import { UseFormRegisterReturn, FieldError, UseFormSetValue, UseFormWatch } from "react-hook-form";
import { StaticImageData } from "next/image";
import { useMemo } from "react";
import { RideSchemaType } from "@/components/main/landing/tabs/schemas";

type AutocompleteInputFieldProps = {
  label: string;
  placeholder: string;
  icon: string | StaticImageData;
  errorMessage?: FieldError;
  register: UseFormRegisterReturn;
  setValue: UseFormSetValue<RideSchemaType>;
  watch: UseFormWatch<RideSchemaType>;
  name: "from" | "to"; // Restrict to string fields "from" or "to"
  inputClassName?: string;
};

export default function AutocompleteInputField({
  label,
  placeholder,
  icon,
  errorMessage,
  register,
  setValue,
  watch,
  name,
  inputClassName,
}: AutocompleteInputFieldProps) {
  const inputValue = watch(name) || "";
  const debouncedInputValue = useDebounce(inputValue, 500);

  const [showSuggestionsList, setShowSuggestionsList] = useState(false);
  const componentRef = useRef<HTMLDivElement>(null);

  const { placesLib, suggestions, setSuggestions, resetSession } =
    useMapAutocomplete(debouncedInputValue);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (componentRef.current && !componentRef.current.contains(event.target as Node)) {
        setShowSuggestionsList(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [componentRef]);

  const handleSelectSuggestion = (suggestion: google.maps.places.AutocompleteSuggestion) => {
    if (!placesLib) return;
    if (!suggestion.placePrediction) return;

    setValue(name, suggestion.placePrediction?.text.text);
    setSuggestions([]); // Clear suggestions
    resetSession(); // Reset session token
    setShowSuggestionsList(false); // Close suggestion list
  };

  const handleInputChange = useMemo(() => (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(name, e.target.value);
    setShowSuggestionsList(true); 
  }, [setValue, name]);

  return (
    <div className="relative" ref={componentRef}>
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
      {suggestions.length > 0 && showSuggestionsList && debouncedInputValue.length > 0 && (
        <ul className="absolute z-10 w-full bg-white border border-gray-300 rounded-lg shadow-lg mt-1 max-h-60 overflow-y-auto">
          {suggestions.map((suggestion, index) => (
            <li
              key={index}
              className="p-2 cursor-pointer hover:bg-gray-100"
              onClick={() => handleSelectSuggestion(suggestion)}
            >
              {suggestion.placePrediction?.text.text}
              <span className="text-gray-500 text-sm">
                {suggestion.placePrediction?.secondaryText?.text}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
