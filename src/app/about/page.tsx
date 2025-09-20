import Image from "next/image";

export default function About() {
  return (
    <div className="text-center">
      <Image
        src="/cofeeshop.jpeg"
        alt="About Coffee Shop"
        width={400}
        height={400}
        className="mx-auto rounded-lg shadow-lg"
      />
      <h2 className="text-3xl font-bold mt-6">About Us</h2>
      <p className="mt-4 text-lg">
        We are passionate about serving quality coffee made with love and care.
      </p>
    </div>
  );
}
