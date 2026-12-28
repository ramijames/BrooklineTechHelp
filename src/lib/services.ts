import type { IconName } from './icons';

export type Service = { slug: string; title: string; icon: IconName; text: string; points: string[] };

/** The devices, on the home page and on the Services page. To add one, add one entry here. */
export const SERVICES: Service[] = [
	{
		slug: 'computers',
		title: 'Computers',
		icon: 'laptop',
		text: 'Windows computers and Macs, new or old. We find out why it is slow or stuck, and we fix it with you.',
		points: ['Speed up a slow computer', 'Check for malware and remove it', 'Set up backups, email and updates']
	},
	{
		slug: 'phones',
		title: 'Phones',
		icon: 'phone',
		text: 'iPhone and Android. We set it up the way you like it, and we move your things from the old one.',
		points: ['Make the text bigger', 'Move contacts and photos to a new phone', 'Block unwanted calls and messages']
	},
	{
		slug: 'tablets',
		title: 'Tablets',
		icon: 'tablet',
		text: 'For reading, video calls and photos. We connect it to the accounts and devices that you already have.',
		points: ['Set up video calls with the family', 'Connect it to your phone and email', 'Add books, news and video apps']
	},
	{
		slug: 'wifi',
		title: 'Wi-Fi',
		icon: 'router',
		text: 'No connection, or a weak signal in one room. We test the whole home and find the cause.',
		points: ['Get you back online', 'Improve the signal in every room', 'Set a strong password, and connect your devices']
	},
	{
		slug: 'tvs',
		title: 'TVs',
		icon: 'tv',
		text: 'Smart TVs, streaming boxes and speakers. We connect them, and we make them easier to use.',
		points: ['Connect the TV to the internet', 'Set up your streaming services', 'Use one remote where that is possible']
	},
	{
		slug: 'printers',
		title: 'Printers',
		icon: 'printer',
		text: 'Paper jams, new ink, and the printer that says “offline”.',
		points: ['Connect the printer to all your devices', 'Clear jams and change the ink', 'Set up scanning and copying']
	},
	{
		slug: 'fax',
		title: 'Even fax',
		icon: 'fax',
		text: 'Some offices still ask for one. We set it up, test the line, and send a first page.',
		points: ['Connect the machine to your phone line', 'Send and receive a test page', 'Show you ways to fax without a machine']
	}
];

export const ALSO: { title: string; icon: IconName; text: string }[] = [
	{ title: 'New devices', icon: 'box', text: 'We unpack it, set it up, and move your photos and contacts.' },
	{ title: 'Scam messages', icon: 'shield', text: 'We look at it with you, and tell you if it is safe.' },
	{ title: 'Email', icon: 'mail', text: 'Find lost messages, and send photos.' },
	{ title: 'Online forms', icon: 'form', text: 'We sit with you while you fill them in.' }
];
