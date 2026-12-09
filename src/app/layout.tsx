import { cn } from '@/lib/utils';
import { ClerkProvider } from '@clerk/nextjs';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
	title: 'next-supabase-fitness-app',
	description: 'A gym and fitness website',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
	return (
		<ClerkProvider>
			<html lang='en' className={cn('font-sans', inter.variable)}>
				<body>{children}</body>
			</html>
		</ClerkProvider>
	);
}
