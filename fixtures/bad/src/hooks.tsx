// expect-eslint: react-hooks/rules-of-hooks
import { useState, type ReactElement } from 'react';
export function Bad({ show }: { readonly show: boolean }): ReactElement | null {
	if (show) {
		const [value] = useState(0);
		return <span>{value}</span>;
	}
	return null;
}
