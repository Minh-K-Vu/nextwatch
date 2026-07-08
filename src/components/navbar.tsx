import Link from "next/link";

export function Navbar() {
  return (
    <header className="border-b border-gray-800 bg-black text-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-bold">
          NextWatch
        </Link>

        <div className="flex gap-6 text-sm">
          <Link href="/" className="hover:text-gray-300">
            Home
          </Link>
          <Link href="/search" className="hover:text-gray-300">
            Search
          </Link>
          <Link href="/watchlist" className="hover:text-gray-300">
            Watchlist
          </Link>
          <Link href="/preferences" className="hover:text-gray-300">
            Preferences
          </Link>
        </div>
      </nav>
    </header>
  );
}
