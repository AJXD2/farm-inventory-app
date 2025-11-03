<script lang="ts">
	import { authClient } from '$lib/auth-client';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const sessionData = authClient.useSession();
	const session = $derived($sessionData.data?.session);
	const user = $derived($sessionData.data?.user);

	let email = $state('');
	let password = $state('');
	let name = $state('');
	let error = $state('');
	let isLoading = $state(false);
</script>

<div class="container mx-auto max-w-4xl px-4 py-8">
	<h1 class="mb-8 text-4xl font-bold">Authentication Test</h1>

	{#if session && user}
		<div class="card bg-base-200 shadow-xl">
			<div class="card-body">
				<div class="mb-4 flex items-start justify-between">
					<h2 class="card-title text-2xl">Authenticated</h2>
					<button class="btn btn-error" onclick={() => authClient.signOut()}> Sign Out </button>
				</div>

				<div class="mt-4 grid gap-4 md:grid-cols-2">
					<div class="card bg-base-100">
						<div class="card-body">
							<h3 class="mb-2 card-title text-sm text-base-content/70">Session Data</h3>
							<div class="mockup-code max-h-64 overflow-auto">
								<pre data-prefix="session:" class="text-xs"><code
										>{JSON.stringify(session, null, 2)}</code
									></pre>
							</div>
						</div>
					</div>

					<div class="card bg-base-100">
						<div class="card-body">
							<h3 class="mb-2 card-title text-sm text-base-content/70">User Data</h3>
							<div class="mockup-code max-h-64 overflow-auto">
								<pre data-prefix="user:" class="text-xs"><code>{JSON.stringify(user, null, 2)}</code
									></pre>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	{:else}
		<div class="card bg-base-200 shadow-xl">
			<div class="card-body">
				<h2 class="mb-4 card-title text-2xl">Sign In or Sign Up</h2>

				{#if error}
					<div class="mb-4 alert alert-error">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							class="h-6 w-6 shrink-0 stroke-current"
							fill="none"
							viewBox="0 0 24 24"
						>
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
							/>
						</svg>
						<span>{error}</span>
					</div>
				{/if}

				<div class="form-control mb-4 w-full max-w-md">
					<label for="email-input" class="label">
						<span class="label-text">Email</span>
					</label>
					<input
						id="email-input"
						type="email"
						bind:value={email}
						placeholder="your@email.com"
						class="input-bordered input w-full"
					/>
				</div>

				<div class="form-control mb-4 w-full max-w-md">
					<label for="password-input" class="label">
						<span class="label-text">Password</span>
					</label>
					<input
						id="password-input"
						type="password"
						bind:value={password}
						placeholder="Enter your password"
						class="input-bordered input w-full"
					/>
				</div>

				<div class="form-control mb-6 w-full max-w-md">
					<label for="name-input" class="label">
						<span class="label-text">Name (for sign up)</span>
					</label>
					<input
						id="name-input"
						type="text"
						bind:value={name}
						placeholder="Your name"
						class="input-bordered input w-full"
					/>
				</div>

				<div class="flex flex-col gap-4 sm:flex-row">
					<button
						class="btn flex-1 btn-primary"
						onclick={() => {
							isLoading = true;
							error = '';
							authClient.signIn
								.email({ email: email, password: password })
								.then((data) => {
									if (data.error) {
										error = data.error.message ?? 'An unknown error occurred';
									}
								})
								.finally(() => {
									isLoading = false;
								});
						}}
						disabled={!email || !password || isLoading}
					>
						{#if isLoading}
							<span class="loading loading-sm loading-spinner"></span>
						{:else}
							Sign In
						{/if}
					</button>

					<button
						class="btn flex-1 btn-secondary"
						onclick={() => {
							isLoading = true;
							error = '';
							authClient.signUp
								.email({ email: email, password: password, name: name })
								.catch((e) => {
									error = e.message ?? 'An unknown error occurred';
								})
								.finally(() => {
									isLoading = false;
								});
						}}
						disabled={!email || !password || !name || isLoading}
					>
						{#if isLoading}
							<span class="loading loading-sm loading-spinner"></span>
						{:else}
							Sign Up
						{/if}
					</button>
				</div>
			</div>
		</div>
	{/if}
</div>
