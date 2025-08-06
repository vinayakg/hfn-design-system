import { Icon } from '@/components/ui/icon';
import { ICON_CLASSES } from '@/data/icon';

function Icons() {
  return (
    <div className="p-10 container-lg">
      <h3 className="h3 border-b py-4 mb-4">Icons</h3>
      <p className="body">
        <b>Component Usage</b>
      </p>
      <p>
        Use the Icon component by passing the desired icon name and optional
        size:
      </p>
      <p>{`<Icon name="activity" size={20} className="hfn-text-blue-P300" />`}</p>
      <br />
      <div className="flex flex-wrap gap-4">
        {ICON_CLASSES?.map((cls) => {
          return (
            <div className="p-1 w-30 text-center bg-white">
              <div className="flex justify-center">
                <Icon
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
