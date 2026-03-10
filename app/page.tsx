import Link from "next/link";

export default function Home() {
  return (
    <>
      <div className="text-3xl flex-1 flex flex-col py-6 px-2 space-y-4 border">
        <Link href={"/users"} className="underline text-rose-600 italic">
          {`->`} Users
        </Link>
        <Link href={"/todos"} className="underline text-rose-600 italic">
          {`->`} Todos
        </Link>
        <Link href={"/popup"} className="underline text-rose-600 italic">
          {`->`} Popup
        </Link>
        <Link href={"/images"} className="underline text-rose-600 italic">
          {`->`} Images
        </Link>
        <Link href={"/font"} className="underline text-rose-600 italic">
          {`->`} Fonts
        </Link>
      </div>
    </>
  );
}
