
'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

interface MarqueeTextProps {
    children: string
    className?: string
}

export function MarqueeText({
    children,
    className
}: MarqueeTextProps) {
    const containerRef = useRef<HTMLDivElement>(null)
    const textRef = useRef<HTMLSpanElement>(null)

    const [isOverflowing, setIsOverflowing] = useState(false)
    const [isHovered, setIsHovered] = useState(false)
    const [distance, setDistance] = useState(0)

    useEffect(() => {
        const container = containerRef.current
        const text = textRef.current

        if (!container || !text) return

        const updateDimensions = () => {
            const overflow = text.scrollWidth - container.clientWidth

            setIsOverflowing(overflow > 0)
            setDistance(Math.max(0, overflow))
        }

        const observer = new ResizeObserver(updateDimensions)

        observer.observe(container)
        observer.observe(text)

        updateDimensions()

        return () => observer.disconnect()
    }, [children])

    return (
        <div
            ref={containerRef}
            className={cn(
                'overflow-hidden whitespace-nowrap', 
                isOverflowing && !isHovered &&
                    '[mask-image:linear-gradient(to_right,black_0%,black_85%,transparent_100%)]',
                className
            )}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <span
                ref={textRef}
                style={{
                    '--marquee-distance': `-${distance}px`,
                } as React.CSSProperties}
                className={cn(
                    'inline-block',
                    isOverflowing && isHovered && 'animate-marquee'
                )}
            >
                {children}
            </span>
        </div>
    )
}
