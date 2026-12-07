import Link from "next/link";

export default function Footer() {
  return (
    <footer className="py-10 px-6 bg-[#EFE7D8] text-center">
      <p className="font-serif text-lg text-[#1C1C1C] mb-2">Luminous By Nature</p>
      <p className="text-sm text-gray-600 mb-6">
        Stained glass workshops on the Sunshine Coast and in Brisbane
      </p>

      <div className="flex flex-wrap gap-6 justify-center text-sm text-gray-700 mb-6">
        <Link href="/workshops">Workshops</Link>
        <Link href="/private-workshops">Private Workshops</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
      </div>

      <div className="flex flex-wrap gap-6 justify-center text-sm text-gray-700 mb-6">
        <Link href="/privacy-policy">Privacy Policy</Link>
        <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
        <Link href="/refund-policy">Refund Policy</Link>
      </div>

      <p className="text-sm text-gray-600">
        © {new Date().getFullYear()} Luminous By Nature
      </p>
    </footer>
  );
}
