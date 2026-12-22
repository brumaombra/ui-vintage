import { onMounted, type Ref } from 'vue';

// Keep a value of the page in its history entry, so a reader who comes back from a link finds the page as they left it (the address stays the same)
// It restores the value when the page mounts, and returns the function that saves it, to call when the reader follows a link
export const useHistoryEntryValue = <Value>({ key, value }: { key: string; value: Ref<Value> }) => {
	// Restore the value the reader left
	onMounted(() => {
		const savedValue = window.history.state?.[key];
		if (savedValue !== undefined) value.value = savedValue;
	});

	// Save the value (the router keeps it when it moves to the next page)
	return () => window.history.replaceState({ ...window.history.state, [key]: value.value }, '');
};