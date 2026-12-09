import { cn } from '@/lib/utils';
import { ClerkProvider } from '@clerk/nextjs';
import type { Metadata } from 'next';
import { Montserrat } from 'next/font/google';
import './globals.css';
const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
	title: 'next-supabase-fitness-app',
	description: 'A gym and fitness website',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
	return (
		<ClerkProvider afterSignOutUrl='/'>
			<html lang='en' className={cn('font-sans', montserrat.variable)}>
				<body>{children}</body>
			</html>
		</ClerkProvider>
	);
}
