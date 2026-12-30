import { writable } from 'svelte/store';

export interface ToastMessage {
	id: number;
	text: string;
}

const { subscribe, update } = writable<ToastMessage[]>([]);
let nextId = 1;

export function showToast(text: string, duration = 2600) {
	const id = nextId++;
	update((items) => [...items, { id, text }]);
	setTimeout(() => {
		update((items) => items.filter((item) => item.id !== id));
	}, duration);
}

export const toasts = { subscribe };
