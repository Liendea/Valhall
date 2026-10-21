export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2026-09-16'

export const dataset = assertValue(
  process.env.NEXT_PUBLIC_SANITY_DATASET,
  'Missing environment variable: NEXT_PUBLIC_SANITY_DATASET'
)

export const projectId = assertValue(
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  'Missing environment variable: NEXT_PUBLIC_SANITY_PROJECT_ID'
)

// Privat dataset för medlemsregistret. Namnet är inte hemligt (Studio i
// webbläsaren behöver det) — skyddet är att datasetet är privat, så att
// det bara går att läsa med inloggning eller token.
export const membersDataset =
  process.env.NEXT_PUBLIC_SANITY_MEMBERS_DATASET || 'members'

function assertValue<T>(v: T | undefined, errorMessage: string): T {
  if (v === undefined) {
    throw new Error(errorMessage)
  }

  return v
}
