<script lang="ts">
    import { addItem, getItems, removeItem } from "$lib/remotes/todo.remote";

	let query = getItems();
	let input = $state('Example item');
</script>

<h1>Todo List</h1>
<div>
	{#if query.ready}
		{#if Object.keys(query.current).length > 0}
			{#each Object.entries(query.current) as [ key, value ] (key)}
				<div>
					<p>
						{value}
					</p>
					<button onclick={async () => await removeItem(key)}>
						Remove
					</button>
				</div>
			{/each}
		{:else}
			<p>
				You currently have no items in your to-do list.
			</p>
		{/if}

		<div>
			<input
				bind:value={input}
				placeholder="Enter item description"
			/>
			<button onclick={async () => await addItem(input)}>
				Add Item
			</button>
		</div>
	{:else if query.loading}
		Loading...
	{:else if query.error}
		Error: {query.error}
	{/if}
</div>
