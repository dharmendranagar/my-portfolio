"use client"

import Image from "next/image"
import { useState } from "react"
import { Skeleton } from "@/components/ui/skeleton"

interface OptimizedImageProps {
  src: string
  alt: string
  width?: number
  height?: number
  className?: string
  priority?: boolean
  fill?: boolean
  fallback?: string
}

export function OptimizedImage({
  src,
  alt,
  width,
  height,
  className = "",
  priority = false,
  fill = false,
  fallback,
}: OptimizedImageProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [imgSrc, setImgSrc] = useState(src)

  return (
    <div className="relative">
      {isLoading && (
        <Skeleton className={`absolute inset-0 ${fill ? "" : `w-full h-full`}`} />
      )}
      <Image
        src={imgSrc}
        alt={alt}
        width={fill ? undefined : width}
        height={fill ? undefined : height}
        fill={fill}
        className={className}
        priority={priority}
        onLoad={() => setIsLoading(false)}
        onError={() => {
          if (fallback && imgSrc !== fallback) {
            setImgSrc(fallback)
          } else {
            setIsLoading(false)
          }
        }}
        loading={priority ? undefined : "lazy"}
      />
    </div>
  )
}

