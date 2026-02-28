export default function AgentHero() {
  return (
    <section className="bg-Primary-25 min-h-dvh bg-[url('/images/agent.png')] bg-cover bg-center bg-no-repeat text-white">
      <div className="container py-16 md:py-24">
        <div className="flex size-full flex-col items-center justify-center gap-6 lg:flex-row lg:items-start lg:justify-between lg:gap-0">
          <div className="col-start w-full max-w-172.5 gap-5">
            <h1 className="text-4xl font-semibold md:text-5xl lg:text-6xl xl:text-7xl">
              Earn More with GetTranzport Agents
            </h1>
            <p className="text-lg font-normal md:text-xl">
              Partner with us — get up to 70% commission, full support,
              <br className="hidden lg:block" /> and fast payouts across global
              markets.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
