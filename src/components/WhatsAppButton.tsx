interface WhatsAppButtonProps {
  phoneNumber?: string;
  message?: string;
  position?: "left" | "right";
}

const WhatsAppButton = ({
  phoneNumber = "919876543210",
  message = "Hi! I'd like to book a photo shoot.",
  position = "left",
}: WhatsAppButtonProps) => {
  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className={`fixed bottom-6 z-50 w-14 h-14 rounded-full flex items-center justify-center bg-[#25D366] hover:bg-[#1ebe57] shadow-lg animate-pulse-gentle transition-colors duration-200 ${
        position === "left" ? "left-6" : "right-6"
      }`}
    >
      <svg viewBox="0 0 32 32" className="w-7 h-7 fill-white">
        <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16.004c0 3.502 1.14 6.744 3.072 9.378L1.062 31.16l5.964-1.966A15.914 15.914 0 0016.004 32C24.826 32 32 24.824 32 16.004S24.826 0 16.004 0zm9.31 22.598c-.39 1.1-1.932 2.014-3.168 2.282-.846.18-1.95.324-5.668-1.218-4.762-1.972-7.824-6.8-8.062-7.116-.228-.316-1.916-2.55-1.916-4.864 0-2.314 1.214-3.452 1.644-3.924.39-.428 1.034-.616 1.65-.616.198 0 .376.01.536.018.472.02.71.048 1.022.792.39.93 1.34 3.27 1.456 3.508.118.238.236.556.078.872-.148.326-.278.47-.516.742-.238.272-.464.48-.702.774-.218.256-.464.53-.198.998.266.46 1.182 1.95 2.54 3.16 1.744 1.554 3.214 2.036 3.672 2.264.36.178.786.148 1.062-.148.35-.378.782-.998 1.222-1.61.314-.436.71-.49 1.102-.334.398.148 2.514 1.186 2.944 1.402.43.216.716.324.822.5.104.178.104 1.022-.286 2.122z" />
      </svg>
    </a>
  );
};

export default WhatsAppButton;
