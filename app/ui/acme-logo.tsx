import { GlobeAltIcon } from '@heroicons/react/24/outline';
import { lusitana } from '@/app/ui/fonts';

export default function AcmeLogo() {
  return (
    <div
      className={`${lusitana.className} flex flex-row items-center leading-none gap-x-2 justify-between text-white`}>
      <GlobeAltIcon className="rotate-[15deg]" />
      <p className="text-[44px]">Acme</p>
    </div>
  );
}
