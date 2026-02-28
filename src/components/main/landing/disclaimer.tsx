import Image from "next/image";

export default function Disclaimer() {
  return (
    <section className="w-full">
      <div className="container py-12 md:py-16">
        <div className="border-Grey-100 flex flex-col items-start justify-start gap-6 rounded-xl border p-4 md:flex-row md:items-center md:p-6">
          <Image
            src={"/svgs/info.svg"}
            alt="info icon"
            width={80}
            height={80}
          />
          <p className="text-Grey-500 text-base font-normal md:text-lg">
            <span className="text-Grey-900">DISCLAIMER: </span> GetTranzport,
            together with its mobile app, operates as a booking platform that
            connects passengers with independent transport service providers.
            All transportation services are delivered directly by these
            providers to clients and are independent of the GetTranzport
            platform. GetTranzport does not control or dictate the terms and
            conditions under which transport services are offered. Our role is
            solely that of an intermediary — facilitating the booking process,
            not delivering the transport services themselves.
          </p>
        </div>
      </div>
    </section>
  );
}
