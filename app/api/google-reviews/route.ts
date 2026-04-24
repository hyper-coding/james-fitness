import { NextResponse } from "next/server"

const PLACE_ID = "ChIJsT3CvQud-DkR33mUAVy9Lo0"
const FIELDS = "reviews"

export async function GET() {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY

  if (!apiKey) {
    return NextResponse.json(
      {
        success: false,
        message: "Google Places API key is not configured.",
      },
      { status: 500 }
    )
  }

  const params = new URLSearchParams({
    place_id: PLACE_ID,
    fields: FIELDS,
    key: apiKey,
  })

  try {
    const response = await fetch(
      `https://maps.googleapis.com/maps/api/place/details/json?${params.toString()}`,
      { cache: "no-store" }
    )

    if (!response.ok) {
      return NextResponse.json(
        {
          success: false,
          message: "Failed to fetch Google Reviews.",
        },
        { status: response.status }
      )
    }

    const data = await response.json()

    if (data.status !== "OK" || !Array.isArray(data.result?.reviews)) {
      return NextResponse.json(
        {
          success: false,
          message: data.error_message || "No reviews available.",
        },
        { status: 502 }
      )
    }

    const reviews = data.result.reviews
      .slice(0, 5)
      .map((review: any) => ({
        author_name: review.author_name ?? "Anonymous",
        rating: review.rating ?? 0,
        text: review.text ?? "",
        profile_photo_url: review.profile_photo_url ?? "",
      }))

    return NextResponse.json({ success: true, reviews })
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Unable to fetch Google Reviews.",
      },
      { status: 500 }
    )
  }
}
