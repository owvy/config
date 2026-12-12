import { type ReactElement, useCallback, useState } from 'react';

/** A button that counts its clicks. */
export function Counter({ start = 0 }: { readonly start?: number }): ReactElement {
	const [count, setCount] = useState(start);
	const increment = useCallback(() => {
		setCount((c) => c + 1);
	}, []);
	return (
		<button onClick={increment} type="button">
			{count}
		</button>
	);
}
