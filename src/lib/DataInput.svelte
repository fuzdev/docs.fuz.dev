<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { SvelteHTMLElements } from 'svelte/elements';
	import { from_hex } from '@fuzdev/fuz_util/hex.ts';
	import { format_bytes } from '@fuzdev/fuz_util/bytes.ts';

	type Encoding = 'text' | 'hex' | 'base64';

	const encodings: Array<Encoding> = ['text', 'hex', 'base64'];

	const placeholders: Record<Encoding, string> = {
		text: 'type or paste text',
		hex: 'type or paste hex, e.g. 48656c6c6f',
		base64: 'type or paste base64, e.g. SGVsbG8='
	};

	let {
		// write-only bindable output, which the rule reads as unused
		// eslint-disable-next-line @typescript-eslint/no-unused-vars
		value = $bindable(null),
		encoding = $bindable('text'),
		children,
		...rest
	}: SvelteHTMLElements['div'] & {
		/** The bytes the input holds. `null` when it is empty or doesn't decode. */
		value?: Uint8Array | null;
		/** How the typed input is read. A loaded file is read as bytes whatever this is. */
		encoding?: Encoding;
		children?: Snippet;
	} = $props();

	const encoder = new TextEncoder();

	let typed = $state('');
	let file: { name: string; size: number; bytes: Uint8Array } | null = $state.raw(null);
	let file_error: string | null = $state(null);
	let dragging = $state(false);

	let file_input_el: HTMLInputElement | undefined = $state();

	const decode_base64 = (s: string): Uint8Array | null => {
		try {
			return Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
		} catch {
			return null;
		}
	};

	const decode = (input: string, enc: Encoding): { bytes: Uint8Array | null; error?: string } => {
		switch (enc) {
			case 'text':
				return { bytes: input.length > 0 ? encoder.encode(input) : null };
			case 'hex': {
				if (!/\S/.test(input)) return { bytes: null };
				const bytes = from_hex(input);
				return bytes ? { bytes } : { bytes: null, error: 'not valid hex' };
			}
			case 'base64': {
				const trimmed = input.replace(/\s/g, '');
				if (!trimmed) return { bytes: null };
				const bytes = decode_base64(trimmed);
				return bytes ? { bytes } : { bytes: null, error: 'not valid base64' };
			}
		}
	};

	const decoded = $derived(decode(typed, encoding));

	$effect.pre(() => {
		value = file ? file.bytes : decoded.bytes;
	});

	const read_file = async (f: File): Promise<void> => {
		file_error = null;
		try {
			file = { name: f.name, size: f.size, bytes: new Uint8Array(await f.arrayBuffer()) };
		} catch {
			file = null;
			file_error = `could not read ${f.name}`;
		}
	};

	const clear_file = (): void => {
		file = null;
		if (file_input_el) file_input_el.value = '';
	};

	const ondrop = (e: DragEvent): void => {
		e.preventDefault();
		dragging = false;
		const f = e.dataTransfer?.files[0];
		if (f) void read_file(f);
	};

	const ondragover = (e: DragEvent): void => {
		e.preventDefault();
		dragging = true;
	};

	const ondragleave = (e: DragEvent): void => {
		// leaving into a child still counts as over the zone
		if (!(e.currentTarget as Element).contains(e.relatedTarget as Node | null)) dragging = false;
	};

	const paste = async (): Promise<void> => {
		try {
			typed = await navigator.clipboard.readText();
		} catch {
			// the browser denied clipboard access, which leaves native paste
		}
	};

	const onfilechange = (e: Event): void => {
		const f = (e.currentTarget as HTMLInputElement).files?.[0];
		if (f) void read_file(f);
	};
</script>

<!-- the whole input takes a dropped file, text mode or not -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<div {...rest} class={['data-input', { dragging }, rest.class]} {ondrop} {ondragover} {ondragleave}>
	{#if file}
		<div class="file-card panel p_md row gap_md">
			<div class="flex:1">
				<strong>{file.name}</strong>
				<div class="text_70">{format_bytes(file.size)}</div>
			</div>
			<button type="button" onclick={() => file_input_el?.click()}>change file</button>
			<button type="button" onclick={clear_file}>clear</button>
		</div>
	{:else}
		<fieldset class="row gap_md mb_sm">
			<legend class="sr_only">read the input as</legend>
			{#each encodings as enc (enc)}
				<label class="row gap_xs mb_0">
					<input type="radio" name="encoding" value={enc} bind:group={encoding} />
					{enc}
				</label>
			{/each}
		</fieldset>
		<div class="row gap_xs align-items:flex-start mb_sm">
			<textarea
				bind:value={typed}
				placeholder={placeholders[encoding]}
				aria-label="input, read as {encoding}"
				aria-invalid={decoded.error ? true : undefined}
				rows="6"
				spellcheck={encoding === 'text'}
				class="flex:1 mb_0"></textarea>
			<button type="button" onclick={paste}>paste</button>
		</div>
		<div class="row gap_md">
			<button type="button" onclick={() => file_input_el?.click()}>choose a file</button>
			<span class="text_70">or drop one here</span>
			<span class="flex:1"></span>
			{#if decoded.error}
				<small class="negative_60">{decoded.error}</small>
			{:else if decoded.bytes}
				<small class="text_70">{format_bytes(decoded.bytes.length)}</small>
			{/if}
		</div>
	{/if}
	{#if file_error}
		<p class="negative_60 mt_sm">{file_error}</p>
	{/if}
	<input bind:this={file_input_el} type="file" onchange={onfilechange} hidden />

	{@render children?.()}
</div>

<style>
	.data-input {
		padding: var(--space_md);
		border: var(--border_width_2) dashed var(--border_color);
		border-radius: var(--border_radius_sm);
		transition: border-color 120ms;
	}
	.data-input.dragging {
		border-color: var(--palette_a_50);
	}
	fieldset {
		border: none;
		padding: 0;
		margin-inline: 0;
	}
</style>
