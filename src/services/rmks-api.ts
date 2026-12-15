import { rmksFallbackData } from "@/data/rmks-fallback";
import type {
  ApiResponse,
  ContactFormPayload,
  HomePageData,
} from "@/types/rmks";

const getApiBaseUrl = (): string => {
  if (typeof window === "undefined") {
    return process.env.LARAVEL_API_URL || process.env.NEXT_PUBLIC_API_URL || "";
  }
  return process.env.NEXT_PUBLIC_API_URL || "";
};

async function apiFetch<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T | null> {
  const baseUrl = getApiBaseUrl().replace(/\/$/, "");
  if (!baseUrl) {
    return null;
  }

  try {
    const response = await fetch(`${baseUrl}${endpoint}`, {
      ...options,
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        ...options?.headers,
      },
    });

    if (!response.ok) {
      console.warn(
        `[RMKS API] ${endpoint} responded with status ${response.status}`
      );
      return null;
    }

    const json = (await response.json()) as ApiResponse<T> | T;
    if (json && typeof json === "object" && "data" in json) {
      return (json as ApiResponse<T>).data;
    }
    return json as T;
  } catch (error) {
    console.warn(`[RMKS API] Failed to fetch ${endpoint}:`, error);
    return null;
  }
}

/**
 * Fetches landing page data from Laravel API (`/home`) with automatic fallback
 * to local static data so the frontend remains functional before backend setup.
 */
export async function getHomePageData(): Promise<HomePageData> {
  const remoteData = await apiFetch<Partial<HomePageData>>("/home", {
    cache: "no-store",
  });

  if (!remoteData) {
    return rmksFallbackData;
  }

  return {
    ...rmksFallbackData,
    ...remoteData,
    settings: {
      ...rmksFallbackData.settings,
      ...remoteData.settings,
      contact: {
        ...rmksFallbackData.settings.contact,
        ...remoteData.settings?.contact,
      },
    },
  };
}

/**
 * Submits contact inquiry to Laravel API (`POST /contact`).
 */
export async function submitContactMessage(
  payload: ContactFormPayload
): Promise<{ ok: boolean; message: string }> {
  const baseUrl = getApiBaseUrl().replace(/\/$/, "");

  if (!baseUrl) {
    return {
      ok: true,
      message:
        "Thank you! Your inquiry has been recorded in preview mode. Connect NEXT_PUBLIC_API_URL to your Laravel backend to persist submissions.",
    };
  }

  try {
    const response = await fetch(`${baseUrl}/contact`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = (await response.json().catch(() => ({}))) as {
      message?: string;
    };

    if (!response.ok) {
      return {
        ok: false,
        message: data.message || "Unable to send message. Please try again.",
      };
    }

    return {
      ok: true,
      message: data.message || "Thank you! Your message has been sent.",
    };
  } catch {
    return {
      ok: false,
      message: "Network error while contacting the server.",
    };
  }
}
