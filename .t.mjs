import { compile } from '@tailwindcss/node';
import fs from 'fs';
const css = fs.readFileSync('app/globals.css','utf8');
try {
 const c = await compile(css, { base: process.cwd(), onDependency(){} });
 const out = c.build(['bg-amber-50','m-4']);
 console.log('OK', out.length);
 console.log(out.split('\n').filter(l=>/post-form|amber|body/.test(l)).slice(0,20).join('\n'));
} catch(e){ console.log('ERR', e.message); }
