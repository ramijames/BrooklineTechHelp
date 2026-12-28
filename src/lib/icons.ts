// Icon shapes on a 24 x 24 grid. The source is design/icons.js, from the approved Figma design.
export const ICONS = {
	laptop: '<rect x="4" y="3.5" width="16" height="12.5" rx="2.5"/><rect x="1.5" y="16" width="21" height="4" rx="2"/>',
	phone: '<rect x="6.5" y="1.5" width="11" height="21" rx="3"/><path fill="none" d="M11 4.8h2"/>',
	tablet: '<rect x="3.5" y="1.5" width="17" height="21" rx="3"/><path fill="none" d="M11 19.5h2"/>',
	router: '<path fill="none" d="M6 15V8M18 15V8M9.5 9q2.5-2.3 5 0M7.5 5.5q4.5-4 9 0"/><rect x="1.5" y="13" width="21" height="8.5" rx="3"/>',
	tv: '<path fill="none" d="M8 1.5l4 3.5 4-3.5M7.5 19v2.5M16.5 19v2.5"/><rect x="1.5" y="5" width="21" height="14" rx="3"/>',
	printer: '<rect x="6" y="1.5" width="12" height="8" rx="1"/><rect x="1.5" y="6.5" width="21" height="11.5" rx="3"/><rect x="6.5" y="15.7" width="11" height="6.8" rx="1"/>',
	fax: '<rect x="10" y="1.5" width="9" height="9" rx="1"/><rect x="3" y="7.5" width="19.5" height="14" rx="3"/><rect x="1.5" y="5.5" width="6" height="16" rx="2.5"/>',
	wifi: '<path fill="none" d="M2 9.5q10-9 20 0M5.5 13.5q6.5-6 13 0M9 17.2q3-2.8 6 0M12 20.7v.01"/>',
	home: '<path d="M4.5 9.5v9.5q0 2.5 2.5 2.5h10q2.5 0 2.5-2.5V9.5L12 3.5Z"/><path fill="none" d="M2 11.5L10.8 3.6q1.2-1 2.4 0L22 11.5M10 21.5v-4q0-2 2-2t2 2v4"/>',
	price: '<path fill="none" d="M16.7 7.5Q16 4.8 12 4.8Q7.3 4.8 7.3 8.3Q7.3 11.3 12 12Q16.9 12.8 16.9 15.8Q16.9 19.2 12 19.2Q7.6 19.2 7 16.3M12 2v20"/>',
	cal: '<rect x="3" y="4.5" width="18" height="17" rx="3"/><path fill="none" d="M3 10h18M8 2.2v4M16 2.2v4M9 15.8l2.2 2 3.8-3.8"/>',
	shield: '<path d="M12 2.2C14.5 4.2 17 5 20.5 5.2V12C20.5 17 16.5 20.2 12 21.9C7.5 20.2 3.5 17 3.5 12V5.2C7 5 9.5 4.2 12 2.2Z"/><path fill="none" d="M8.5 12l2.5 2.5 4.5-4.7"/>',
	code: '<rect x="3" y="3.5" width="18" height="12.5" rx="2.5"/><path fill="none" d="M1.5 20.5h21M10 7.5L7.8 9.8 10 12M14 7.5l2.2 2.3-2.2 2.2"/>',
	idea: '<path d="M9 17.5C9 14.5 5 13.5 5 9A7 7 0 0 1 19 9C19 13.5 15 14.5 15 17.5Z"/><path fill="none" d="M10 21.7h4"/>',
	smile: '<circle cx="12" cy="12" r="10"/>',
	lock: '<path fill="none" d="M7.5 11V7a4.5 4.5 0 0 1 9 0v4"/><rect x="3.5" y="10.5" width="17" height="11" rx="3.5"/><path fill="none" d="M12 15v2"/>',
	call: '<path d="M21.5 16.7v2.8a2.2 2.2 0 0 1-2.4 2.2A18.5 18.5 0 0 1 2.3 4.9A2.2 2.2 0 0 1 4.5 2.5h2.8a2.2 2.2 0 0 1 2.2 1.9q.2 1.4.7 2.6a2.2 2.2 0 0 1-.5 2.3L8.5 10.5a15 15 0 0 0 5 5l1.2-1.2a2.2 2.2 0 0 1 2.3-.5q1.2.5 2.6.7a2.2 2.2 0 0 1 1.9 2.2Z"/>',
	wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z"/>',
	check: '<path fill="none" d="M4 12.5l5.5 5.5L20 6.5"/>',
	box: '<rect x="3" y="8" width="18" height="13.5" rx="2.5"/><rect x="1.5" y="3.5" width="21" height="6" rx="2"/><path fill="none" d="M10 14h4"/>',
	mail: '<rect x="1.5" y="4" width="21" height="16" rx="3"/><path fill="none" d="M4 8l6.3 4.8q1.7 1.2 3.4 0L20 8"/>',
	form: '<rect x="4" y="1.8" width="16" height="20.4" rx="3"/><path fill="none" d="M8.5 8h7M8.5 12h7M8.5 16h3.5"/>',
	chat: '<path d="M5 3h14q3 0 3 3v8q0 3-3 3H11.5L7 21.5V17H5q-3 0-3-3V6q0-3 3-3z"/><path fill="none" d="M8 10v.01M12 10v.01M16 10v.01"/>',
	clock: '<circle cx="12" cy="12" r="10"/><path fill="none" d="M12 6.5V12l3.7 2.2"/>',
	pin: '<path d="M12 22.2C8 17.7 4.7 14 4.7 9.3a7.3 7.3 0 0 1 14.6 0C19.3 14 16 17.7 12 22.2Z"/><circle cx="12" cy="9.3" r="2.3"/>',
	gift: '<rect x="3.5" y="10.5" width="17" height="11" rx="2.5"/><rect x="2" y="6.8" width="20" height="4.7" rx="1.5"/><path fill="none" d="M12 7v14.5M12 6.8C9 6.8 6.3 5.8 6.8 3.6S11 2.2 12 6.8C13 2.2 16.7 1.4 17.2 3.6S15 6.8 12 6.8"/>',
	eye: '<path d="M1.5 12C4.5 7 8 4.8 12 4.8s7.5 2.2 10.5 7.2C19.5 17 16 19.2 12 19.2S4.5 17 1.5 12Z"/><circle cx="12" cy="12" r="3"/>',
	folder: '<path d="M1.8 7q0-3 3-3h3.7q1.3 0 2.1 1l1.2 1.5h7.4q3 0 3 3v8q0 3-3 3H4.8q-3 0-3-3z"/>',
	hang: '<path d="M1.5 12.5C1.5 4 22.5 4 22.5 12.5Q22.5 14.5 21 14.5H17.5Q16 14.5 16 12.5V11.3C13.5 10.3 10.5 10.3 8 11.3V12.5Q8 14.5 6.5 14.5H3Q1.5 14.5 1.5 12.5Z"/><path fill="none" d="M12 15v6M9.3 18.5l2.7 2.7 2.7-2.7"/>',
	card: '<rect x="1.5" y="4" width="21" height="16" rx="3"/><path fill="none" d="M1.5 9.5h21M6 15h3.5"/>',
	id: '<rect x="1.5" y="4" width="21" height="16" rx="3"/><path fill="none" d="M5 15.8q3-3 6 0M15 10h3.5M15 14.5h3.5"/><circle cx="8" cy="9.8" r="1.9"/>',
	people: '<path fill="none" d="M15.5 3.8a4 4 0 0 1 0 7.8M18.2 14.8q4.3 1.2 4.3 6.2"/><circle cx="8.5" cy="7.7" r="4"/><path fill="none" d="M1.5 21q0-6.5 7-6.5t7 6.5"/>',
	video: '<rect x="1.5" y="5.5" width="14.5" height="13" rx="3"/><path fill="none" d="M16 10.8l4.5-3q2-1.2 2 .9v6.6q0 2.1-2 .9l-4.5-3"/>',
	text: '<path fill="none" d="M1.5 19.5L7.5 4.5l6 15M3.6 14.5h7.8M15.8 19.5l3.3-8.5 3.3 8.5M17 16.7h4.2"/>',
	warning: '<path d="M10 4q2-3.2 4 0l8.2 13.7q1.7 3.3-1.9 3.5H3.7q-3.6-.2-1.9-3.5z"/><path fill="none" d="M12 9v4.5M12 17.3v.01"/>',
	camera: '<path d="M4.8 6.8h2.7l1.3-2q.6-.8 1.5-.8h3.4q.9 0 1.5.8l1.3 2h2.7q3 0 3 3v7.2q0 3-3 3H4.8q-3 0-3-3V9.8q0-3 3-3z"/><circle cx="12" cy="13" r="3.6"/>',
	money: '<rect x="1.5" y="5" width="21" height="14" rx="3"/><circle cx="12" cy="12" r="3"/><path fill="none" d="M5.5 12v.01M18.5 12v.01"/>',
	door: '<path d="M5 21.5V5q0-2.8 2.8-2.8h8.4q2.8 0 2.8 2.8v16.5"/><path fill="none" d="M2 21.5h20M15 12.5v.01"/>'
} as const;

export type IconName = keyof typeof ICONS;

/** Face position for device icons and the smile icon: x, y, scale. */
export const FACES: Partial<Record<IconName, [number, number, number]>> = {"laptop":[12,9,0.9],"phone":[12,11,0.62],"tablet":[12,10.5,1],"router":[12,16.7,0.75],"tv":[12,11.5,1],"printer":[12,10.2,0.72],"fax":[15,14,0.8],"smile":[12,11,1.4]};
