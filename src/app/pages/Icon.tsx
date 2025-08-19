import { HFNIcon } from '@/components/core/icon';
import { ICON_CLASSES } from '@/data/icon';

function Icons() {
  return (
    <div className="p-10 container-fluid">
      <h3 className="h3 border-b py-4 mb-4">Icons</h3>
      <p className="body">
        <b>Component Usage</b>
      </p>
      <p className="hfn-bg-blue-P50">
        Use the Icon component by passing the desired icon name and optional
        size:
      </p>
      <p>{`<Icon name="activity" size={20} className="hfn-text-blue-P300" />`}</p>
      <br />
      <div className="flex flex-wrap">
        {ICON_CLASSES?.map((cls) => {
          return (
            <div className="p-1 col-4 col-md-2 col-lg-1 text-center bg-white">
              <div className="flex justify-center">
                <HFNIcon
                  name={`${cls}`}
                  size={20}
                  className={`hfn-text-blue-P300`}
                />
              </div>
              <h4 className="font-semibold mb-4">{`${cls}`}</h4>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Icons;
