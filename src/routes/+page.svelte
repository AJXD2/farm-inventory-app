<script lang="ts">
	import { toast } from 'svelte-sonner';
	import type { PageProps } from './$types';
	import { setTheme, theme } from 'mode-watcher';

	let { data }: PageProps = $props();
	function toasting() {
		toast.success('Hello, world!');
		toast.error('Hello, world!');
		toast.warning('Hello, world!');
		toast.info('Hello, world!');
		toast.success('Hello, world!');
		toast.error('Hello, world!');
		toast.warning('Hello, world!');
		toast.info('Hello, world!');
	}
	function toggleTheme() {
		setTheme(theme.current === 'light' ? 'dark' : 'light');
	}
</script>

<button onclick={toggleTheme}>toggle Theme</button>
<button onclick={toasting}>toasting</button>
