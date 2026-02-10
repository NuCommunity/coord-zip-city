import { init } from './coords.js';

import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const data = await fs.promises.readFile(path.join(path.dirname(fileURLToPath(import.meta.url)), 'zip-city-coords.bin'));
init(data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength));

export { coordZipCity } from './coords.js';