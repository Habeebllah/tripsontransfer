"use client"
import countries from "@/utils/country.json";
import languageToCountryCodeMap from "@/utils/language-country-map";
import Image from "next/image";

export default function DestinationsAvailableCountries() {
  return (
    <section>
      <div className="container py-12 md:py-20">
        <div className="col-center mb-12 gap-7">
          <div className="col-center w-full gap-5">
            <h4 className="flex-center text-Aqua-300 text-sm font-medium">
              <svg
                width="21"
                height="20"
                viewBox="0 0 21 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M11.25 2.5L3.75 11.5H10.5L9.75 17.5L17.25 8.5H10.5L11.25 2.5Z"
                  stroke="#0D3BBA"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Why GetTranzport
            </h4>
            <h2 className="max-w-[405px] text-center text-3xl font-bold md:text-4xl lg:text-5xl">
              Our Extensive Coverage
            </h2>
          </div>
          <ul className="mt-6 grid w-full grid-cols-2 items-start gap-5 px-4 md:grid-cols-3 md:px-8 lg:grid-cols-4">
            {Object.entries(countries).map(([countryCode, name]) => (
              <li
                key={countryCode}
                value={countryCode}
                className="text-Grey-800 flex-start text-sm font-normal md:text-base gap-2"
              >
                <Image
                  src={`https://purecatamphetamine.github.io/country-flag-icons/3x2/${
                    languageToCountryCodeMap[countryCode] ||
                    countryCode.toUpperCase()
                  }.svg`}
                  alt={`${countryCode} flag`}
                  width={24}
                  height={24}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />{" "}
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
