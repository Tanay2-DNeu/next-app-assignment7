import { Roboto } from "next/font/google";
import Link from "next/link";

const roboto = Roboto({ weight: "400", subsets: ["latin"] });

export default function FontDemoPage() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Font Demo</h1>
      <Link href="/" className="text-blue-600 underline block mb-6">Back to Home</Link>
      
      <p className="mb-4">This text uses default Inter font</p>
      
      <p className={roboto.className}>
        This text uses Roboto font
      </p>
    </div>
  );
}