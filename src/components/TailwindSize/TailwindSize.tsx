import { TwContainerQuerySize, TwScreenSize } from "./tw-utils";

export interface TailwindSizeProps { }

/** Primary UI component for user interaction */
export const TailwindSizePage = ({
}: TailwindSizeProps) => {
  return (
    <div>
      <div className='@container relative'>
        <TwContainerQuerySize />
      </div>

      <TwScreenSize />
    </div>
  );
};
