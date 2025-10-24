import { GlobeAltIcon } from '@heroicons/react/24/outline';
import { lusitana } from '@/app/ui/fonts';
import Image from "next/image";

export default function AcmeLogo() {
  return (
    <div
      className={`${lusitana.className} flex flex-row items-center leading-none text-white`}
    >
      {/* Logo di atas */}
      <Image
        src="/LogoDPK.png"   // arahkan ke lokasi file logo kamu di folder public
        alt="Logo SIDARSIP"
        width={80}        // ubah sesuai kebutuhan
        height={80}
        className="mb-5"  // beri jarak bawah antara logo dan teks
      />
      <p className="text-[20px] font-semibold text-center">SIDARSIP</p>
    </div>
  );
}
