import { Panel } from "@/components/ui/panel"
import { Skeleton } from "@/components/ui/skeleton"

const criteriaRows = [1, 2, 3, 4]

export function ResultSkeleton() {
	return (
		<div role='status' className='flex flex-col gap-4 xl:min-h-0 xl:flex-1'>
			<span className='sr-only'>Loading your result</span>
			<div className='flex animate-pulse items-center justify-between gap-4'>
				<Skeleton className='h-7 w-2/3 md:h-9 md:w-96' />
				<Skeleton className='h-6 w-20' />
			</div>
			<Panel className='p-4 xl:hidden'>
				<Skeleton className='h-15 animate-pulse' />
			</Panel>
			<div className='grid grid-cols-1 gap-4 xl:min-h-0 xl:flex-1 xl:grid-cols-2 xl:grid-rows-1'>
				<Panel className='overflow-hidden p-4 md:p-6'>
					<div className='flex animate-pulse flex-col gap-6'>
						<div className='grid gap-3'>
							<Skeleton className='h-7 w-28' />
							<Skeleton className='h-4' />
							<Skeleton className='h-4 w-3/4' />
						</div>
						<hr />
						<div className='grid gap-3'>
							<Skeleton className='h-7 w-32' />
							<Skeleton className='h-4' />
							<Skeleton className='h-4' />
							<Skeleton className='h-4 w-11/12' />
							<Skeleton className='h-4' />
							<Skeleton className='h-4 w-2/3' />
						</div>
					</div>
				</Panel>
				<div>
					<Panel className='p-5'>
						<div className='grid animate-pulse gap-6'>
							<div className='grid gap-2'>
								<Skeleton className='h-5 w-32' />
								<Skeleton className='h-12 w-20' />
							</div>
							{criteriaRows.map(row => (
								<div key={row} className='grid gap-2'>
									<Skeleton className='h-6 w-40' />
									<Skeleton className='h-1.5 rounded-full' />
								</div>
							))}
						</div>
					</Panel>
				</div>
			</div>
		</div>
	)
}
