import { env } from '$env/dynamic/public';
import { makeContact } from '$lib/site';

export const load = () => ({ contact: makeContact(env) });
