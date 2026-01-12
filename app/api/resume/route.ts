import { NextResponse } from "next/server"
import fs from "fs"
import path from "path"

export async function GET() {
  try {
    // Path to resume file - user should add their resume.pdf in public folder
    const filePath = path.join(process.cwd(), "public", "resume.pdf")

    // Check if file exists
    if (!fs.existsSync(filePath)) {
      // Return a placeholder response or create a simple PDF
      return NextResponse.json(
        { error: "Resume not found. Please add resume.pdf to the public folder." },
        { status: 404 }
      )
    }

    // Read the file
    const fileBuffer = fs.readFileSync(filePath)

    // Return the PDF file
    return new NextResponse(fileBuffer, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'attachment; filename="Dharmendra_Nagar_Resume.pdf"',
      },
    })
  } catch (error) {
    console.error("Resume download error:", error)
    return NextResponse.json(
      { error: "Failed to download resume" },
      { status: 500 }
    )
  }
}

