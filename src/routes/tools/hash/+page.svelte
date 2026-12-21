<script lang="ts">
	import { onMount } from 'svelte';
	import { resolve } from '$app/paths';
	import CopyToClipboard from '@fuzdev/fuz_ui/CopyToClipboard.svelte';
	import { hash_sha1, hash_sha256, hash_sha384, hash_sha512 } from '@fuzdev/fuz_util/hash.ts';
	import { to_hex } from '@fuzdev/fuz_util/hex.ts';

	import DataInput from '#lib/DataInput.svelte';

	type Algorithm = 'BLAKE3' | 'SHA-1' | 'SHA-256' | 'SHA-384' | 'SHA-512';

	interface HashResult {
		hash: string;
		duration: number;
	}

	const algorithms: Array<Algorithm> = ['BLAKE3', 'SHA-256', 'SHA-384', 'SHA-512', 'SHA-1'];

	/** The bytes the raw view shows before cutting off, so a large file doesn't render megabytes of hex. */
	const RAW_PREVIEW_BYTES = 1024;

	let data: Uint8Array | null = $state.raw(null);
	let blake3_loaded = $state(false);
	let expected = $state('');

	let results: Partial<Record<Algorithm, HashResult>> = $state.raw({});
	/** The bytes `results` are the hashes of, once computed. */
	let hashed: Uint8Array | null = $state.raw(null);

	// dynamically imported to avoid SSR — blake3_wasm is a top-level import in hash_blake3.ts
	let blake3_mod: typeof import('@fuzdev/fuz_util/hash_blake3.ts') | null = null;

	onMount(async () => {
		blake3_mod = await import('@fuzdev/fuz_util/hash_blake3.ts');
		await blake3_mod.blake3_ready;
		blake3_loaded = true;
	});

	const compute_hash = async (bytes: Uint8Array, algo: Algorithm): Promise<string> => {
		// cast needed: `Uint8Array<ArrayBufferLike>` isn't a `BufferSource`, which wants an `ArrayBuffer`
		const buf = bytes as BufferSource;
		switch (algo) {
			case 'BLAKE3':
				return blake3_mod!.hash_blake3(buf);
			case 'SHA-1':
				return hash_sha1(buf);
			case 'SHA-256':
				return hash_sha256(buf);
			case 'SHA-384':
				return hash_sha384(buf);
			case 'SHA-512':
				return hash_sha512(buf);
		}
	};

	// hash empty input by default so the output is never blank
	const hash_data = $derived(data ?? new Uint8Array(0));
	// the page says so, once the hashes it shows are the empty input's
	const hashes_empty_input = $derived(!data && hashed === hash_data);

	$effect(() => {
		const current_data = hash_data;
		const ready = blake3_loaded;

		void Promise.all(
			algorithms.map(async (algo): Promise<[Algorithm, HashResult] | null> => {
				if (algo === 'BLAKE3' && !ready) return null;
				const start = performance.now();
				const hash = await compute_hash(current_data, algo);
				return [algo, { hash, duration: performance.now() - start }];
			})
		).then((entries) => {
			if (hash_data !== current_data) return; // stale
			results = Object.fromEntries(entries.filter((e) => e !== null));
			hashed = current_data;
		});
	});

	const paste_expected = async (): Promise<void> => {
		try {
			expected = await navigator.clipboard.readText();
		} catch {
			// the browser denied clipboard access, which leaves native paste
		}
	};

	const expected_normalized = $derived(expected.replace(/\s/g, '').toLowerCase());
	const matched = $derived(
		expected_normalized
			? algorithms.find((algo) => results[algo]?.hash === expected_normalized)
			: undefined
	);
</script>

<svelte:head>
	<title>hash - tools - docs.fuz.dev</title>
</svelte:head>

<h1>hash</h1>
<p>
	Hashes text, hex, base64, or a file with BLAKE3 and SHA. It runs in the browser; nothing is
	uploaded. What a matching hash shows, and what it leaves out, is under
	<a href="{resolve('/verify')}#addressing">content addressing</a> on the verify page.
</p>

<DataInput bind:value={data} class="mb_xl" />

<section>
	<h2>hashes</h2>
	<label class="mb_lg">
		<div class="title">compare with an expected hash</div>
		<div class="row gap_xs">
			<input
				type="text"
				bind:value={expected}
				placeholder="paste a hash to check it"
				spellcheck="false"
				class="font_family_mono flex:1 mb_0"
			/>
			<button type="button" onclick={paste_expected}>paste</button>
		</div>
	</label>
	{#if expected_normalized}
		<p class={matched ? 'positive_60' : 'negative_60'} role="status">
			{matched ? `matches ${matched}` : 'matches none of the hashes below'}
		</p>
	{/if}

	{#if hashes_empty_input}
		<p class="text_70">No bytes to hash, so these are the hashes of empty input.</p>
	{/if}
	<ul class="unstyled">
		{#each algorithms as algo (algo)}
			{@const result = results[algo]}
			<li class="hash-row">
				<div>
					<strong class={{ positive_60: matched === algo }}>{algo}</strong>
					<small class="display:block white-space:nowrap text_70">
						{#if result}
							{result.hash.length * 4}-bit ·
							{result.duration < 1 ? '<1' : result.duration.toFixed(1)}ms
						{:else}
							loading…
						{/if}
					</small>
				</div>
				{#if result}
					<CopyToClipboard text={result.hash} />
					<code class={['hash panel shadow_inset_xs p_sm', { matched: matched === algo }]}>
						{result.hash}
					</code>
				{/if}
			</li>
		{/each}
	</ul>
</section>

{#if data}
	<details>
		<summary>input bytes as hex ({data.length})</summary>
		<code class="hash panel shadow_inset_xs p_sm display:block">
			{to_hex(data.subarray(0, RAW_PREVIEW_BYTES))}{#if data.length > RAW_PREVIEW_BYTES}…{/if}
		</code>
		{#if data.length > RAW_PREVIEW_BYTES}
			<p class="text_70">showing the first {RAW_PREVIEW_BYTES} bytes</p>
		{/if}
	</details>
{/if}

<style>
	/* the name column is one fixed width, so every hash starts at the same place */
	.hash-row {
		display: grid;
		grid-template-columns: 8rem auto 1fr;
		align-items: center;
		gap: var(--space_sm);
		margin-bottom: var(--space_md);
	}
	.hash {
		word-break: break-all;
		font-size: var(--font_size_sm);
	}
	.hash.matched {
		outline: var(--border_width_2) solid var(--positive_50);
	}
</style>
