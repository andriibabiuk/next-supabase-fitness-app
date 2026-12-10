function Spinner({ parentHeight }: { parentHeight: string }) {
	return (
		<div
			className='flex justify-center items-center'
			style={{ height: parentHeight }}
		>
			<div className='animate-spin rounded-full h-10 w-10 border-t-gray-200 border-8 border-primary'></div>
		</div>
	);
}

export default Spinner;
