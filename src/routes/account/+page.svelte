<script lang="ts">
	import { enhance } from '$app/forms';
	import type { SubmitFunction } from '@sveltejs/kit';


	let { data, form } = $props()
	let { session, supabase, profile } = $derived(data)
	let profileForm: HTMLFormElement
	let loading = $state(false)
	let first_name = $derived(profile?.first_name ?? '')
	let last_name = $derived(profile?.last_name ?? '')

	const handleSubmit: SubmitFunction = () => {
		loading = true
		return async () => {
			loading = false
		}
	}

	const handleSignOut: SubmitFunction = () => {
		loading = true
		return async ({ update }) => {
			loading = false
			update()
		}
	}
</script>

<div class="form-widget">
	<form
		class="form-widget"
		method="post"
		action="?/update"
		use:enhance={handleSubmit}
		bind:this={profileForm}
	>

		<div>
			<label for="email">Email</label>
			<input id="email" type="text" value={session?.user?.email || ''} disabled />
		</div>

		<div>
			<label for="first_name">First Name</label>
			<input id="first_name" name="first_name" type="text" value={form?.first_name ?? first_name} />
		</div>

		<div>
			<label for="last_name">Last Name</label>
			<input id="last_name" name="last_name" type="text" value={form?.last_name ?? last_name} />
		</div>

		<div>
			<input
				type="submit"
				class="button block primary"
				value={loading ? 'Loading...' : 'Update'}
				disabled={loading}
			/>
		</div>
	</form>

	<form method="post" action="?/signout" use:enhance={handleSignOut}>
		<div>
			<button class="button block" disabled={loading}>Sign Out</button>
		</div>
	</form>
</div>