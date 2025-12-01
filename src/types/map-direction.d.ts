type AutocompleteMode = { id: string; label: string };

type UseAutocompleteSuggestionsReturn = {
  placesLib: google.maps.PlacesLibrary | null;
  suggestions: google.maps.places.AutocompleteSuggestion[];
  setSuggestions: React.Dispatch<
    React.SetStateAction<google.maps.places.AutocompleteSuggestion[]>
  >;
  isLoading: boolean;
  resetSession: () => void;
};
