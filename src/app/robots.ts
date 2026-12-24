export const dynamic='force-static'
export default function robots(){
 const base=process.env.NEXT_PUBLIC_SITE_URL || 'https://www.arunod.us'
 return {rules:{userAgent:'*',allow:'/'},sitemap:new URL('/sitemap.xml',base).href}
}
