import { readFile, readdir } from 'node:fs/promises';

const buildDirectory = new URL( '../build/', import.meta.url );
const pairs = [
	[ 'index.css', 'index-rtl.css' ],
	[ 'style-index.css', 'style-index-rtl.css' ],
];
let checkedPairs = 0;

for ( const entry of await readdir( buildDirectory, {
	withFileTypes: true,
} ) ) {
	if ( ! entry.isDirectory() ) {
		continue;
	}

	for ( const [ stylesheet, rtlStylesheet ] of pairs ) {
		const stylesheetUrl = new URL(
			`${ entry.name }/${ stylesheet }`,
			buildDirectory
		);
		let source;
		try {
			source = await readFile( stylesheetUrl, 'utf8' );
		} catch ( error ) {
			if ( error.code === 'ENOENT' ) {
				continue;
			}
			throw error;
		}

		const rtl = await readFile(
			new URL( `${ entry.name }/${ rtlStylesheet }`, buildDirectory ),
			'utf8'
		);
		if ( ! source.trim() || ! rtl.trim() ) {
			throw new Error(
				`Empty generated stylesheet pair: ${ entry.name }/${ stylesheet }`
			);
		}
		checkedPairs += 1;
	}
}

if ( checkedPairs === 0 ) {
	throw new Error( 'No generated RTL stylesheet pairs were found.' );
}

process.stdout.write( `${ checkedPairs } RTL stylesheet pairs verified.\n` );
