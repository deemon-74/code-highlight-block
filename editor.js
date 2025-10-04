(function () {
	'use strict';

	const { registerBlockType } = wp.blocks;
	const { useBlockProps, RichText } = wp.blockEditor;
	const { InspectorControls } = wp.blockEditor;
	const { PanelBody, SelectControl } = wp.components;

	const languages = [
		{ label: 'JavaScript', value: 'javascript' },
		{ label: 'HTML', value: 'html' },
		{ label: 'CSS', value: 'css' },
		{ label: 'PHP', value: 'php' },
		{ label: 'Python', value: 'python' },
		{ label: 'Bash', value: 'bash' },
		{ label: 'JSON', value: 'json' },
		{ label: 'Plain Text', value: 'text' }
	];

	registerBlockType('code-highlight-block/code', {
		attributes: {
			content: { type: 'string', default: '' },
			language: { type: 'string', default: 'javascript' }
		},

		edit: function (props) {
			const { attributes, setAttributes } = props;
			const { content, language } = attributes;
			const el = wp.element.createElement;

			return [
				el(
					InspectorControls,
					{ key: 'inspector' },
					el(
						PanelBody,
						{ title: 'Язык программирования' },
						el(
							SelectControl,
							{
								label: 'Язык',
								value: language,
								options: languages,
								onChange: (val) => setAttributes({ language: val })
							}
						)
					)
				),
				el(
					'div',
					useBlockProps(),
					el(
						RichText,
						{
							tagName: 'pre',
							className: 'language-' + language,
							value: content,
							onChange: (val) => setAttributes({ content: val }),
							placeholder: 'Вставьте код (переносы строк сохраняются)...',
							allowedFormats: [],
							__unstableMultilineTag: 'br',
							__unstableDisableFormats: true,
							style: { whiteSpace: 'pre', fontFamily: 'monospace', padding: '1em', margin: 0 }
						}
					)
				)
			];
		},

		save: function (props) {
			const { attributes } = props;
			const { content, language } = attributes;
			const el = wp.element.createElement;

			return el(
				'div',
				useBlockProps.save(),
				el(
					'pre',
					{ className: 'language-' + language },
					el('code', null, content)
				)
			);
		}
	});
})();