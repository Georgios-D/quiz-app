export const shuffle = (items: string[]) => {
	return [...items].sort(() => Math.random() - 0.5);
};