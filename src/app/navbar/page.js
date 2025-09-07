"use client";

import { useState } from "react";
import Link from "next/link";

export default function NavigationBar() {
  const [isToggled, setIsToggled] = useState(true);

  return (
    <div className="flex items-center justify-center h-dvh bg-gray-100">
      <div className="flex items-center justify-between w-full max-w-4xl px-8 py-4 bg-white rounded-full shadow-lg">
        <div className="flex items-center gap-1">
          <div
            className={`size-3 rounded-full ${
              isToggled ? "bg-gray-200" : "bg-red-700"
            }`}
          />
          <div
            className="relative w-14 h-7 bg-black rounded-full cursor-pointer"
            onClick={() => setIsToggled(!isToggled)}
          >
            <div
              className={`absolute top-1 size-5 bg-white rounded-full transition-all duration-300 ${
                isToggled ? "left-8" : "left-1"
              }`}
            />
          </div>
          <div
            className={`size-3 rounded-full ${
              isToggled ? "bg-green-700" : "bg-gray-200"
            }`}
          />
        </div>

        <div className="flex items-center gap-4">
          <Link
            href="/navbar"
            className="px-8 py-3 text-gray-500 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
          >
            Our Portfolio
          </Link>
          <Link
            href="/navbar"
            className="px-8 py-3 text-gray-500 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
          >
            Pricing
          </Link>
          <Link
            href="/navbar"
            className="px-8 py-3 text-white bg-black rounded-full hover:bg-gray-800 transition-colors"
          >
            Book a Call
          </Link>
        </div>
      </div>
    </div>
  );
}
