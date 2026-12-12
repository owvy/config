import { useCallback, useState, type ReactElement } from 'react';

export function Counter({ start = 0 }: { readonly start?: number }): ReactElement {
	const [count, setCount] = useState(start);
	const increment = useCallback(() => {
		setCount((c) => c + 1);
	}, []);
	return <button onClick={increment}>{count}</button>;
}
