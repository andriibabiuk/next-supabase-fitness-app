import CustomLayout from '@/custom layout';
import { cn } from '@/lib/utils';
import { ClerkProvider } from '@clerk/nextjs';
import type { Metadata } from 'next';
import { Montserrat } from 'next/font/google';
import './globals.css';
import { Toaster } from 'react-hot-toast';
const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
	title: 'next-supabase-fitness-app',
	description: 'A gym and fitness website',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
	return (
		<ClerkProvider afterSignOutUrl='/'>
			<html lang='en' className={cn('font-sans', montserrat.variable)}>
				<body>
					<CustomLayout>{children}</CustomLayout>
					<Toaster position='top-center' reverseOrder={false} />
				</body>
			</html>
		</ClerkProvider>
	);
}
