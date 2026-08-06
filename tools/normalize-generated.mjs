import { readFile, writeFile } from 'node:fs/promises';

const manifestPath = new URL( '../build/blocks-manifest.php', import.meta.url );
const manifest = await readFile( manifestPath, 'utf8' );
const directAccessGuard = "defined( 'ABSPATH' ) || exit;";
const guardedManifest = manifest.includes( directAccessGuard )
	? manifest
	: manifest.replace( /^<\?php\n/, `<?php\n${ directAccessGuard }\n` );

await writeFile( manifestPath, guardedManifest.replace( /[\t ]+$/gm, '' ) );
