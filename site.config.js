// The one place to change when the custom domain is connected:
// set siteUrl to e.g. "https://auramedias.com" and add the domain to public/CNAME.
export const siteUrl = 'https://yasmin-elmanzalawy.github.io/auramedia'

// The path the site is served from, worked out from siteUrl ("/auramedia/" now, "/" on a custom domain).
export const basePath = new URL(siteUrl + '/').pathname
