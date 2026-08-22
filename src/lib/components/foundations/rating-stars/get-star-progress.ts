export const getStarProgress = (starPosition: number, rating: number, maxRating: number = 5) => {
	const clampedRating = Math.min(Math.max(rating, 0), maxRating);

	const diff = clampedRating - starPosition;

	if (diff >= 1) return 100;
	if (diff <= 0) return 0;

	return Math.round(diff * 100);
};
