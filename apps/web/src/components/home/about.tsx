import Link from "next/link"

const parts = [
	{
		title: "Writing Task 1",
		text: "Describe a graph, table, map or process in at least 150 words. Plan to spend about 20 minutes on it.",
	},
	{
		title: "Writing Task 2",
		text: "Answer a question with an essay of at least 250 words. Plan for about 40 minutes: it counts twice as much as Task 1.",
	},
	{
		title: "Full Writing test",
		text: "Both tasks together in 60 minutes, the same time you get in the real exam.",
	},
]

const criteria = [
	{
		title: "Task achievement or response",
		text: "Did you answer every part of the question?",
	},
	{
		title: "Coherence and cohesion",
		text: "Is the text easy to follow from one idea to the next?",
	},
	{
		title: "Lexical resource",
		text: "Is your vocabulary varied and used correctly?",
	},
	{
		title: "Grammatical range and accuracy",
		text: "Do you use different sentence types without many mistakes?",
	},
]

const questions = [
	{
		title: "Which parts of IELTS does 9er cover?",
		text: "We are building Writing first, for the Academic test. Reading, Listening and Speaking will follow.",
	},
	{
		title: "Do I need an account?",
		text: "Not to check an essay. You will need to log in to save your results or start a timed practice.",
	},
	{
		title: "Is the band score official?",
		text: "No. It is an AI estimate to guide your practice. Only a real IELTS test gives an official score.",
	},
]

function AboutList({
	title,
	items,
	className,
}: {
	title: string
	items: { title: string; text: string }[]
	className: string
}) {
	return (
		<div>
			<h3 className='text-title'>{title}</h3>
			<dl className={className}>
				{items.map(item => (
					<div key={item.title}>
						<dt className='text-action-text'>{item.title}</dt>
						<dd className='mt-1 text-ink-muted'>{item.text}</dd>
					</div>
				))}
			</dl>
		</div>
	)
}

export function About() {
	return (
		<section aria-labelledby='about' className='@container border-t pt-8'>
			<div className='mx-auto flex max-w-page flex-col gap-8'>
				<div className='max-w-prose'>
					<h2 id='about' className='text-heading'>
						IELTS practice online with 9er
					</h2>
					<p className='mt-3 text-ink-muted'>
						9er is a place to practise for IELTS and see what to improve next.
						Write an answer, get a band score for each marking criterion, then
						rewrite it and compare. We are building it step by step, starting
						with the{" "}
						<Link
							href='/writing/checker'
							className='text-ink underline underline-offset-4'
						>
							AI Writing Checker
						</Link>
						.
					</p>
				</div>
				<AboutList
					title='What you will practise'
					items={parts}
					className='mt-3 grid gap-4 @3xl:grid-cols-3 @3xl:gap-8'
				/>
				<AboutList
					title='How IELTS Writing is marked'
					items={criteria}
					className='mt-3 grid gap-4 @lg:grid-cols-2 @lg:gap-x-8'
				/>
				<AboutList
					title='Common questions'
					items={questions}
					className='mt-3 grid gap-4 @3xl:grid-cols-3 @3xl:gap-8'
				/>
			</div>
		</section>
	)
}
