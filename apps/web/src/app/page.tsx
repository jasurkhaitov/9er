import { About } from "@/components/home/about"
import { RecentEssays } from "@/components/home/recent-essays"
import { RecentQuestions } from "@/components/home/recent-questions"
import {
	recentEssays,
	recentQuestions,
} from "@/components/home/sample-activity"

export default function HomePage() {
	return (
		<main className='p-3 md:px-6 md:pt-4 md:pb-6 lg:px-10 2xl:px-0'>
			<div className='mx-auto flex flex-col gap-8 2xl:w-11/12'>
				<div>
					<h1 className='text-heading'>Your IELTS practice</h1>
					<p className='mt-1 text-ink-muted'>
						This is sample work. Yours will appear here.
					</p>
				</div>
				<RecentQuestions questions={recentQuestions} />
				<RecentEssays essays={recentEssays} />
				<About />
			</div>
		</main>
	)
}
