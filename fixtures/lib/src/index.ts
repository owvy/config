export type Shape = { kind: 'circle'; radius: number } | { kind: 'square'; side: number };

export function area(shape: Shape): number {
	switch (shape.kind) {
		case 'circle':
			return Math.PI * shape.radius ** 2;
		case 'square':
			return shape.side ** 2;
	}
}

export async function loadAll(ids: readonly string[], load: (id: string) => Promise<number>): Promise<number[]> {
	return Promise.all(ids.map(async (id) => load(id)));
}

export function first<T>(items: readonly T[]): T | undefined {
	return items[0];
}
