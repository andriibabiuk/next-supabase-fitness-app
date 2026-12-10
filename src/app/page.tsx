'use client';
import { Button } from '@/components/ui/button';
import {
	Sheet,
	SheetContent,
	SheetHeader,
	SheetTitle,
} from '@/components/ui/sheet';
import { SignIn, SignUp } from '@clerk/nextjs';
import { ArrowDownToLine } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { Suspense, useState } from 'react';
import PlansList from './_components/plans-list';

function AuthForm() {
	const form = useSearchParams().get('form');
	return form === 'sign-up' ? (
		<SignUp
			routing='hash'
			signInUrl='/?form=sign-in'
			fallbackRedirectUrl={'/account'}
		/>
	) : (
		<SignIn
			routing='hash'
			signUpUrl='/?form=sign-up'
			fallbackRedirectUrl={'/account'}
		/>
	);
}

function Homepage() {
	const [openSheet, setOpenSheet] = useState(false);
	return (
		<div className='home-parent px-6 py-8 md:px-20'>
			<header className='flex items-center justify-between'>
				<h1 className='text-xl font-bold tracking-tight'>
					<span className='text-white'>Fit</span>
					<span className='text-emerald-400'>App</span>
				</h1>

				<Button
					onClick={() => setOpenSheet(true)}
					variant={'outline'}
					className='border-white/15 bg-white/5 text-white hover:bg-white/10 hover:text-white'
				>
					Sign in
				</Button>
			</header>

			<section className='flex h-[85vh] flex-col items-center justify-center gap-6 text-center'>
				<span className='rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1 text-xs font-medium text-emerald-300'>
					Train smarter. Live stronger.
				</span>

				<h1 className='text-6xl font-extrabold tracking-tight md:text-8xl'>
					<span className='text-white'>Fit</span>
					<span className='bg-linear-to-r from-emerald-300 to-emerald-500 bg-clip-text text-transparent'>
						App
					</span>
				</h1>

				<p className='max-w-xl text-base leading-relaxed text-gray-400'>
					A perfect gym for you to get fit and healthy with the best trainers
					and equipment.
				</p>

				<Button
					size='lg'
					className='mt-2 h-11 bg-emerald-500 px-7 font-semibold text-black hover:bg-emerald-400'
					onClick={() => {
						const plansDiv = document.getElementById('plans');
						plansDiv?.scrollIntoView({ behavior: 'smooth' });
					}}
				>
					Explore Plans
				</Button>

				<ArrowDownToLine
					size={20}
					className='mt-16 animate-bounce cursor-pointer text-gray-500'
					onClick={() =>
						document
							.getElementById('plans')
							?.scrollIntoView({ behavior: 'smooth' })
					}
				/>
			</section>

			<section id='plans' className='scroll-mt-10 pb-20'>
				<div className='text-center'>
					<h2 className='text-3xl font-bold tracking-tight text-white md:text-4xl'>
						Our Plans
					</h2>
					<p className='mt-3 text-sm text-gray-400'>
						Choose the membership that fits your goals
					</p>
				</div>
				<PlansList />
			</section>

			<Sheet open={openSheet} onOpenChange={setOpenSheet}>
				<SheetContent className='lg:min-w-125 flex items-center justify-center min-h-screen auth-parent'>
					<SheetHeader>
						<SheetTitle></SheetTitle>
					</SheetHeader>
					<Suspense>
						<AuthForm />
					</Suspense>
				</SheetContent>
			</Sheet>
		</div>
	);
}

export default Homepage;
