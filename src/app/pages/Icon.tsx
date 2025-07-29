import { Icon } from '@/components/ui/icon';
import { ICON_CLASSES } from '@/data/icon';

function Icons() {
  return (
    <div className="p-10">
      <h3 className="hfn-h3 border-b py-4 mb-4">Icons</h3>
      {ICON_CLASSES?.map((cls, index) => {
        return (
          <div className="max-w-sm p-4 bg-white border rounded shadow">
            <h4 className="font-semibold mb-4">{`${index + 1}. Icon Name ${cls}`}</h4>
            <div className="flex justify-center">
              <Icon name={cls} size={20} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Icons;
