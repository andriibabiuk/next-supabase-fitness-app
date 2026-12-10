'use client';

import { UserButton } from '@clerk/nextjs';
import { useEffect, useState } from 'react';

// Renders Clerk's UserButton only after mount to avoid hydration mismatch
// when it is placed inside a streamed <Suspense> boundary.
export default function ClientUserButton() {
	const [mounted, setMounted] = useState(false);

	useEffect(() => {
		setMounted(true);
	}, []);

	if (!mounted) return null;
	return <UserButton />;
}
