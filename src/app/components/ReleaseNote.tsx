import { HFNBadge } from '@/index';

export type ReleaseNoteData = {
  version: string;
  releaseDate: string; // ISO format: YYYY-MM-DD
  enhancements?: Array<string>;
  bugFixes?: Array<string>;
};

type ReleaseNoteProps = {
  releaseData: ReleaseNoteData;
  recentRelease?: boolean;
};

const ReleaseNote = ({ releaseData, recentRelease }: ReleaseNoteProps) => {
  return (
    <div>
      {/* Meta */}
      <ul className="pt-2 hfn-text-normal">
        <li className="mb-2">
          Version: <b>{releaseData.version}</b>
          {recentRelease && (
            <HFNBadge
              color="green"
              endDecorator=""
              size="md"
              variant="subtle"
              className="hfn-ml-2"
            >
              Recent Version
            </HFNBadge>
          )}
        </li>
        <li className="mb-2">
          Released on: <b>{releaseData.releaseDate}</b>
        </li>
      </ul>

      {/* Enhancements */}
      {releaseData.enhancements?.length > 0 && (
        <>
          <h2 className="hfn-h5 font-bold sm:mb-3 text-gray-900 dark:text-gray-100 mt-7">
            Enhancements
          </h2>

          <ul className="pt-2">
            {releaseData.enhancements.map((enhancement, idx) => (
              <li key={`enh-${idx}`} className="mb-3">
                {enhancement}
              </li>
            ))}
          </ul>
        </>
      )}

      {/* Bug Fixes */}
      {releaseData.bugFixes?.length > 0 && (
        <>
          <h2 className="hfn-h5 font-bold sm:mb-3 text-gray-900 dark:text-gray-100 mt-7">
            Bug Fixes
          </h2>

          <ul className="pt-2 list-disc ml-4">
            {releaseData.bugFixes.map((bug, idx) => (
              <li key={`bug-${idx}`} className="mb-2">
                {bug}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
};

export default ReleaseNote;
