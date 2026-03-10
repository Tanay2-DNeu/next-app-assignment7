import Image from "next/image";
import Link from "next/link";

async function getImages() {
  const res = await fetch(
    `https://api.unsplash.com/photos?per_page=6`,
    {
      headers: {
        Authorization: `Client-ID ${process.env.NEXT_PUBLIC_UNSPLASH_ACCESS_KEY}`,
      },
      next: { revalidate: 60 },
    }
  );

  console.log(res);

  if (!res.ok) {
    throw new Error("Failed to fetch images");
  }

  return res.json();
}

export default async function ImagesPage() {
  const images = await getImages();

  return (
    <div className="min-h-screen bg-background text-foreground p-8">
      <h1 className="text-3xl font-bold mb-6">
        Unsplash Images
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {images.map((image: any) => (
          <div
            key={image.id}
            className="relative h-64 rounded-xl overflow-hidden border border-border"
          >
            <Image
              src={image.urls.regular}
              alt={image.alt_description || "Unsplash image"}
              fill
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}