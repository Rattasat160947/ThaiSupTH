'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function CoffeeButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 group"
        aria-label="Open coffee donation"
      >
        <div className="relative">
          {/* Background circle with animation */}
          <div className="absolute inset-0 bg-amber-400 rounded-full animate-pulse opacity-75"></div>
          
          {/* Main button */}
          <div className="relative bg-gradient-to-br from-amber-300 to-amber-500 hover:from-amber-400 hover:to-amber-600 text-amber-900 font-bold py-4 px-4 rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-200 flex items-center justify-center min-w-max cursor-pointer">
            <span className="text-sm">☕ ค่ากาแฟ</span>
          </div>
        </div>
      </button>

      {/* Modal/Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 animate-in fade-in zoom-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-2xl font-light"
              aria-label="Close"
            >
              ✕
            </button>

            {/* Content */}
            <div className="text-center">
              {/* Title */}
              <h2 className="text-2xl font-bold text-amber-900 mb-2">ค่ากาแฟ</h2>
              
              {/* Divider */}
              <div className="h-1 bg-gradient-to-r from-amber-300 to-amber-500 rounded-full mb-6"></div>

              {/* Message */}
              <p className="text-gray-700 mb-6 leading-relaxed text-base">
                เลี้ยงค่ากาแฟหน่อยครับ 🙏
              </p>
              <p className="text-sm text-gray-600 mb-6">
                ไม่บังคับตามศรัทธา ขอบคุณครับ
              </p>

              {/* QR Code Image */}
              <div className="mb-6 flex justify-center">
                <div className="relative bg-gray-100 rounded-lg p-4 shadow-inner">
                  <Image
                    src="/QR_code.jpg"
                    alt="Coffee donation QR code"
                    width={250}
                    height={250}
                    priority
                    quality={95}
                    className="rounded-lg"
                  />
                </div>
              </div>

              {/* Additional message */}
              <p className="text-xs text-gray-500 mb-4">
                สแกน QR code เพื่อสนับสนุนค่ากาแฟ
              </p>

              {/* Close Button */}
              <button
                onClick={() => setIsOpen(false)}
                className="w-full bg-amber-400 hover:bg-amber-500 text-amber-900 font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
              >
                ปิด
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
