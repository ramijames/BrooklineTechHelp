import type { IconName } from './icons';

export type Service = { slug: string; title: string; icon: IconName; text: string; points: string[] };

/** To add a service, add one entry here. */
export const SERVICES: Service[] = [
	{
		slug: 'computers',
		title: 'Computers',
		icon: 'laptop',
		text: 'Windows computers and Macs, new or old. We help when it is slow, stuck, or full of strange messages.',
		points: ['Make a slow computer work better', 'Remove unwanted programs', 'Set up email, updates and backups']
	},
	{
		slug: 'phones-and-tablets',
		title: 'Phones and tablets',
		icon: 'phone',
		text: 'We set it up the way you like it, and we show you how to use it.',
		points: ['Make the text bigger', 'Set up video calls with the family', 'Find, save and share your photos']
	},
	{
		slug: 'internet-and-wifi',
		title: 'Internet and Wi-Fi',
		icon: 'router',
		text: 'No connection, a weak signal, or a password nobody remembers.',
		points: ['Get you back online', 'Improve the signal in every room', 'Connect your phone, computer and TV']
	},
	{
		slug: 'printers',
		title: 'Printers',
		icon: 'printer',
		text: 'Paper jams, new ink, and the printer that says “offline”.',
		points: ['Connect the printer to your devices', 'Clear jams and change the ink', 'Show you how to scan and copy']
	}
];

export const ALSO: { title: string; icon: IconName; text: string }[] = [
	{ title: 'Fax machines', icon: 'fax', text: 'We set it up, test the line, and send a first page together.' },
	{ title: 'New devices', icon: 'box', text: 'We unpack it, set it up, and move your photos and contacts.' },
	{ title: 'Your TV', icon: 'tv', text: 'Connect it to the internet and find your shows.' },
	{ title: 'Scam messages', icon: 'shield', text: 'We look at it with you, and tell you if it is safe.' },
	{ title: 'Email', icon: 'mail', text: 'Find lost messages, and send photos.' },
	{ title: 'Online forms', icon: 'form', text: 'We sit with you while you fill them in.' }
];

/** The big list on the home page. */
export const DEVICES: { title: string; icon: IconName }[] = [
	{ title: 'Computers', icon: 'laptop' },
	{ title: 'Phones', icon: 'phone' },
	{ title: 'Tablets', icon: 'tablet' },
	{ title: 'Wi-Fi', icon: 'router' },
	{ title: 'TVs', icon: 'tv' },
	{ title: 'Printers', icon: 'printer' },
	{ title: 'Even fax', icon: 'fax' }
];
