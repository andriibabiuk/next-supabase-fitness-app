'use client';
import React, { useState } from 'react';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useFieldArray, useForm } from 'react-hook-form';
import {
	Field,
	FieldError,
	FieldLabel,
	FieldLegend,
	FieldSet,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { uploadFileAndGetUrl } from '@/utils';
import { addNewPlan, editPlanById } from '@/actions/plans';
import { useRouter } from 'next/navigation';

interface PlanFormProps {
	formType?: 'add' | 'edit';
	initialValues?: any;
}

function PlanForm({ formType, initialValues }: PlanFormProps) {
	const [loading = false, setLoading] = useState<boolean>();
	const router = useRouter();
	const [selectedMediaFiles = [], setSelectedMediaFiles] = useState<any[]>([]);
	const [existingMediaUrls, setExistingMediaUrls] = useState<string[]>(
		initialValues?.images || [],
	);
	const formSchema = z.object({
		name: z.string().min(1, 'Name is required'),
		description: z.string().min(1, 'Description is required'),
		features: z
			.array(z.object({ value: z.string() }))
			.min(1, 'Features is required'),
		monthly_price: z.number(),
		quarterly_price: z.number(),
		half_yearly_price: z.number(),
		yearly_price: z.number(),
	});

	const form: any = useForm<z.infer<typeof formSchema>>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			name: initialValues?.name || '',
			description: initialValues?.description || '',
			features: (initialValues?.features || []).map((value: string) => ({
				value,
			})),
			monthly_price: initialValues?.monthly_price || 0,
			quarterly_price: initialValues?.quarterly_price || 0,
			half_yearly_price: initialValues?.half_yearly_price || 0,
			yearly_price: initialValues?.yearly_price || 0,
		},
	});

	async function onSubmit(values: any) {
		try {
			setLoading(true);

			let newMediaUrls = [];
			for (let file of selectedMediaFiles) {
				const response = await uploadFileAndGetUrl(file);
				if (!response.success) {
					throw new Error(response.message);
				}
				newMediaUrls.push(response.data);
			}

			values.features = values.features.map((feature: any) => feature.value);
			values.images = newMediaUrls;

			let response = null;
			if (formType === 'add') {
				response = await addNewPlan(values);
			} else {
				values.images = [...values.images, ...existingMediaUrls];
				response = await editPlanById(initialValues.id, values);
			}

			if (response.success) {
				toast.success(response.message);
				router.push('/account/admin/plans');
			} else {
				toast.error(response.message);
			}
		} catch (error) {
			toast.error('Something went wrong');
		} finally {
			setLoading(false);
		}
	}

	const { fields, remove, append } = useFieldArray({
		control: form.control,
		name: 'features',
	});

	const pricingFields = [
		'monthly_price',
		'quarterly_price',
		'half_yearly_price',
		'yearly_price',
	];

	const onSelectedMediaFilesRemove = (index: number) => {
		const temp = [...selectedMediaFiles];
		temp.splice(index, 1);
		setSelectedMediaFiles(temp);
	};

	const onExistingMediaUrlsRemove = (index: number) => {
		const temp = [...existingMediaUrls];
		temp.splice(index, 1);
		setExistingMediaUrls(temp);
	};

	return (
		<div className='mt-7'>
			<form onSubmit={form.handleSubmit(onSubmit)} className='space-y-8'>
				<Controller
					control={form.control}
					name='name'
					render={({ field, fieldState }) => (
						<Field data-invalid={fieldState.invalid}>
							<FieldLabel>Name</FieldLabel>
							<Input placeholder='' {...field} />
							<FieldError errors={[fieldState.error]} />
						</Field>
					)}
				/>

				<Controller
					control={form.control}
					name='description'
					render={({ field, fieldState }) => (
						<Field data-invalid={fieldState.invalid}>
							<FieldLabel>Description</FieldLabel>
							<Textarea placeholder='' {...field} />
							<FieldError errors={[fieldState.error]} />
						</Field>
					)}
				/>

				<FieldSet className='p-5 border border-gray-400'>
					<FieldLegend className='bg-white px-5 text-sm'>Features</FieldLegend>

					<div className='flex flex-col gap-5'>
						{fields.map((field, index) => (
							<Controller
								control={form.control}
								name={`features.${index}.value`}
								key={field.id}
								render={({ field }) => (
									<Field orientation='horizontal' className='gap-5'>
										<Input placeholder='' {...field} />
										<Button
											type='button'
											onClick={() => remove(index)}
											variant={'outline'}
										>
											<Trash2 size={16} />
										</Button>
									</Field>
								)}
							/>
						))}
					</div>

					<FieldError errors={[form.formState.errors.features]} />

					<Button
						variant={'outline'}
						size={'sm'}
						onClick={() => append({ value: '' })}
						type='button'
						className='mt-7 w-max'
					>
						Add Feature
					</Button>
				</FieldSet>

				<FieldSet className='p-5 border border-gray-400'>
					<FieldLegend className='bg-white px-5 text-sm'>Pricing</FieldLegend>

					<div className='grid grid-cols-4 gap-5'>
						{pricingFields.map((item, index) => (
							<Controller
								control={form.control}
								name={item}
								key={item}
								render={({ field, fieldState }) => (
									<Field data-invalid={fieldState.invalid}>
										<label className='text-xs'>
											{item.replaceAll('_', ' ').toUpperCase()}
										</label>
										<Input
											placeholder=''
											type='number'
											{...field}
											onChange={(e) => {
												field.onChange(e.target.value === '' ? 0 : parseFloat(e.target.value));
											}}
										/>
										<FieldError errors={[fieldState.error]} />
									</Field>
								)}
							/>
						))}
					</div>
				</FieldSet>

				<div className='flex flex-col gap-3'>
					<FieldLabel className='block'>Images</FieldLabel>
					<Input
						type='file'
						multiple
						onChange={(e: any) => {
							setSelectedMediaFiles([
								...selectedMediaFiles,
								...e.target.files,
							]);
						}}
					/>

					<div className='flex flex-wrap gap-5'>
						{existingMediaUrls.map((url, index) => (
							<div
								className='border p-2 rounded border-gray-300 flex items-center justify-center flex-col'
								key={index}
							>
								<img src={url} className='w-20 h-20 object-contain' />
								<span
									className='text-gray-500 text-xs cursor-pointer underline text-center w-full'
									onClick={() => onExistingMediaUrlsRemove(index)}
								>
									Remove
								</span>
							</div>
						))}
						{selectedMediaFiles.map((file, index) => (
							<div
								className='border p-2 rounded border-gray-300 flex items-center justify-center flex-col'
								key={index}
							>
								<img
									src={URL.createObjectURL(file)}
									className='w-20 h-20 object-contain'
								/>
								<span
									className='text-gray-500 text-xs cursor-pointer underline text-center w-full'
									onClick={() => onSelectedMediaFilesRemove(index)}
								>
									Remove
								</span>
							</div>
						))}
					</div>
				</div>

				<div className='flex justify-end gap-5'>
					<Button
						type='button'
						variant='outline'
						onClick={() => router.push('/account/admin/plans')}
					>
						Cancel
					</Button>
					<Button disabled={loading} type='submit'>
						Submit
					</Button>
				</div>
			</form>
		</div>
	);
}

export default PlanForm;
