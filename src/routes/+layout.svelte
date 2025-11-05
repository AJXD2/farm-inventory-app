<script lang="ts">
	import type { LayoutProps } from './$types';
	import '../app.css';
	import { ModeWatcher, theme } from 'mode-watcher';
	import { Toaster } from 'svelte-sonner';
	import { deepMerge, MetaTags } from 'svelte-meta-tags';
	import { page } from '$app/state';

	let { data, children }: LayoutProps = $props();
	let metaTags = $derived(deepMerge(data.baseMetaTags, page.data.pageMetaTags));
</script>

<MetaTags {...metaTags} />

{@render children()}
<ModeWatcher />
<Toaster theme={theme.current as 'light' | 'dark' | 'system'} />
