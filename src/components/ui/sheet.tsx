"use client";

import * as SheetPrimitive from "@radix-ui/react-dialog";

export function Sheet({ children }: { children: React.ReactNode }) {
    return <SheetPrimitive.Root>{children}</SheetPrimitive.Root>;
}

export const SheetTrigger = SheetPrimitive.Trigger;
export const SheetContent = SheetPrimitive.Content;
