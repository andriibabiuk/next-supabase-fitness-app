import React from 'react';
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from '@/components/ui/dialog';
import { PaymentElement, AddressElement } from '@stripe/react-stripe-js';
import { useStripe, useElements } from '@stripe/react-stripe-js';
import { Button } from '@/components/ui/button';
import { Lock } from 'lucide-react';
import toast from 'react-hot-toast';

interface ICheckoutFormProps {
	showCheckoutForm: boolean;
	setShowCheckoutForm: (showCheckoutForm: boolean) => void;
	onPaymentSuccess: (paymentId: string) => void;
}

function CheckoutForm({
	showCheckoutForm,
	setShowCheckoutForm,
	onPaymentSuccess,
}: ICheckoutFormProps) {
	const [loading, setLoading] = React.useState(false);
	const stripe = useStripe();
	const elements = useElements();

	const handleSubmit = async (event: any) => {
		try {
			setLoading(true);
			event.preventDefault();

			if (!stripe || !elements) {
				return;
			}

			const result = await stripe.confirmPayment({
				elements,
				confirmParams: {
					return_url: window.location.href,
				},
				redirect: 'if_required',
			});

			if (result.error) {
				toast.error(
					result.error.message ||
						'An error occurred while processing your payment',
				);
			} else {
				toast.success('Payment successful');
				onPaymentSuccess(result.paymentIntent.id);
				setShowCheckoutForm(false);
			}
		} catch (error) {
			toast.error('An error occurred while processing your payment');
		} finally {
			setLoading(false);
		}
	};

	return (
		<Dialog open={showCheckoutForm} onOpenChange={setShowCheckoutForm}>
			<DialogContent className='max-h-[85vh] overflow-x-hidden overflow-y-auto sm:max-w-[525px]'>
				<DialogHeader>
					<DialogTitle>Complete Payment</DialogTitle>
					<DialogDescription>
						Complete your payment to start your plan
					</DialogDescription>
				</DialogHeader>

				<form onSubmit={handleSubmit} className='flex flex-col gap-4'>
					<PaymentElement />
					<AddressElement
						options={{
							allowedCountries: ['US'],
							mode: 'billing',
						}}
					/>

					<p className='flex items-center gap-1.5 text-xs text-gray-400'>
						<Lock size={12} /> Payments are securely processed by Stripe
					</p>

					<div className='mt-3 flex justify-end gap-3'>
						<Button
							type='button'
							variant='outline'
							disabled={loading}
							onClick={() => setShowCheckoutForm(false)}
						>
							Cancel
						</Button>
						<Button
							type='submit'
							disabled={loading || !stripe}
							className='bg-emerald-600 text-white hover:bg-emerald-500'
						>
							{loading ? 'Processing...' : 'Pay Now'}
						</Button>
					</div>
				</form>
			</DialogContent>
		</Dialog>
	);
}

export default CheckoutForm;
