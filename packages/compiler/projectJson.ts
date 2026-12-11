export const LEGACY_PROJECT_MAX_BYTES = 100_000;
export const ADAPTIVE_PROJECT_MAX_BYTES = 200_000;

export function projectJsonByteLength(text: string): number {
  return new TextEncoder().encode(text).byteLength;
}

export function serializeProjectJson(
  value: unknown,
  maximumBytes: number,
  versionLabel: string,
): string {
  const formatted = JSON.stringify(value, null, 2);
  if (projectJsonByteLength(formatted) <= maximumBytes) return formatted;

  const compact = JSON.stringify(value);
  if (projectJsonByteLength(compact) <= maximumBytes) return compact;

  throw new Error(
    `${versionLabel} is too large to save. Keep the saved JSON under ${Math.floor(maximumBytes / 1000)} KB.`,
  );
}

export function assertProjectJsonSize(
  text: string,
  maximumBytes: number,
  versionLabel: string,
): void {
  if (projectJsonByteLength(text) > maximumBytes)
    throw new Error(
      `${versionLabel} is too large. Open a project under ${Math.floor(maximumBytes / 1000)} KB.`,
    );
}
