/** 2026-12-17 becomes December 17, 2026. */
export const longDate = (date: string) =>
	new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' });
