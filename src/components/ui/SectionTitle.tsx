import { cn } from '@/lib/utils'

type Props = {
    title: string
    subtitle?: string
    align?: 'left' | 'center'
    className?: string
}

export function SectionTitle({ title, subtitle, align = 'center', className }: Props) {
    return (
        <div
            className={cn(
                'max-w-2xl mx-auto',
                align === 'left' ? 'text-left ml-0' : 'text-center',
                className
            )}
        >
            <h2 className="text-3xl md:text-4xl font-serif font-bold">{title}</h2>
            {subtitle && <p className="mt-2 text-gray-600">{subtitle}</p>}
        </div>
    )
}
