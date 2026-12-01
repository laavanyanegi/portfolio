import Link from "next/link";

export default function NotFound() {
  return (
    <div
      id="content" // where the top bar's "Skip to content" link lands
      tabIndex={-1}
      className="relative z-10 mx-auto mt-32 w-[min(90vw,28rem)] rounded-md border border-line bg-canvas px-6 py-12 text-center">
      <h1 className="font-pixel text-3xl">Wrong door</h1>
      <p className="mt-2">That page does not exist.</p>
      <Link href="/" className="mt-4 inline-block text-link underline">
        Back to the room
      </Link>
    </div>
  );
}
