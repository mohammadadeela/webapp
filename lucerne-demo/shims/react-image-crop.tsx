import type { ReactNode } from "react";
export type Crop = { unit?: string; x: number; y: number; width: number; height: number };
export type PixelCrop = Crop;
export const makeAspectCrop = (crop: Partial<Crop>) => ({ unit: "%", x: 6, y: 6, width: crop.width ?? 88, height: crop.width ?? 88 } as Crop);
export const centerCrop = (crop: Crop) => crop;
export default function ReactCrop({ children, onComplete }: { children: ReactNode; onComplete?: (crop: PixelCrop) => void }) {
  return <div className="relative overflow-hidden" onClick={() => onComplete?.({ unit: "px", x: 0, y: 0, width: 800, height: 1066 })}>{children}</div>;
}
