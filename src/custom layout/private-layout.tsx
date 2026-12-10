import { getCurrentUserFromSupabase } from '@/actions/users';
import Spinner from '@/components/ui/spinner';
import usersGlobalStore, {
	IUsersGlobalStore,
} from '@/global-store/users-store';
import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import Header from './header';

function PrivateLayout({ children }: { children: React.ReactNode }) {
	const { user, setUser } = usersGlobalStore() as IUsersGlobalStore;

	const [loading, setLoading] = useState<boolean>(false);
	const [error, setError] = useState<string | null>(null);
	const fetchUser = async () => {
		setLoading(true);
		try {
			const response: any = await getCurrentUserFromSupabase();
			if (!response.success) {
				throw new Error(response.message);
			} else {
				setUser(response.data);
			}
		} catch (error: any) {
			setError(error.message || 'An error occurred while fetching user data');
			toast.error(
				error.message || 'An error occurred while fetching user data',
			);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		fetchUser();
	}, []);
	if (loading) {
		return <Spinner parentHeight={'100vh'} />;
	}
	if (error) {
		return <div className='p-5'>Error: {error}</div>;
	}
	return (
		<div>
			<Header user={user} />
			<div className='p-5'>{children}</div>
		</div>
	);
}

export default PrivateLayout;
