'use client';

import { useState } from 'react';

export default function Home() {
  const [calcMode, setCalcMode] = useState<'byPrice' | 'byGov'>('byPrice');
  const [inputValue, setInputValue] = useState<string>('');

  const numInput = parseFloat(inputValue) || 0;

  // ตั้งค่าเกณฑ์สูงสุดต่อวันตามเงื่อนไขโครงการ
  const MAX_PRICE_PER_DAY = 333;
  const MAX_GOV_PER_DAY = 200;

  // ตัวแปรสำหรับเก็บค่าที่จะนำไปคำนวณจริง และเช็กว่าเกินเกณฑ์หรือไม่
  let totalPrice = 0;
  let govShare = 0;
  let userShare = 0;
  let isExceeded = false; // เอาไว้เปิด/ปิด กล่องแจ้งเตือน

  if (calcMode === 'byPrice') {
    // โหมดปกติ: ถ้าราคาที่กรอกเกิน 333 ให้ล็อกไว้ที่ 333 บาท
    if (numInput > MAX_PRICE_PER_DAY) {
      totalPrice = MAX_PRICE_PER_DAY;
      isExceeded = true;
    } else {
      totalPrice = numInput;
    }
    govShare = totalPrice * 0.6;
    userShare = totalPrice * 0.4;
  } else {
    // โหมดสิทธิ์รัฐที่เหลือ: ถ้าสิทธิ์ที่กรอกเกิน 200 ให้ล็อกไว้ที่ 200 บาท
    if (numInput > MAX_GOV_PER_DAY) {
      govShare = MAX_GOV_PER_DAY;
      isExceeded = true;
    } else {
      govShare = numInput;
    }
    totalPrice = (govShare * 100) / 60;
    userShare = (govShare * 40) / 60;
  }

  return (
    <main className="min-h-screen bg-slate-50 flex flex-col items-center p-4 antialiased">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-sm border border-slate-100 p-6 mt-4 md:mt-12">
        
        {/* หัวข้อเว็บ */}
        <div className="text-center mb-6">
          <span className="inline-block bg-blue-50 text-blue-600 text-xs font-semibold px-3 py-1 rounded-full mb-2">
            โครงการไทยช่วยไทย พลัส (ThaiSupTH)
          </span>
          <h1 className="text-2xl font-bold text-slate-800">
            เครื่องคำนวณสัดส่วน 60:40
          </h1>
        </div>

        {/* แท็บสลับโหมดการทำงาน */}
        <div className="flex bg-slate-100 p-1 rounded-2xl mb-6">
          <button
            onClick={() => { setCalcMode('byPrice'); setInputValue(''); }}
            className={`flex-1 py-2.5 text-sm font-medium rounded-xl transition-all ${
              calcMode === 'byPrice'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            ใส่ราคาสินค้า
          </button>
          <button
            onClick={() => { setCalcMode('byGov'); setInputValue(''); }}
            className={`flex-1 py-2.5 text-sm font-medium rounded-xl transition-all ${
              calcMode === 'byGov'
                ? 'bg-white text-emerald-600 shadow-sm'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            ใส่ยอดเงินรัฐที่เหลือ
          </button>
        </div>

        {/* กล่องแจ้งเตือนเมื่อกรอกเกินโควตาต่อวัน */}
        {isExceeded && (
          <div className="mb-5 bg-amber-50 border border-amber-200 rounded-2xl p-4 text-amber-800 text-sm animate-fade-in">
            <div className="flex items-start gap-2.5">
              <span className="text-base mt-0.5">⚠️</span>
              <div>
                <p className="font-bold">เกินวงเงินสูงสุดต่อวัน!</p>
                <p className="text-amber-700/90 text-xs mt-0.5 leading-relaxed">
                  {calcMode === 'byPrice' 
                    ? `โครงการจำกัดยอดใช้จ่ายสูงสุด ${MAX_PRICE_PER_DAY} บาท/วัน (รัฐช่วย 200 บาท + คุณจ่าย 133 บาท) ระบบจึงคำนวณด้วยยอดสูงสุดให้โดยอัตโนมัติ`
                    : `โครงการจำกัดวงเงินที่รัฐช่วยสูงสุด ${MAX_GOV_PER_DAY} บาท/วัน ระบบจึงคำนวณด้วยยอดสูงสุดให้โดยอัตโนมัติ`
                  }
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ช่องกรอกข้อมูล */}
        <div className="mb-6">
          <label htmlFor="amount" className="block text-sm font-medium text-slate-700 mb-2">
            {calcMode === 'byPrice' ? 'ราคาสินค้าทั้งหมด (บาท)' : 'วงเงินที่รัฐบาลเหลืออยู่ (บาท)'}
          </label>
          <div className="relative rounded-2xl shadow-sm">
            <input
              type="number"
              name="amount"
              id="amount"
              inputMode="decimal"
              min="0"
              placeholder="0.00"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className={`block w-full rounded-2xl border-2 px-4 py-4 text-slate-900 text-lg font-semibold focus:outline-none transition-colors ${
                isExceeded 
                  ? 'border-amber-300 bg-amber-50/10 focus:border-amber-500' 
                  : calcMode === 'byPrice' ? 'border-slate-200 focus:border-blue-500' : 'border-slate-200 focus:border-emerald-500'
              }`}
            />
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4">
              <span className="text-slate-400 font-medium">บาท</span>
            </div>
          </div>
        </div>

        {/* ส่วนแสดงผลลัพธ์ */}
        <div className="space-y-3 mb-8">
          <div className={`border rounded-2xl p-4 transition-all ${calcMode === 'byGov' ? 'bg-amber-50/50 border-amber-100 ring-2 ring-amber-500/10' : 'bg-slate-50/50 border-slate-100'}`}>
            <p className="text-xs font-medium text-slate-500 mb-1">ราคาสินค้าทั้งหมดที่ใช้สิทธิ์ได้ (100%)</p>
            <p className={`font-bold ${calcMode === 'byGov' ? 'text-2xl text-amber-600' : 'text-xl text-slate-700'}`}>
              {totalPrice.toLocaleString('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} <span className="text-sm font-normal text-slate-400">บาท</span>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-4">
              <p className="text-xs font-medium text-emerald-700 mb-1">รัฐบาลช่วย (60%)</p>
              <p className="text-xl font-bold text-emerald-600">
                {govShare.toLocaleString('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
            </div>
            <div className="bg-blue-50/50 border border-blue-100 rounded-2xl p-4">
              <p className="text-xs font-medium text-blue-700 mb-1">คุณต้องจ่าย/เติม (40%)</p>
              <p className="text-xl font-bold text-blue-600">
                {userShare.toLocaleString('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
            </div>
          </div>
        </div>

        {/* วิธีคำนวณแบบละเอียด */}
        <div className="border-t border-slate-100 pt-6">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
            วิธีคำนวณแบบละเอียด
          </h2>
          
          <div className="space-y-4">
            {calcMode === 'byPrice' ? (
              <>
                <div className="bg-slate-50 rounded-xl p-3 text-sm text-slate-600">
                  <div className="flex justify-between font-medium text-slate-700 mb-1">
                    <span>รัฐบาลช่วยจ่าย (60%)</span>
                    <span className="text-emerald-600">+{govShare.toFixed(2)} บาท</span>
                  </div>
                  <p className="text-xs text-slate-500 font-mono bg-white border border-slate-100 p-2 rounded-md mt-1">
                    สูตร: {totalPrice.toFixed(2)} × (60 / 100) = {govShare.toFixed(2)}
                  </p>
                </div>
                <div className="bg-slate-50 rounded-xl p-3 text-sm text-slate-600">
                  <div className="flex justify-between font-medium text-slate-700 mb-1">
                    <span>ยอดเงินที่คุณต้องจ่าย (40%)</span>
                    <span className="text-blue-600">{userShare.toFixed(2)} บาท</span>
                  </div>
                  <p className="text-xs text-slate-500 font-mono bg-white border border-slate-100 p-2 rounded-md mt-1">
                    สูตร: {totalPrice.toFixed(2)} × (40 / 100) = {userShare.toFixed(2)}
                  </p>
                </div>
              </>
            ) : (
              <>
                <div className="bg-slate-50 rounded-xl p-3 text-sm text-slate-600">
                  <div className="flex justify-between font-medium text-slate-700 mb-1">
                    <span>ยอดสินค้าสูงสุดที่ซื้อได้ (100%)</span>
                    <span className="text-amber-600">{totalPrice.toFixed(2)} บาท</span>
                  </div>
                  <p className="text-xs text-slate-500 font-mono bg-white border border-slate-100 p-2 rounded-md mt-1">
                    สูตร: ({govShare.toFixed(2)} × 100) ÷ 60 = {totalPrice.toFixed(2)}
                  </p>
                </div>
                <div className="bg-slate-50 rounded-xl p-3 text-sm text-slate-600">
                  <div className="flex justify-between font-medium text-slate-700 mb-1">
                    <span>ยอดเงินที่คุณต้องเติมเพิ่ม (40%)</span>
                    <span className="text-blue-600">{userShare.toFixed(2)} บาท</span>
                  </div>
                  <p className="text-xs text-slate-500 font-mono bg-white border border-slate-100 p-2 rounded-md mt-1">
                    สูตร: ({govShare.toFixed(2)} × 40) ÷ 60 = {userShare.toFixed(2)}
                  </p>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="text-center mt-6 pt-4 border-t border-slate-50 text-xs text-slate-400">
          จำกัดเกณฑ์คำนวณตามเงื่อนไขรายวันสูงสุดของโครงการแล้ว
        </div>

      </div>
    </main>
  );
}