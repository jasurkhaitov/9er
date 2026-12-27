import { BandRing } from "@/components/home/band-ring"
import type { RecentEssay } from "@/components/home/sample-activity"
import { Panel } from "@/components/ui/panel"

export function RecentEssays({ essays }: { essays: RecentEssay[] }) {
	return (
		<section aria-labelledby='recent-essays' className='@container'>
			<h2 id='recent-essays' className='text-title'>
				Your essays
			</h2>
			<Panel as='ul' className='mt-3 divide-y'>
				{essays.map(essay => (
					<li
						key={essay.id}
						className='flex flex-col gap-4 p-4 @3xl:flex-row @3xl:items-center @3xl:gap-8 @3xl:px-6'
					>
						<div className='flex min-w-0 flex-1 items-start gap-4'>
							<BandRing band={essay.band} />
							<div className='min-w-0'>
								<h3 className='text-action-text'>{essay.title}</h3>
								<p className='mt-1 line-clamp-2 text-caption text-ink-muted'>
									{essay.excerpt}
								</p>
								<p className='mt-2 text-caption text-ink-muted'>{essay.meta}</p>
							</div>
						</div>
						<dl className='grid shrink-0 grid-cols-2 gap-x-6 gap-y-1 text-caption @3xl:w-80'>
							{essay.criteria.map(({ label, score }) => (
								<div key={label} className='flex justify-between gap-2'>
									<dt className='text-ink-muted'>{label}</dt>
									<dd className='text-label'>{score}</dd>
								</div>
							))}
						</dl>
					</li>
				))}
			</Panel>
		</section>
	)
}
