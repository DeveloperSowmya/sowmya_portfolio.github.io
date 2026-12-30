import { error } from '@sveltejs/kit';
import { games, getGameBySlug, getAdjacentGames } from '$lib/data/games';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => {
	return games.map((g) => ({ slug: g.slug }));
};

export const load: PageLoad = ({ params }) => {
	const game = getGameBySlug(params.slug);
	if (!game) {
		throw error(404, 'Game not found');
	}
	const { prev, next } = getAdjacentGames(params.slug);
	return {
		game,
		prev,
		next
	};
};
