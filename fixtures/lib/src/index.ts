/** A shape we can compute the area of. */
export type Shape = { kind: 'circle'; radius: number } | { kind: 'square'; side: number };

/** Area of a shape. */
export function area(shape: Shape): number {
	switch (shape.kind) {
		case 'circle': {
			return Math.PI * shape.radius ** 2;
		}
		case 'square': {
			return shape.side ** 2;
		}
	}
}

/** Load every id with `load`, in parallel. */
export async function loadAll(ids: readonly string[], load: (id: string) => Promise<number>): Promise<number[]> {
	return Promise.all(ids.map(async (id) => load(id)));
}

/** First item, or undefined for an empty list. */
export function first<T>(items: readonly T[]): T | undefined {
	return items.at(0);
}
