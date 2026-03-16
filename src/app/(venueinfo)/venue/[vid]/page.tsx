import Image from "next/image";

const venues = new Map([
  ["001", { name: "The Bloom Pavilion", image: "/img/bloom.jpg" }],
  ["002", { name: "Spark Space", image: "/img/sparkspace.jpg" }],
  ["003", { name: "The Grand Table", image: "/img/grandtable.jpg" }],
]);

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
export default async function Page({ params }) {
  const p = await params;
  const vid = p.vid;

  const venue = venues.get(vid);

  if (!venue) {
    return <div>Venue not found</div>;
  }

  return (
    <main className="flex justify-center items-center min-h-screen">
      <div className="flex items-start gap-16 w-[700px]">
        <div className="relative w-[260px] h-[260px]">
          <Image
            src={venue.image}
            alt={venue.name}
            fill
            className="object-cover"
          />
        </div>

        <h1 className="text-4xl font-medium">{venue.name}</h1>
      </div>
    </main>
  );
}