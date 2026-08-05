import { registerBlockType } from '@wordpress/blocks';

import Edit from './edit';
import metadata from './block.json';
import save from './save';
import './editor.scss';

registerBlockType( metadata.name, {
	edit: Edit,
	save,
} );
