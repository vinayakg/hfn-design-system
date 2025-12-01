import React from 'react';

function Shadows() {
  const shadowLevels = ['z1', 'z8', 'z12', 'z16', 'z20', 'z24'];
  return (
    <div className="p-10">
      <h1 className="hfn-h3 border-b py-4 mb-4">Shadows</h1>
      <div className="flex flex-wrap gap-6">
        {shadowLevels.map((level) => (
          <div key={level} className={`hfn-shadow-${level} hfn-p-4`}>
            <h4 className="hfn-h5">Shadow {level.toUpperCase()}</h4>
            <span>
              <br /> Class: {`.hfn-shadow-${level}`}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Shadows;
