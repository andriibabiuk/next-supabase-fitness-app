'use server';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export const getStripePaymentIntent = async (amount: number) => {
	try {
		const paymentIntent = await stripe.paymentIntents.create({
			amount: Math.round(amount * 100),
			currency: 'usd',
			description: 'Fit App Payment',
		});

		return {
			success: true,
			data: paymentIntent.client_secret,
		};
	} catch (error: any) {
		return {
			success: false,
			message: error.message,
		};
	}
};
