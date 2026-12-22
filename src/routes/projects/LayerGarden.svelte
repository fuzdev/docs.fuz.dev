<script lang="ts">
	/**
	 * The stack page's layers as a garden cut through the ground: the layers
	 * above the surface on threads in the air, the surface layer on the moss,
	 * the layers under it in the soil, and the foundations as the rock beneath.
	 * Each project is its logo, and leads to its page. The sky follows the
	 * color scheme, day in light and night in dark. The list under the drawing
	 * on the layers page holds the same as text.
	 *
	 * Drawn `compact` it is a small picture with no words and no links, for a
	 * page to show where its `active` project sits.
	 *
	 * @module
	 */

	import { resolve } from '$app/paths';
	import { stack_icons } from '@fuzdev/fuz_ui/stack_logos.ts';

	import {
		LAYER_GARDEN_MARK_SIZE,
		type LayerGarden,
		type LayerGardenNode
	} from './layer_garden.ts';

	const {
		garden,
		active = null,
		compact = false
	}: {
		garden: LayerGarden;
		/** The project to pick out: its mark is drawn larger and ringed, and the others fade. */
		active?: string | null;
		/** Whether to draw no names, no links and no motion, for a drawing too small to read. */
		compact?: boolean;
	} = $props();

	const active_node = $derived(garden.nodes.find((node) => node.name === active));

	const LABEL_DROP = LAYER_GARDEN_MARK_SIZE / 2 + 17;

	// a line across the drawing at `y` that rises and falls by `amp`, each `length` along
	const wave = (y: number, amp: number, length: number, phase = 0): string => {
		let d = `M 0 ${y}`;
		for (let x = 0, i = phase; x < garden.width; x += length, i++) {
			d += ` Q ${x + length / 2} ${y + (i % 2 === 0 ? -amp : amp)}, ${x + length} ${y}`;
		}
		return d;
	};
	// what lies under such a line, down to `bottom`
	const band = (top: number, bottom: number, amp: number, length: number, phase = 0): string =>
		`${wave(top, amp, length, phase)} L ${garden.width} ${bottom} L 0 ${bottom} Z`;

	const soil_rows = $derived(garden.rows.filter((row) => row.place === 'soil'));

	// a thread from stem to stem, lowest in the middle
	const thread_path = (thread: LayerGarden['threads'][number]): string =>
		`M ${thread.x1} ${thread.y} Q ${(thread.x1 + thread.x2) / 2} ${thread.y + 2 * thread.sag}, ` +
		`${thread.x2} ${thread.y}`;

	// a stem rises straight past the highest thread, and its tip leans away from the drawing
	const stem_path = (stem: LayerGarden['stems'][number], lean: number): string =>
		`M ${stem.x} ${garden.ground} L ${stem.x} ${stem.top + 26} ` +
		`Q ${stem.x} ${stem.top + 4}, ${stem.x + lean} ${stem.top}`;

	const tuft_path = (x: number, height: number): string =>
		`M ${x} ${garden.ground} q -2 ${-height * 0.6} -5 ${-height} ` +
		`M ${x} ${garden.ground} q 0 ${-height * 0.7} 1 ${-height * 1.15} ` +
		`M ${x} ${garden.ground} q 2 ${-height * 0.6} 6 ${-height * 0.85}`;

	// a block of the rock, its corners cut unevenly
	const rock_path = (rock: LayerGarden['rocks'][number]): string => {
		const { x, y, width: w, height: h } = rock;
		return (
			`M ${x + 7} ${y} L ${x + w - 9} ${y + 2} L ${x + w} ${y + 10} L ${x + w - 2} ${y + h} ` +
			`L ${x + 4} ${y + h} L ${x} ${y + 8} Z`
		);
	};

	const label_y = (node: LayerGardenNode): number => node.y + LABEL_DROP;
</script>

{#snippet mark(node: LayerGardenNode, size: number)}
	{@const icon = stack_icons[node.name]}
	{#if node.name === active}
		<circle class="halo" cx={node.x} cy={node.y} r={size * 0.72} />
	{:else if node.place === 'soil'}
		<ellipse class="burrow" cx={node.x} cy={node.y} rx="34" ry="30" />
	{/if}
	{#if icon === undefined || typeof icon === 'string'}
		<text
			class="glyph"
			style:font-size="{(size * 2) / 3}px"
			x={node.x}
			y={node.y}
			text-anchor="middle"
			dominant-baseline="central"
			aria-hidden="true"
		>
			{icon ?? '•'}
		</text>
	{:else}
		<svg
			class="mark"
			x={node.x - size / 2}
			y={node.y - size / 2}
			width={size}
			height={size}
			viewBox={icon.viewBox ?? '0 0 100 100'}
			aria-hidden="true"
		>
			{#if icon.gradients}
				<defs>
					{#each icon.gradients as gradient (gradient.id)}
						{#if gradient.type === 'radial'}
							<radialGradient id={gradient.id} {...gradient.attrs}>
								{#each gradient.stops as stop (stop)}
									<stop offset={stop.offset} stop-color={stop.color} stop-opacity={stop.opacity} />
								{/each}
							</radialGradient>
						{:else}
							<linearGradient id={gradient.id} {...gradient.attrs}>
								{#each gradient.stops as stop (stop)}
									<stop offset={stop.offset} stop-color={stop.color} stop-opacity={stop.opacity} />
								{/each}
							</linearGradient>
						{/if}
					{/each}
				</defs>
			{/if}
			<!-- a logo's own style turns it about the middle of its view box -->
			<g class="mark-paths" style={icon.style}>
				{#each icon.paths ?? [] as path (path)}
					<path fill={icon.fill ?? 'currentColor'} {...path} />
				{/each}
			</g>
		</svg>
	{/if}
{/snippet}

{#snippet drawing()}
	<svg viewBox="0 0 {garden.width} {garden.height}">
		<title>
			{active_node
				? `${active_node.name} in the ${active_node.layer} layer of the stack`
				: 'The layers of the stack, drawn as a garden cut through the ground'}
		</title>
		<defs>
			<linearGradient id="layer-garden-sky" x1="0" y1="0" x2="0" y2="1">
				<stop class="sky-high" offset="0" />
				<stop class="sky-low" offset="1" />
			</linearGradient>
		</defs>

		<rect class="sky" x="0" y="0" width={garden.width} height={garden.ground} />
		{#each garden.stars as star (`${star.x}|${star.y}`)}
			<circle
				class="star"
				cx={star.x}
				cy={star.y}
				r={star.r}
				style:--star_delay="{-star.delay * 6}s"
			/>
		{/each}
		<circle class="sun" cx={garden.width - 64} cy="46" r="19" />

		<path class="soil topsoil" d={band(garden.ground, garden.soil_top + 8, 0, garden.width)} />
		{#each soil_rows as row (row.layer)}
			<path
				class={['soil', `soil-${Math.min(row.depth, 3)}`]}
				d={band(row.top, row.bottom + 8, 4, 120, row.depth)}
			/>
		{/each}
		<rect
			class="rock-bed"
			x="0"
			y={garden.rock_top}
			width={garden.width}
			height={garden.height - garden.rock_top}
		/>
		{#each garden.rocks as rock (rock.name)}
			<path class="rock" d={rock_path(rock)} />
			{#if !compact}
				<text class="rock-name" x={rock.x + 14} y={rock.y + 22}>{rock.name}</text>
				{#each rock.lines as line, index (line)}
					<text class="rock-line" x={rock.x + 14} y={rock.y + 44 + index * 18}>{line}</text>
				{/each}
			{/if}
		{/each}

		{#each garden.stems as stem, index (stem.x)}
			<path class="stem" d={stem_path(stem, index === 0 ? -9 : 9)} />
		{/each}
		{#each garden.threads as thread (thread.layer)}
			<path class="thread" d={thread_path(thread)} />
		{/each}

		<path class="moss" d={band(garden.ground - 3, garden.ground + 7, 3, 17)} />
		{#each garden.tufts as tuft (tuft.x)}
			<path class="tuft" d={tuft_path(tuft.x, tuft.height)} style:--tuft_delay="{-(tuft.x % 5)}s" />
		{/each}

		{#if !compact}
			{#each garden.rows as row (row.layer)}
				<text class="layer" x="14" y={row.y} dominant-baseline="central">{row.layer}</text>
			{/each}
		{/if}

		{#each garden.nodes as node (node.name)}
			{@const picked = node.name === active}
			{#if compact}
				<g class={['node', { faded: active !== null && !picked }]}>
					{@render mark(node, picked ? LAYER_GARDEN_MARK_SIZE * 2 : LAYER_GARDEN_MARK_SIZE)}
				</g>
			{:else}
				<a
					class={['node', { faded: active !== null && !picked }]}
					href={resolve('/projects/[name]', { name: node.name })}
				>
					<title>{node.name}, in the {node.layer} layer</title>
					{@render mark(node, LAYER_GARDEN_MARK_SIZE)}
					<text class="label" x={node.x} y={label_y(node)} text-anchor="middle">{node.name}</text>
				</a>
			{/if}
		{/each}
	</svg>
{/snippet}

{#if compact}
	<figure class="garden compact">{@render drawing()}</figure>
{:else}
	<div class="overflow-x:auto">
		<figure class="garden full">{@render drawing()}</figure>
	</div>
{/if}

<style>
	.garden {
		margin: 0;
	}
	.garden.full {
		margin-bottom: var(--space_lg);
		max-width: 960px;
		/* narrower than this the names are too small to read, so the drawing scrolls in its box */
		min-width: 640px;
	}
	.garden > svg {
		display: block;
		width: 100%;
		height: auto;
		border-radius: var(--border_radius_sm);
	}

	.sky {
		fill: url('#layer-garden-sky');
	}
	.sky-high {
		stop-color: light-dark(var(--palette_a_20), var(--palette_a_05));
	}
	.sky-low {
		stop-color: light-dark(var(--palette_a_05), var(--palette_a_20));
	}
	.star {
		fill: light-dark(transparent, var(--shade_100));
	}
	.sun {
		fill: light-dark(var(--palette_e_30), var(--shade_90));
	}

	.topsoil {
		fill: light-dark(var(--palette_f_10), var(--palette_f_30));
	}
	.soil-0 {
		fill: light-dark(var(--palette_f_20), var(--palette_f_20));
	}
	.soil-1 {
		fill: light-dark(var(--palette_f_30), var(--palette_f_10));
	}
	.soil-2,
	.soil-3 {
		fill: light-dark(var(--palette_f_40), var(--palette_f_05));
	}
	.rock-bed {
		fill: var(--shade_50);
	}
	.rock {
		fill: var(--shade_20);
	}
	.rock-name {
		fill: var(--text_70);
		font-size: 13px;
	}
	.rock-line {
		fill: var(--text_color);
		font-size: 14px;
	}

	.stem,
	.tuft {
		fill: none;
		stroke: var(--palette_b_50);
		stroke-linecap: round;
	}
	.stem {
		stroke-width: 4;
	}
	.tuft {
		stroke-width: 1.5;
		transform-box: fill-box;
		transform-origin: bottom center;
	}
	.thread {
		fill: none;
		stroke: var(--text_70);
		stroke-width: 1;
	}
	.moss {
		fill: var(--palette_b_50);
	}

	.layer {
		fill: var(--text_70);
		font-size: 14px;
	}
	.burrow {
		fill: var(--shade_00);
		opacity: 0.55;
	}
	.halo {
		fill: var(--shade_00);
		stroke: var(--link_color);
		stroke-width: 5;
	}
	.faded {
		opacity: 0.4;
	}
	.mark {
		color: var(--text_color);
		overflow: visible;
	}
	.mark-paths {
		transform-origin: 50% 50%;
	}
	.glyph {
		fill: var(--text_color);
	}
	.label {
		fill: var(--link_color);
		font-size: 15px;
	}
	.node:hover .label,
	.node:focus-visible .label {
		text-decoration: underline;
	}

	@media (prefers-reduced-motion: no-preference) {
		.full .star {
			animation: twinkle 6s ease-in-out infinite;
			animation-delay: var(--star_delay);
		}
		.full .tuft {
			animation: sway 5s ease-in-out infinite alternate;
			animation-delay: var(--tuft_delay);
		}
	}
	@keyframes twinkle {
		0%,
		100% {
			opacity: 1;
		}
		50% {
			opacity: 0.35;
		}
	}
	@keyframes sway {
		from {
			transform: rotate(-4deg);
		}
		to {
			transform: rotate(4deg);
		}
	}
</style>
