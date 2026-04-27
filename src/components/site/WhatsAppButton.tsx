// import { MessageCircle } from "lucide-react";

// export function WhatsAppButton() {
//   const phone = "917010276064";
//   const text = "Hi Nanbix Technology, I'd like to know more about your services.";
//   const href = `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(text)}`;

//   return (
//     <a
//       href={href}
//       target="_blank"
//       rel="noopener noreferrer"
//       aria-label="Chat on WhatsApp"
//       className="fixed bottom-6 right-6 z-50 group"
//     >
//       <span className="absolute inset-0 rounded-full bg-[oklch(0.7_0.18_150)] animate-ping opacity-40 pointer-events-none" />
//       <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[oklch(0.65_0.18_150)] text-white shadow-glow hover:scale-110 transition-transform">
//         <MessageCircle className="h-6 w-6" />
//       </span>
//     </a>
//   );
// }

import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
  const phone = "917010276064";
  const text = "Hi Nanbix Technology, I'd like to know more about your services.";
  const href = `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(text)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 group"
    >
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30 pointer-events-none" />

      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg hover:scale-110 transition-transform duration-300">
        <MessageCircle className="h-6 w-6" />
      </span>
    </a>
  );
}
