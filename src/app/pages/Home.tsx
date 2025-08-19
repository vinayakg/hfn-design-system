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
      <h1 className="hfn-h1 w-160 text-center px-4">
        HFN Design System for Shared Components.
      </h1>
    </div>
  );
}

export default Home;
