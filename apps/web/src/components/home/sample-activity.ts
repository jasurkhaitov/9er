export type QuestionKind = "line" | "bar" | "pie" | "essay"

export type RecentQuestion = {
	id: string
	kind: QuestionKind
	type: string
	prompt: string
	date: string
	finished: boolean
}

export type RecentEssay = {
	id: string
	title: string
	excerpt: string
	meta: string
	band: number
	criteria: { label: string; score: number }[]
}

export const recentQuestions: RecentQuestion[] = [
	{
		id: "q1",
		kind: "line",
		type: "Task 1 · Line graph",
		prompt:
			"The graph shows the share of homes with internet access in three countries between 2000 and 2020.",
		date: "Today",
		finished: false,
	},
	{
		id: "q2",
		kind: "essay",
		type: "Task 2 · Opinion",
		prompt:
			"University education should be free for everyone. To what extent do you agree or disagree?",
		date: "Yesterday",
		finished: true,
	},
	{
		id: "q3",
		kind: "bar",
		type: "Task 1 · Bar chart",
		prompt:
			"The chart shows how adults in four cities travelled to work in 2010 and 2020.",
		date: "3 days ago",
		finished: true,
	},
	{
		id: "q4",
		kind: "pie",
		type: "Task 1 · Pie chart",
		prompt:
			"The chart shows how an average family divided its monthly spending in 2015.",
		date: "Last week",
		finished: true,
	},
]

export const recentEssays: RecentEssay[] = [
	{
		id: "e1",
		title: "Should university be free for everyone?",
		excerpt:
			"It is often argued that nobody should have to pay for a degree. While I accept that free places would help poorer students, I believe the cost should be shared.",
		meta: "Task 2 · 274 words · Yesterday",
		band: 7,
		criteria: [
			{ label: "Task response", score: 7 },
			{ label: "Coherence", score: 7 },
			{ label: "Vocabulary", score: 7 },
			{ label: "Grammar", score: 6 },
		],
	},
	{
		id: "e2",
		title: "Travelling to work in four cities",
		excerpt:
			"The bar chart compares the ways adults in four cities went to work in 2010 and 2020. Overall, cycling became more popular, while car use fell in every city.",
		meta: "Task 1 · 181 words · 3 days ago",
		band: 6.5,
		criteria: [
			{ label: "Task achievement", score: 7 },
			{ label: "Coherence", score: 6 },
			{ label: "Vocabulary", score: 7 },
			{ label: "Grammar", score: 6 },
		],
	},
	{
		id: "e3",
		title: "How a family spends its money",
		excerpt:
			"The pie chart gives information about family spending in 2015. It is clear that housing and food took more than half of the money.",
		meta: "Task 1 · 158 words · Last week",
		band: 6,
		criteria: [
			{ label: "Task achievement", score: 6 },
			{ label: "Coherence", score: 6 },
			{ label: "Vocabulary", score: 6 },
			{ label: "Grammar", score: 5 },
		],
	},
]
