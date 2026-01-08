import { Separator } from '@/components/ui/separator';
// import { SidebarTrigger } from '@/components/ui/sidebar';
import { usePath } from '../context/PathContext';

interface HeaderProps {
  onToggleSidebar: () => void;
}

export const Header = ({ onToggleSidebar }: HeaderProps) => {
  const currentPath = usePath();
  return (
    <header className="bg-white text-[var(--color-text-primary)] sticky z-50 top-0 flex h-16 shrink-0 items-center gap-2 border-b border-[var(--color-border)] px-4">
      {/* <SidebarTrigger className="-ml-1 cursor-pointer opacity-40" /> */}
      <button
        onClick={onToggleSidebar}
        className="mr-3"
        aria-label="Toggle sidebar"
      >
        ☰
      </button>
      <Separator orientation="vertical" className="mr-2 h-4" />
      <a href="/">
        <img
          src="/hfn-logo.svg"
          alt="heartfulness"
          className="w-[120px] sm:w-[160px] h-auto"
        />
      </a>
      {currentPath !== '' && currentPath !== '/' && (
        <h4 className="font-semibold ml-4 text-[14px] sm:text-[20px] border-l hfn-pl-3">
          HFN UiCore
        </h4>
      )}
    </header>
  );
};
