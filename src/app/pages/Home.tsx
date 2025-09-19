function Home() {
  return (
    <div className="relative flex items-center justify-center min-h-[60vh]">
      <img
        src="/images/banner-lc.svg"
        alt="left icon"
        className="absolute top-0 left-0 hidden md:block w-80 h-auto"
      />
      <img
        src="/images/banner-rc.svg"
        alt="right icon"
        className="absolute top-0 right-0 w-80 h-auto"
      />
      <div>
        <h1 className="text-center px-4 !font-black text-[clamp(2rem,5vw,4rem)]">
          HFN UiCore
        </h1>
        <br />
        <h2 className="text-center px-4 !font-semibold text-[clamp(1.25rem,4vw,2.5rem)]">
          Design system for heartfulness
        </h2>
      </div>
    </div>
  );
}

export default Home;
