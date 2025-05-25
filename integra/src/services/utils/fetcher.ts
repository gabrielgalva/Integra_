const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5132";

export async function fetcher<T>(
  endpoint: string,
  options: RequestInit
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;

  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  const response = await fetch(url, { ...options, headers });

  if (!response.ok) {
    const contentType = response.headers.get("content-type");
    let errorMessage = "Erro desconhecido";

    if (contentType && contentType.includes("application/json")) {
      const errorData = await response.json();
      errorMessage =
        errorData?.message ||
        errorData?.error ||
        "Erro ao se comunicar com o servidor";
    } else {
      errorMessage = await response.text();
    }

    throw new Error(errorMessage);
  }

  return response.json();
}
