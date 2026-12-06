/** Next expects bare hostnames, not URLs. Keep cross-origin HMR opt-in. */
export function developmentHosts(value: string | undefined): string[] {
  const host = value?.trim().toLowerCase()
  if (!host) return []
  const label = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/
  if (host.length > 253 || !host.split('.').every((part) => label.test(part))) {
    throw new Error(
      'ELLA_DEV_HOSTNAME must be one DNS hostname or IPv4 address, without a scheme, port, or wildcard.',
    )
  }
  return [host]
}
