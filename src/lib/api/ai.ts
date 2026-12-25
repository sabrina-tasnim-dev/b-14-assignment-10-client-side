export type AiChatRequest = {
  message: string;
  budget?: number;
  guestCount?: number;
};

function publicApiBase(): string {
  const base = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "");
  if (!base) {
    throw new Error("API URL is not configured.");
  }
  return base;
}

export async function sendChatMessage(input: AiChatRequest): Promise<string> {
  let response: Response;

  try {
    response = await fetch(`${publicApiBase()}/api/ai/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(input),
      // Backend allows 25s per Gemini attempt (with one fallback), so this
      // never hangs longer than the server can take.
      signal: AbortSignal.timeout(75_000),
    });
  } catch (error) {
    if (error instanceof Error && error.name === "TimeoutError") {
      throw new Error("The AI service took too long. Please try again.");
    }
    throw new Error("Could not reach the AI service. Please try again.");
  }

  const result = (await response.json().catch(() => ({}))) as {
    answer?: unknown;
    message?: unknown;
  };

  if (!response.ok) {
    throw new Error(
      typeof result.message === "string" && result.message
        ? result.message
        : "AI service is unavailable. Please try again.",
    );
  }

  if (typeof result.answer !== "string" || !result.answer.trim()) {
    throw new Error("AI returned an empty response. Please try again.");
  }

  return result.answer;
}
