import { typographyTextColumns, typographyTextData } from '@/data/typography';
import { TypographyTable } from '../components/layout/TypographyTable';

function Text() {
  return (
    <div className="p-10">
      <h3 className="hfn-h3 border-b py-4 mb-4">Text </h3>
      <div className="py-4 pt-10 mt-10 bg-[var(--color-gray-50)]">
        <TypographyTable
          data={typographyTextData}
          columns={typographyTextColumns}
        />
      </div>
    </div>
  );
}

export default Text;
