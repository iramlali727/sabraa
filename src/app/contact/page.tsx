import Image from "next/image";

export default function Contact() {
  return (
    <div className="text-center">
      <Image
        src="/contact.jpg"
        alt="Contact Coffee Shop"
        width={800}
        height={400}
        className="mx-auto rounded-lg shadow-lg"
      />
      <h2 className="text-3xl font-bold mt-6">Contact Us</h2>
      <p className="mt-4 text-lg">Email:iramlali727@gmail.com</p>
      <p className="text-lg">Phone: 03153771949</p>
    </div>
  );
}
