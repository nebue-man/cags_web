"use client";

import { QRCodeSVG } from "qrcode.react";
import { useState } from "react";

const BOOKED = 70;
const CORNERS =
  "polygon(0 0,30% 0,30% 4%,4% 4%,4% 30%,0 30%,0 70%,4% 70%,4% 96%,30% 96%,30% 100%,70% 100%,70% 96%,96% 96%,96% 70%,100% 70%,100% 30%,96% 30%,96% 4%,70% 4%,70% 0,100% 0,100% 100%,0 100%)";

const goldButton =
  "h-12 cursor-pointer rounded-full border-none bg-gold px-[22px] text-[15px] font-bold text-navy";

export function GateScanner() {
  const [scanned, setScanned] = useState(false);
  const count = scanned ? 53 : 52;

  return (
    <div className="mx-auto flex min-h-dvh max-w-[430px] flex-col text-white">
      <div className="flex flex-col gap-3 px-5 pt-5 pb-3.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#EED28D" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 3h12l4 6-10 12L2 9z" />
              <path d="M2 9h20M12 21L8 9l4-6 4 6z" />
            </svg>
            <span className="font-bold">CAGS Gate</span>
          </div>
          <span className="text-[13px] text-mist">Staff: Lab 1</span>
        </div>
        <label className="flex flex-col gap-1.5 text-xs text-mist">
          Checking in for
          <select className="h-12 rounded-xl border border-[#3A3D66] bg-navy px-3 text-sm font-semibold text-white">
            <option>Trading Gemmology · Topic 8 · 9:00 – 11:00</option>
            <option>CAD Jewellery · Class 3 · 9:00 – 4:00</option>
          </select>
        </label>
        <div className="flex justify-between text-[13px]">
          <span className="text-mist">Checked in</span>
          <b>
            {count} / {BOOKED}
          </b>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-navy-2">
          <div className="h-full rounded-full bg-gold" style={{ width: `${Math.round((count / BOOKED) * 100)}%` }} />
        </div>
      </div>

      <div
        aria-live="polite"
        className="relative mx-5 flex min-h-[380px] flex-1 items-center justify-center overflow-hidden rounded-card bg-navy"
      >
        {!scanned ? (
          <div className="flex flex-col items-center gap-[18px]">
            <div className="relative flex size-[210px] items-center justify-center">
              <div className="absolute inset-0 rounded-panel border-[3px] border-gold" style={{ clipPath: CORNERS }} />
              <div className="leading-none opacity-35">
                <QRCodeSVG value="cags:qr:sample:CAGS-0142" size={120} marginSize={2} fgColor="#17193A" aria-hidden="true" />
              </div>
            </div>
            <div className="text-sm text-mist">Point the camera at the student&apos;s QR</div>
            <button type="button" onClick={() => setScanned(true)} className={goldButton}>
              Simulate scan
            </button>
          </div>
        ) : (
          <div className="flex w-full flex-col items-center gap-3 p-6 text-center">
            <div className="flex size-[76px] items-center justify-center rounded-full bg-[#1F7A4D]">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </div>
            <div className="text-2xl font-bold">Present</div>
            <div className="text-[17px] font-semibold">Kavindi Fernando</div>
            <div className="text-sm text-mist">CAGS-0142 · Topic 8 · 9:02 AM</div>
            <div className="rounded-xl bg-[#143A2B] px-3.5 py-2.5 text-[13px] text-[#9FE3C0]">
              Saved to the student&apos;s profile and the admin record
            </div>
            <button type="button" onClick={() => setScanned(false)} className={`${goldButton} mt-2 px-6`}>
              Scan next
            </button>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-2 px-5 pt-4 pb-6">
        <div className="text-xs font-bold tracking-[0.08em] text-mist">RECENT SCANS</div>
        {scanned && <RecentScan id="CAGS-0142" name="Kavindi F." result="Present" ok />}
        <RecentScan id="CAGS-0417" name="Nuwan P." result="Present" ok />
        <RecentScan id="CAGS-2311" name="Dinuka R." result="Not booked today" />
      </div>
    </div>
  );
}

function RecentScan({ id, name, result, ok }: { id: string; name: string; result: string; ok?: boolean }) {
  return (
    <div className="flex justify-between rounded-xl bg-navy px-3 py-2.5 text-sm">
      <span>
        <b>{id}</b> · {name}
      </span>
      <span className={`font-semibold ${ok ? "text-[#9FE3C0]" : "text-[#F5C38B]"}`}>{result}</span>
    </div>
  );
}
