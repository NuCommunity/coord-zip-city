import { init } from './coords.js';

const url = new URL('./zip-city-coords.bin', import.meta.url);

const f = await fetch(url);
const ab = await f.arrayBuffer();

await init(ab);

export { coordZipCity } from './coords.js';