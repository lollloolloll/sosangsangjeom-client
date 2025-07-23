export function getShortAddress(fullAddress: string | null): string {
  if (!fullAddress) return "";

  const parts = fullAddress.trim().split(" ");

  if (parts.length < 2) return fullAddress;

  return `${parts[0]} ${parts[1]}`;
}
