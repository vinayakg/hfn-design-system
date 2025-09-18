import React from 'react';

export interface ColorBoxProps {
  bgClass: string;
  textClass: string;
  children?: React.ReactNode;
}

const ColorBox: React.FC<ColorBoxProps> = ({
  bgClass,
  textClass,
  children,
}) => {
  const bgColor = bgClass?.includes('hfn-bg') ? bgClass : 'hfn-bg-blue-P100';
  const textColor = textClass?.includes('hfn-text')
    ? textClass
    : 'hfn-text-semi-dark';
  return (
    <div className="hfn-container-grid">
      <div className="hfn-row">
        <div className="grid-col-12 grid-col-md-6 grid-col-lg-6 hfn-p-4">
          <h4 className="hfn-h4">Demo For Background</h4>
          <hr className="title-br" />
          <div
            className={`p-10 rounded border border-gray-300 text-center text-lg ${bgColor}`}
          >
            {children || `${bgColor}`}
          </div>
        </div>
        <div className="grid-col-12 grid-col-md-6 grid-col-lg-6 hfn-p-4">
          <h4 className="hfn-h4">Demo For Text Color</h4>
          <hr className="title-br" />
          <div
            className={`p-10 rounded border border-gray-300 text-center text-lg bg-white ${textColor}`}
          >
            {children || `${textColor}`}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ColorBox;
