// src/app/pages/Install.tsx
function Install() {
  return (
    // full screen, centered container with horizontal padding
    <div className="h-screen flex items-center justify-center px-4">
      {/* constrains width, stacks on mobile, lays out side-by-side on md+ */}
      <div className="w-full max-w-3xl flex flex-col md:flex-row items-center bg-white shadow-md rounded-lg overflow-hidden">
        {/* Left column: text */}
        <div className="flex-1 p-6">
          <h1 className="text-2xl sm:text-3xl font-bold mb-2">Install Page</h1>
          <p className="text-gray-600 mb-4">
            This is the Install page of the application.
          </p>
        </div>

        {/* Right column: button */}
        <div className="flex-1 p-6 flex items-center justify-center">
          <button className="btn">Save</button>
        </div>
      </div>
    </div>
  );
}

export default Install;
