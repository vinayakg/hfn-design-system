function Home() {
  return (
    <div className="relative flex flex-1 items-center justify-center">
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

      <h1 className="text-[clamp(2.5rem,5vw,4rem)] w-160 font-bold p-4">
        HFN Design System for Shared Components.
      </h1>
    </div>
  );
}

export default Home;
