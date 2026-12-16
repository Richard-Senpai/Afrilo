"use client";

/**
 * SizeGuideModal — inclusive sizing guide covering Adults XS–4XL and Youth 4–15Y
 * with unit toggle (cm / inches).
 */

import { useState } from "react";
import { Modal } from "@/components/ui";
import { cn } from "@/lib/utils/cn";

const ADULT_CHART = [
  { size: "XS", chestCm: "81–86", waistCm: "64–69", hipCm: "89–94", chestIn: "32–34", waistIn: "25–27", hipIn: "35–37" },
  { size: "S", chestCm: "87–92", waistCm: "70–75", hipCm: "95–100", chestIn: "34–36", waistIn: "27.5–29.5", hipIn: "37.5–39.5" },
  { size: "M", chestCm: "93–99", waistCm: "76–82", hipCm: "101–107", chestIn: "36.5–39", waistIn: "30–32", hipIn: "40–42" },
  { size: "L", chestCm: "100–107", waistCm: "83–90", hipCm: "108–115", chestIn: "39.5–42", waistIn: "32.5–35.5", hipIn: "42.5–45" },
  { size: "XL", chestCm: "108–116", waistCm: "91–99", hipCm: "116–124", chestIn: "42.5–45.5", waistIn: "36–39", hipIn: "45.5–49" },
  { size: "2XL", chestCm: "117–125", waistCm: "100–109", hipCm: "125–133", chestIn: "46–49", waistIn: "39.5–43", hipIn: "49–52.5" },
  { size: "3XL", chestCm: "126–135", waistCm: "110–119", hipCm: "134–143", chestIn: "49.5–53", waistIn: "43.5–47", hipIn: "53–56" },
  { size: "4XL", chestCm: "136–145", waistCm: "120–130", hipCm: "144–153", chestIn: "53.5–57", waistIn: "47.5–51", hipIn: "56.5–60" },
];

const YOUTH_CHART = [
  { size: "4-6Y", heightCm: "104–116", chestCm: "56–61", heightIn: "41–46", chestIn: "22–24" },
  { size: "7-9Y", heightCm: "122–134", chestCm: "63–69", heightIn: "48–53", chestIn: "25–27" },
  { size: "10-12Y", heightCm: "140–152", chestCm: "71–78", heightIn: "55–60", chestIn: "28–30.5" },
  { size: "13-15Y", heightCm: "158–166", chestCm: "79–85", heightIn: "62–65", chestIn: "31–33.5" },
];

export interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  isYouth?: boolean;
}

export function SizeGuideModal({
  isOpen,
  onClose,
  isYouth = false,
}: SizeGuideModalProps) {
  const [unit, setUnit] = useState<"cm" | "in">("cm");
  const [tab, setTab] = useState<"adult" | "youth">(isYouth ? "youth" : "adult");

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Afrilo Size Guide" size="lg">
      <div className="flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-[var(--radius-control)] border border-[var(--border-subtle)] p-1">
            {(["adult", "youth"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={cn(
                  "min-h-9 cursor-pointer rounded-[var(--radius-sm)] px-4 text-xs font-medium transition-colors",
                  tab === t
                    ? "bg-burgundy text-blush"
                    : "text-black/70 hover:text-burgundy"
                )}
              >
                {t === "adult" ? "Adults (XS–4XL)" : "Youth (4–15Y)"}
              </button>
            ))}
          </div>

          <div className="inline-flex rounded-[var(--radius-control)] border border-[var(--border-subtle)] p-1">
            {(["cm", "in"] as const).map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => setUnit(u)}
                className={cn(
                  "min-h-9 cursor-pointer rounded-[var(--radius-sm)] px-3 text-xs font-medium uppercase transition-colors",
                  unit === u
                    ? "bg-blush text-burgundy"
                    : "text-black/65 hover:text-burgundy"
                )}
              >
                {u}
              </button>
            ))}
          </div>
        </div>

        <p className="text-xs leading-relaxed text-black/65">
          Cut with refined ease for comfort across all sizes and all ages. Between
          sizes? Choose the larger size for an editorial drape, or contact our Lagos
          atelier for complimentary hem adjustments.
        </p>

        <div className="overflow-x-auto rounded-[var(--radius-control)] border border-[var(--border-subtle)]">
          {tab === "adult" ? (
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-blush text-burgundy">
                <tr>
                  <th className="px-4 py-3 font-heading font-bold">Size</th>
                  <th className="px-4 py-3 font-heading font-bold">
                    Chest ({unit})
                  </th>
                  <th className="px-4 py-3 font-heading font-bold">
                    Waist ({unit})
                  </th>
                  <th className="px-4 py-3 font-heading font-bold">
                    Hip ({unit})
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)] bg-white">
                {ADULT_CHART.map((row) => (
                  <tr key={row.size}>
                    <td className="px-4 py-2.5 font-semibold text-burgundy">
                      {row.size}
                    </td>
                    <td className="px-4 py-2.5">
                      {unit === "cm" ? row.chestCm : row.chestIn}
                    </td>
                    <td className="px-4 py-2.5">
                      {unit === "cm" ? row.waistCm : row.waistIn}
                    </td>
                    <td className="px-4 py-2.5">
                      {unit === "cm" ? row.hipCm : row.hipIn}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-blush text-burgundy">
                <tr>
                  <th className="px-4 py-3 font-heading font-bold">Age Size</th>
                  <th className="px-4 py-3 font-heading font-bold">
                    Height ({unit})
                  </th>
                  <th className="px-4 py-3 font-heading font-bold">
                    Chest ({unit})
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)] bg-white">
                {YOUTH_CHART.map((row) => (
                  <tr key={row.size}>
                    <td className="px-4 py-2.5 font-semibold text-burgundy">
                      {row.size}
                    </td>
                    <td className="px-4 py-2.5">
                      {unit === "cm" ? row.heightCm : row.heightIn}
                    </td>
                    <td className="px-4 py-2.5">
                      {unit === "cm" ? row.chestCm : row.chestIn}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </Modal>
  );
}
