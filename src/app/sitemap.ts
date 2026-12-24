export const dynamic='force-static'
export default function sitemap(){
 return [{url:new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.arunod.us').href}]
}
