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
		<div className='home-parent py-10 px-20'>
			<div className='flex justify-between items-center'>
				<h1 className='text-2xl font-bold text-white uppercase'>
					<b>Fit App</b>
				</h1>

				<Button onClick={() => setOpenSheet(true)} variant={'outline'}>
					Sign-in
				</Button>
			</div>
			<div className='flex flex-col justify-center items-center h-[80vh] gap-7 mt-20'>
				<h1 className='text-6xl font-bold text-center'>
					<b className='text-white'>Fit</b>
					<b className='text-green-600'> App</b>
				</h1>
				<p className='text-sm font-semibold '>
					A perfect gym for you to get fit and healthy with the best trainers
					and equipment.
				</p>
				<Button variant={'outline'}>Explore Plans</Button>
				<ArrowDownToLine
					size={20}
					color='gray'
					className='animate-bounce cursor-pointer mt-20'
				/>
			</div>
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
