import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
	title: 'next-supabase-fitness-app',
	description: 'A gym and fitness website',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
	return (
		<html lang='en'>
			<body>{children}</body>
		</html>
	);
}
