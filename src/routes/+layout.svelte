<script lang="ts">
	import 'open-props/style';
	import 'open-props/normalize';
	import '#lib/theme.css';
	import { invalidateAll } from '$app/navigation';
	import { page } from '$app/state';
	import { onMount } from 'svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	// iOS often shows a page again without reloading it — a restored tab, the
	// back/forward cache, or a frozen home-screen web app resuming. Whatever
	// data the page had when it was last visible stays on screen, which can be
	// a whole month out of date. Rerun the loads every time the page is shown.
	onMount(() => {
		function onPageshow(event: PageTransitionEvent) {
			if (event.persisted) {
				invalidateAll();
			}
		}

		function onVisibilityChange() {
			if (document.visibilityState === 'visible') {
				invalidateAll();
			}
		}

		window.addEventListener('pageshow', onPageshow);
		document.addEventListener('visibilitychange', onVisibilityChange);

		return () => {
			window.removeEventListener('pageshow', onPageshow);
			document.removeEventListener('visibilitychange', onVisibilityChange);
		};
	});

	const links = [
		{ href: '/', label: 'Home' },
		{ href: '/history', label: 'History' },
		{ href: '/manage', label: 'Manage' },
	];
</script>

<header class="topbar">
	<div class="wrap">
		<a class="logo" href="/">
			<span class="dot"></span>
			Perfect Finances
		</a>

		<nav class="nav">
			{#each links as link}
				<a
					href={link.href}
					aria-current={page.url.pathname === link.href ? 'page' : undefined}
				>
					{link.label}
				</a>
			{/each}
		</nav>
	</div>
</header>

<main class="wrap">
	{@render children()}
</main>
