import { env } from '$env/dynamic/public';
import { makeContact } from './site';

/** The values from netlify.toml. Netlify gives them to the build only, not to the running site. Elsewhere this is empty. */
declare const __NETLIFY_ENV__: Record<string, string>;

/** The phone number, the email address and the site address, from the settings. */
export const getContact = () => makeContact({ ...__NETLIFY_ENV__, ...env });
