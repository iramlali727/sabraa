import Image from "next/image";

export default function Home() {
  return (
    <div className="text-left">
      {/* image rightside */ }
      <Image
        src="/cofee beans.jpg"
        alt="Coffee beans"
        width={800}
        height={400}
        className="mx-auto rounded-lg shadow-lg"
      />
      <h2 className="text-3xl font-bold mt-6">Welcome to Our Coffee Shop</h2>
      <p className="mt-4 text-lg">
        The best coffee in town, brewed fresh every day.
      </p>
    </div>
  );
}
