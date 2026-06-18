import { FaWhatsapp } from "react-icons/fa"


export function WhatsappButton() {
    return (
        <a
            href="https://wa.me/5562985403863?text=Olá,%20gostaria%20de%20saber%20mais%20sobre%20a%20consultoria."
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition-transform hover:scale-110"
        >
            <FaWhatsapp className="text-3x1 text-white" />
        </a>
    )
}