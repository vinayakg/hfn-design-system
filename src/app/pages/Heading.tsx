import {
  typographyHeadingColumns,
  typographyHeadingData,
} from '@/data/typography';
import { TypographyTable } from '../components/layout/TypographyTable';

function Heading() {
  return (
    <div className="p-10">
      <h3 className="hfn-h3 border-b py-4 mb-4">Heading </h3>
      <p>
        Use headings for page titles or subheadings to introduce content.
        Headings are sized to contrast with content, increase visual hierarchy,
        and help readers easily understand the structure of content.
      </p>
      <div className="py-4 pt-10 mt-10 bg-[var(--color-gray-50)]">
        <TypographyTable
          data={typographyHeadingData}
          columns={typographyHeadingColumns}
        />
      </div>
    </div>
  );
}

export default Heading;
