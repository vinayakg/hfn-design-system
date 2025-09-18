import { Separator } from '@/components/ui/separator';
import { SidebarTrigger } from '@/components/ui/sidebar';

export function Header() {
  return (
    <header className="bg-white text-[var(--color-text-primary)] sticky top-0 flex h-16 shrink-0 items-center gap-2 border-b px-4 z-[1]">
      <SidebarTrigger className="-ml-1 cursor-pointer opacity-40" />
      <Separator orientation="vertical" className="mr-2 h-4" />
      <a href="/">
        <img src="/hfn-logo.svg" alt="heartfulness" className="w-40 h-auto" />
      </a>
      <h4 className="font-semibold ml-4 hfn-h4 border-l hfn-pl-3">
        HFN UiCore
      </h4>
    </header>
  );
}
