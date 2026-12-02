const GITHUB_HANDLE = /^[A-Za-z0-9-]+$/;

export function safeHttpsUrl(value?: string | null): string | null {
  if (!value) {
    return null;
  }

  try {
    const url = new URL(value);

    if (url.protocol !== "https:") {
      return null;
    }

    return url.toString();
  } catch {
    return null;
  }
}

export function urlHost(value: string): string {
  try {
    return new URL(value).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

export function githubProfileUrl(handle?: string): string | null {
  if (!handle || !GITHUB_HANDLE.test(handle)) {
    return null;
  }

  return safeHttpsUrl(`https://github.com/${handle}`);
}

export function formatDateId(value: string): string {
  const date = new Date(`${value}T00:00:00`);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}
