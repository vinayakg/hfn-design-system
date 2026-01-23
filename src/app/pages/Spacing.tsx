function Spacing() {
  return (
    <div className="p-10">
      <h1 className="hfn-h3 border-b py-4 mb-4">Spacing</h1>
      <h3>Grid</h3>
      <div className="hfn-container-grid">
        <div className="hfn-row">
          <div className="hfn-grid-col-12 hfn-grid-col-md-6 hfn-grid-col-lg-6 p-4 bg-red-200">
            Grid 1
          </div>
          <div className="hfn-grid-col-12 hfn-grid-col-md-6 hfn-grid-col-lg-6 p-4 bg-red-300">
            Grid 2
          </div>
        </div>
      </div>

      <h3>Flex</h3>
      <div className="hfn-container-flex">
        <div className="hfn-row">
          <div className="col-12 col-md-6 col-lg-6 p-4 bg-blue-200">Flex 1</div>
          <div className="col-12 col-md-6 col-lg-6 p-4 bg-green-200">
            Flex 2
          </div>
        </div>
      </div>
    </div>
  );
}

export default Spacing;
