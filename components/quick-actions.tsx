"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { useToast } from "@/components/ui/use-toast"
import { Copy, Mail, Share2, Check } from "lucide-react"
import { bio } from "@/data/bio"

export function QuickActions() {
  const { toast } = useToast()
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(bio.email)
      setCopied(true)
      toast({
        title: "Copied!",
        description: "Email address copied to clipboard",
      })
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to copy email address",
        variant: "destructive",
      })
    }
  }

  const sharePortfolio = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${bio.name} - Portfolio`,
          text: `Check out ${bio.name}'s portfolio`,
          url: typeof window !== "undefined" ? window.location.href : "",
        })
      } catch (err) {
        // User cancelled or error occurred
      }
    } else {
      // Fallback: copy URL
      try {
        await navigator.clipboard.writeText(
          typeof window !== "undefined" ? window.location.href : ""
        )
        toast({
          title: "Copied!",
          description: "Portfolio URL copied to clipboard",
        })
      } catch (err) {
        toast({
          title: "Error",
          description: "Failed to share portfolio",
          variant: "destructive",
        })
      }
    }
  }

  return (
    <div className="flex flex-wrap gap-2 justify-center">
      <Button
        variant="outline"
        size="sm"
        onClick={copyEmail}
        className="gap-2"
        aria-label="Copy email address"
      >
        {copied ? (
          <>
            <Check className="h-4 w-4" />
            Copied!
          </>
        ) : (
          <>
            <Copy className="h-4 w-4" />
            Copy Email
          </>
        )}
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={sharePortfolio}
        className="gap-2"
        aria-label="Share portfolio"
      >
        <Share2 className="h-4 w-4" />
        Share
      </Button>
      <Button
        variant="outline"
        size="sm"
        asChild
        className="gap-2"
      >
        <a href={`mailto:${bio.email}?subject=Hello from Portfolio`} aria-label="Send email">
          <Mail className="h-4 w-4" />
          Send Email
        </a>
      </Button>
    </div>
  )
}

