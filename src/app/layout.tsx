import type { Metadata } from 'next';
import './globals.css';
import { Geist, Inter } from "next/font/google";
import { cn } from "@/lib/utils";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
	title: 'next-supabase-fitness-app',
	description: 'A gym and fitness website',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
	return (
		<html lang='en' className={cn("font-sans", inter.variable)}>
			<body>{children}</body>
		</html>
	);
}
