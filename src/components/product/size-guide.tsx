"use client";

import { Ruler, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

import { useModal } from "@/hooks/use-modal";
import type { SizeSystem } from "@/types/catalog";

/** Standard approximate international conversion for men's footwear. */
const FOOTWEAR_CONVERSION = [
  { eu: "39", uk: "6", us: "7", cm: "24.6" },
  { eu: "40", uk: "6.5", us: "7.5", cm: "25.3" },
  { eu: "41", uk: "7.5", us: "8.5", cm: "26.0" },
  { eu: "42", uk: "8", us: "9", cm: "26.6" },
  { eu: "43", uk: "9", us: "10", cm: "27.3" },
  { eu: "44", uk: "9.5", us: "10.5", cm: "28.0" },
  { eu: "45", uk: "10.5", us: "11.5", cm: "28.6" },
  { eu: "46", uk: "11", us: "12", cm: "29.3" },
];

function FootwearGuide() {
  return (
    <>
      <p>Approximate international conversion. Measure your foot from heel to longest toe, standing.</p>
      <table className="mt-6 w-full text-left text-label tabular-nums">
        <thead>
          <tr className="border-b border-ink">
            {["EU", "UK", "US", "Foot (cm)"].map((heading) => (
              <th key={heading} scope="col" className="py-3 font-medium">
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {FOOTWEAR_CONVERSION.map((row) => (
            <tr key={row.eu} className="border-b border-line">
              <td className="py-3">{row.eu}</td>
              <td className="py-3">{row.uk}</td>
              <td className="py-3">{row.us}</td>
              <td className="py-3">{row.cm}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

function GarmentGuide({ system }: { system: Exclude<SizeSystem, "eu-footwear"> }) {
  return (
    <>
      {system === "waist" ? (
        <p>
          Trouser sizes refer to waist measurement in inches. Measure around your natural waist, keeping the tape
          comfortably loose.
        </p>
      ) : (
        <p>
          Measure around the fullest part of your chest, under the arms, and compare with a tee you already love to
          wear.
        </p>
      )}
      <p className="mt-4">Full garment measurements will be published with Greyman&rsquo;s live catalogue.</p>
    </>
  );
}

export function SizeGuide({ system, productName }: { system: SizeSystem; productName: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);
  const panelRef = useModal(isOpen, close);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="link-draw inline-flex items-center gap-1.5 pb-0.5 text-label text-charcoal"
      >
        <Ruler className="size-3.5" strokeWidth={1.25} aria-hidden="true" />
        Size guide
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="size-guide"
            className="fixed inset-0 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              type="button"
              tabIndex={-1}
              aria-label="Close size guide"
              onClick={close}
              className="absolute inset-0 bg-ink/40"
            />
            <motion.div
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="size-guide-title"
              className="absolute inset-x-0 bottom-0 max-h-[85dvh] overflow-y-auto bg-ivory px-6 pt-6 pb-10 sm:inset-y-0 sm:right-0 sm:left-auto sm:w-[28rem] sm:max-h-none"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center justify-between">
                <h2 id="size-guide-title" className="eyebrow">
                  Size guide
                </h2>
                <button
                  type="button"
                  onClick={close}
                  className="-mr-2 inline-flex size-11 items-center justify-center"
                  aria-label="Close size guide"
                >
                  <X className="size-5" strokeWidth={1.25} />
                </button>
              </div>
              <p className="mt-6 font-serif text-title font-light">{productName}</p>
              <div className="mt-4 text-body text-charcoal">
                {system === "eu-footwear" ? <FootwearGuide /> : <GarmentGuide system={system} />}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
