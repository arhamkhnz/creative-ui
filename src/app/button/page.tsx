import { Trash2 } from "lucide-react";

export default function HoldToDeleteButton() {
  return (
    <div className="flex h-screen items-center justify-center bg-white">
      <button className="group relative flex w-60 items-center justify-center gap-2 overflow-hidden rounded-full bg-gray-200 px-6 py-3 text-lg font-medium transition-transform duration-200 ease-in-out active:scale-95">
        {/* Background progress effect */}
        <span className="absolute inset-0 origin-left scale-x-0 bg-red-300 transition-transform duration-1000 group-active:scale-x-100"></span>

        <div className="flex items-center gap-2">
          <span className="z-10 text-gray-800 transition-colors duration-1000 group-active:text-red-600">
            <Trash2 size={20} />
          </span>

          <span className="z-10 text-zinc-950 mix-blend-color-burn">
            Hold to Delete
          </span>
        </div>
      </button>
    </div>
  );
}
