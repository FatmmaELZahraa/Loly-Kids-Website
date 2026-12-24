export default function TopBar() {
  return (
    <div className="bg-loly-pink text-loly-rose px-4 md:px-6 py-2 text-[10px] md:text-sm flex justify-between items-center">
      <span className="font-serif italic">Loly Kids Store</span>

      <span className="cursor-pointer font-serif italic hover:text-white transition-colors">
        Track Order
      </span>
    </div>
  );
}