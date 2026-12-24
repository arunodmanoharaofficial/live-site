import fs from 'node:fs'
import assert from 'node:assert/strict'
const html=fs.readFileSync('out/index.html','utf8')
for(const id of ['home','about','projects','playlist','contact']){
 assert(html.includes('id="'+id+'"'),id)
 assert(html.includes('href="#'+id+'"'),id)
}
for(const [,link] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
 if(link.startsWith('/'))assert(fs.existsSync('out'+link.split('?')[0]),link)
 else if(link.startsWith('#'))assert(html.includes('id="'+link.slice(1)+'"'),link)
 else assert(/^https:|^mailto:|^data:/.test(link),link)
}
for(const path of ['v411/social.jpg','v411/AM-Signature.glb','v411/manrope.woff2','v411/projects.webp','v411/projects-small.webp','v411/portrait.webp','sitemap.xml','robots.txt','_headers','404.html'])assert(fs.statSync('out/'+path).size>0,path)
for(const key of ['og:image','twitter:image','canonical','application/ld+json'])assert(html.includes(key),key)
assert(!html.includes('resume.pdf'))
console.log('Pass: 5 sections, local links, public assets, metadata, fallback and Cloudflare headers')
