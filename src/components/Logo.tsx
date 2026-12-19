
import Image from "next/image";
import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" aria-label="LCFE Home" className="flex items-center">
      <Image
        src="/assets/logo1.png"
        alt="Lagos Commodities & Futures Exchange"
        width={130}
        height={51}
        priority
        className="h-20 w-auto object-contain"
      />
    </Link>
  );
}
export function FooterLogo() {
  return (
    <Link href="/" aria-label="LCFE homepage" className="inline-flex items-center">
      <Image
        src="/assets/logo3.png"
        alt="Lagos Commodities and Futures Exchange"
        width={210}
        height={70}
        priority
        className="h-20 w-auto object-contain"
      />
    </Link>
  );
}