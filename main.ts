import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

// Copy only POSTS.json, preserving its bytes; this program never uses the network.
const source = resolve(process.env.MAKEFUN_BOT_DIR ?? '/bot', 'POSTS.json');
const destination = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const manifest = readFileSync(source);
mkdirSync(destination, { recursive: true });
writeFileSync(resolve(destination, 'POSTS.json'), manifest);
