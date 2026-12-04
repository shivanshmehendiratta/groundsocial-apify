// Copies shared/groundsocial.js into every actor's src/ (each actor builds from its own folder).
import { copyFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
for (const actor of readdirSync(join(root, 'actors'))) {
    copyFileSync(join(root, 'shared/groundsocial.js'), join(root, 'actors', actor, 'src/groundsocial.js'));
    console.log('synced', actor);
}
