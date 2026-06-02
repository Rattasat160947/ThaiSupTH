'use client';

import { useState } from 'react';

export default function Home() {
  const [priceInput, setPriceInput] = useState<string>('');

  const price = parseFloat(priceInput) || 0;

  // คำนวณสัดส่วนตามเงื่อนไข (รัฐบาลช่วย 60% และ ประชาชนจ่ายเอง 40%)
  const govShare = price * 0.6;
  const userShare = price * 0.4;

  return (
    <main className="min-h-screen bg-slate-100 flex flex-col items-center p-4 antialiased">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-lg border border-slate-200 p-6 mt-6 md:mt-12">
        
        {/* หัวข้อเว็บ */}
        <div className="text-center mb-8">
          <span className="inline-block bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full mb-3">
            โครงการไทยช่วยไทย พลัส (ThaiSupTH)
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight leading-tight text-slate-950">
            เครื่องคำนวณสัดส่วน 60:40
          </h1>
          <p className="text-sm text-slate-700 font-medium mt-2">
            กรอกราคาสินค้าเพื่อแยกยอดจ่ายจริงและส่วนที่รัฐช่วย
          </p>
        </div>

        {/* ช่องกรอกราคาสินค้า (เหมาะกับมือถือ คีย์บอร์ดตัวเลขจะเด้งขึ้นมาทันที) */}
        <div className="mb-6">
          <label htmlFor="price" className="block text-sm font-semibold text-slate-800 mb-2">
            ราคาสินค้าทั้งหมด (บาท)
          </label>
          <div className="relative rounded-2xl shadow-sm">
            <input
              type="number"
              name="price"
              id="price"
              inputMode="decimal"
              min="0"
              placeholder="0.00"
              value={priceInput}
              onChange={(e) => setPriceInput(e.target.value)}
              className="block w-full rounded-2xl border-2 border-slate-300 bg-white px-4 py-4 text-slate-950 text-xl font-bold placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
            />
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4">
              <span className="text-slate-400 font-medium">บาท</span>
            </div>
          </div>
        </div>

        {/* กล่องสรุปยอดผลลัพธ์แยกสีชัดเจน */}
        <div className="grid grid-cols-2 gap-3 mb-8">
          <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-4">
            <p className="text-xs font-medium text-emerald-700 mb-1">รัฐบาลช่วย (60%)</p>
            <p className="text-2xl font-extrabold text-emerald-700">
              {govShare.toLocaleString('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
          <div className="bg-blue-50/50 border border-blue-100 rounded-2xl p-4">
            <p className="text-xs font-medium text-blue-700 mb-1">คุณต้องจ่าย (40%)</p>
            <p className="text-2xl font-extrabold text-blue-700">
              {userShare.toLocaleString('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
        </div>

        {/* แสดงวิธีคำนวณและสูตรอย่างละเอียดเพื่อความน่าเชื่อถือ */}
        <div className="border-t border-slate-100 pt-6">
          <h2 className="text-xs font-bold text-slate-600 uppercase tracking-wider mb-3">
            วิธีคำนวณแบบละเอียด
          </h2>
          
          <div className="space-y-4">
            {/* กล่องสูตรรัฐบาล */}
            <div className="bg-slate-50 rounded-xl p-3 text-sm text-slate-600">
              <div className="flex justify-between font-medium text-slate-700 mb-1">
                <span>1. ส่วนที่รัฐบาลช่วยจ่าย (60%)</span>
                <span className="text-emerald-600">+{govShare.toFixed(2)} บาท</span>
              </div>
              <p className="text-xs text-slate-500 font-mono bg-white border border-slate-100 p-2 rounded-md mt-1">
                สูตร: {price} × (60 / 100) = {govShare.toFixed(2)}
              </p>
            </div>

            {/* กล่องสูตรประชาชน */}
            <div className="bg-slate-50 rounded-xl p-3 text-sm text-slate-600">
              <div className="flex justify-between font-medium text-slate-700 mb-1">
                <span>2. ยอดเงินที่คุณต้องจ่ายจริง (40%)</span>
                <span className="text-blue-600">{userShare.toFixed(2)} บาท</span>
              </div>
              <p className="text-xs text-slate-500 font-mono bg-white border border-slate-100 p-2 rounded-md mt-1">
                สูตร: {price} × (40 / 100) = {userShare.toFixed(2)}
              </p>
            </div>
          </div>
        </div>

        <div className="text-center mt-6 pt-4 border-t border-slate-50 text-xs text-slate-400">
          คำนวณแบบเรียลไทม์ • ไม่มีการเก็บประวัติหรือบันทึกข้อมูลใดๆ
        </div>

      </div>
    </main>
  );
}