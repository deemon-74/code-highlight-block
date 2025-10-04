const { __ } = wp.i18n;
const { registerBlockType } = wp.blocks;
const { useBlockProps, RichText } = wp.blockEditor;
const { InspectorControls } = wp.blockEditor;
const { PanelBody, SelectControl } = wp.components;

registerBlockType('chb/code-highlight', {
	attributes: {
		content: { type: 'string', default: '' },
		language: { type: 'string', default: 'javascript' }
	},

	edit({ attributes, setAttributes }) {
		const { content, language } = attributes;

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

		return (
			<>
				<InspectorControls>
					<PanelBody title="Язык программирования">
						<SelectControl
							label="Язык"
							value={language}
							options={languages}
							onChange={(val) => setAttributes({ language: val })}
						/>
					</PanelBody>
				</InspectorControls>

				<div {...useBlockProps()}>
					<RichText
						tagName="pre"
						className={`language-${language}`}
						value={content}
						onChange={(val) => setAttributes({ content: val })}
						placeholder="Вставьте код (переносы строк сохраняются)..."
						allowedFormats={[]}
						__unstableMultilineTag="br"
						__unstableDisableFormats
						style={{ whiteSpace: 'pre', fontFamily: 'monospace', margin: 0, padding: '1em' }}
					/>
				</div>
			</>
		);
	},

	save({ attributes }) {
		const { content, language } = attributes;
		return (
			<div {...useBlockProps.save()}>
				<pre className={`language-${language}`}>
					<code>{content}</code>
				</pre>
			</div>
		);
	}
});