import { MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = ""; // Will be configured later
const DEFAULT_MESSAGE = "Olá, preciso de ajuda com a CH Imports!";

const WhatsAppButton = () => {
  const handleClick = () => {
    const phone = WHATSAPP_NUMBER.replace(/\D/g, "");
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  if (!WHATSAPP_NUMBER) return null;

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full bg-[hsl(142,70%,45%)] hover:bg-[hsl(142,70%,38%)] text-white shadow-lg flex items-center justify-center transition-transform hover:scale-110"
      aria-label="Suporte via WhatsApp"
    >
      <MessageCircle className="h-7 w-7" />
    </button>
  );
};

export default WhatsAppButton;
