import * as AvatarPrimitive from "@radix-ui/react-avatar";

export function Avatar({ src, fallback }: { src: string; fallback: string }) {
    return (
        <AvatarPrimitive.Root className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gray-200">
            <AvatarPrimitive.Image src={src} className="h-full w-full rounded-full object-cover" />
            <AvatarPrimitive.Fallback>{fallback}</AvatarPrimitive.Fallback>
        </AvatarPrimitive.Root>
    );
}
