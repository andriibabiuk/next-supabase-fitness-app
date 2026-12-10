'use client';
import { usePathname } from 'next/navigation';
import React from 'react';
import PrivateLayout from './private-layout';
import PublicLayout from './public-layout'

function CustomLayout({ children }: { children: React.ReactNode }) {
	const pathName = usePathname();
	if (pathName.includes('/account')) {
		return <PrivateLayout>{children}</PrivateLayout>;
	}
	return <PublicLayout>{children}</PublicLayout>;
}

export default CustomLayout;
