import Image from "next/image";
import MissionImage from "/public/images/about-mission.png";

export default function AboutUsMission() {
  return (
    <section className="w-full">
      <div className="container py-12">
        <div className="grid grid-cols-1 items-start justify-start gap-5 md:grid-cols-2">
          <div className="col-start w-full gap-5">
            <div className="col-start border-Grey-100 w-full gap-5 rounded-2xl border px-4 py-5 transition-colors duration-300 md:px-6">
              <Image
                src={"/svgs/about/mission.svg"}
                alt="mission icon"
                width={80}
                height={80}
                className="size-14! md:size-20"
              />
              <div className="col-start gap-1">
                <h3 className="text-lg font-bold sm:max-w-[250px] sm:text-xl md:text-2xl">
                  Mission
                </h3>
                <p className="text-Grey-500 text-base font-normal">
                  To make long-distance travel fair, affordable, transparent,
                  and globally accessible by giving passengers the power to
                  choose their preferred ride prices and service providers.
                </p>
              </div>
            </div>
            <div className="col-start border-Grey-100 w-full gap-5 rounded-2xl border px-4 py-5 transition-colors duration-300 md:px-6">
              <Image
                src={"/svgs/about/vision.svg"}
                alt="vision icon"
                width={80}
                height={80}
                className="size-14! md:size-20"
              />
              <div className="col-start gap-1">
                <h3 className="text-lg font-bold sm:max-w-[250px] sm:text-xl md:text-2xl">
                  Vision
                </h3>
                <p className="text-Grey-500 text-base font-normal">
                  To become the world’s leading long-distance ride-hiring
                  marketplace—operating across all cities, languages, and
                  currencies—connecting people to safe, professional, and
                  reliable transport anywhere on Earth.
                </p>
              </div>
            </div>
          </div>
          <div className="col-start w-full gap-5">
            <Image src={MissionImage} alt="mission image" />
            <div className="col-start border-Grey-100 w-full gap-5 rounded-2xl border px-4 py-5 transition-colors duration-300 md:px-6">
              <Image
                src={"/svgs/airport-1.svg"}
                alt="icon"
                width={80}
                height={80}
                className="size-14! md:size-20"
              />
              <div className="col-start gap-1">
                <h3 className="text-lg font-bold sm:max-w-[250px] sm:text-xl md:text-2xl">
                  Why we exist
                </h3>
                <p className="text-Grey-500 text-base font-normal">
                  The platform was created to address global concerns about
                  unfair and inflated transportation fares. Public complaints
                  from passengers demanding transparency inspired the creation
                  of GetTranzport.com. By enabling drivers to set competitive
                  rates, passengers enjoy freedom of choice and an open,
                  balanced marketplace.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
