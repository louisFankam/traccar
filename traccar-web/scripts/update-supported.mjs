// Regenerates the lists shown on the public "supported trackers" page.
//   protocols: read from the server source (ProtocolConfig.java)
//   devices:   read from the public Traccar device list (traccar.org/devices)
// Usage: node scripts/update-supported.mjs
import { readFile, writeFile } from 'node:fs/promises';
import { URL, fileURLToPath } from 'node:url';
import console from 'node:console';

const { fetch } = globalThis;

const root = (path) => fileURLToPath(new URL(path, import.meta.url));

const decode = (text) =>
  text
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();

const source = await readFile(
  root('../../src/main/java/org/traccar/config/ProtocolConfig.java'),
  'utf8',
);
const protocols = [...source.matchAll(/put\((\w+)Protocol\.class,\s*(\d+)\)/g)]
  .map(([, name, port]) => [name.toLowerCase(), Number(port)])
  .sort((a, b) => a[0].localeCompare(b[0]));
const known = new Set(protocols.map(([name]) => name));

const html = await (await fetch('https://www.traccar.org/devices/')).text();
const body = html.slice(html.indexOf('<tbody id="devices">'));
const devices = [];
for (const [, row] of body.matchAll(/<tr>([\s\S]*?)<\/tr>/g)) {
  const cells = [...row.matchAll(/<td>([\s\S]*?)<\/td>/g)].map(([, cell]) => decode(cell));
  if (cells.length === 3) {
    const [name, protocol, port] = cells;
    const label = name.replace(/\s*RECOMMENDED$/i, '');
    if (known.has(protocol) && /^\d+$/.test(port)) {
      devices.push([label, protocol, Number(port)]);
    }
  }
}

await writeFile(root('../src/landing/data/protocols.json'), `${JSON.stringify(protocols)}\n`);
await writeFile(root('../src/landing/data/devices.json'), `${JSON.stringify(devices)}\n`);
console.log(`${protocols.length} protocols, ${devices.length} devices`);
