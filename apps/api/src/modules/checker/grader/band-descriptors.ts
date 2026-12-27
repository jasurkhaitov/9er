import type { QuestionType } from "types"

const taskResponse: Record<QuestionType, string> = {
	"task1-academic": `taskResponse (Task Achievement)
- 9: every requirement is fully and appropriately met. Lapses in content are extremely rare.
- 8: requirements are covered relevantly and sufficiently. Key features are skilfully selected, highlighted and illustrated. Occasional omissions.
- 7: requirements are covered and the content is relevant and accurate, with a few omissions. There is a clear overview, the data is grouped appropriately and the main trends or differences are identified. Key features are clear but could be illustrated or extended more fully.
- 6: the answer focuses on the requirements and a relevant overview is attempted. Key features are adequately highlighted and supported with figures. Some detail is irrelevant, inaccurate, missing or excessive.
- 5: the task is generally addressed, but key features are not adequately covered. Detail is mainly recounted mechanically with no clear overview. Figures may be missing or inaccurate.
- 4: an attempt at the task, with few key features selected. Content may be irrelevant, repetitive or inaccurate.`,
	"task1-general": `taskResponse (Task Achievement)
- 9: every requirement is fully and appropriately met. Lapses in content are extremely rare.
- 8: all bullet points are clearly presented and appropriately illustrated or extended. Occasional omissions.
- 7: all bullet points are covered and clearly highlighted, but could be extended more fully. The purpose is clear and the tone is consistent and suitable, with minimal lapses.
- 6: all bullet points are covered and adequately highlighted. The purpose is generally clear. There may be minor inconsistencies in tone. Some detail is irrelevant, inaccurate or missing.
- 5: all bullet points are presented, but one or more is not adequately covered. The purpose may be unclear at times. The tone varies and is sometimes inappropriate.
- 4: not all bullet points are presented. The purpose is not clearly explained and the tone may be inappropriate.`,
	task2: `taskResponse (Task Response)
- 9: the question is explored in depth. A clear, fully developed position directly answers it. Ideas are relevant, fully extended and well supported.
- 8: the question is appropriately and sufficiently addressed. The position is clear and well developed. Ideas are relevant, well extended and supported. Occasional omissions.
- 7: the main parts of the question are appropriately addressed. A clear and developed position is presented. Main ideas are extended and supported, but there may be over-generalisation, or support that lacks focus and precision.
- 6: the main parts are addressed, though some more fully than others. The position is relevant, but the conclusion may be unclear, unjustified or repetitive. Main ideas are relevant, but some are insufficiently developed or supported.
- 5: the main parts are incompletely addressed. A position is expressed but its development is not always clear. Main ideas are limited, not sufficiently developed or partly irrelevant.
- 4: the question is tackled in a minimal or tangential way. The position is hard to find. Main ideas are difficult to identify or lack support.`,
}

const paragraphing = {
	task1: {
		7: "Paragraphing generally helps the reader.",
		6: "Paragraphing may not always be logical.",
	},
	task2: {
		7: "Paragraphing generally supports the overall coherence, and the order of ideas inside a paragraph is generally logical.",
		6: "Paragraphing may not always be logical, or the central topic of a paragraph may not be clear.",
	},
}

const vocabulary = `vocabulary (Lexical Resource)
- 9: a wide range used accurately, naturally and with sophisticated control. Minor errors in spelling and word formation are extremely rare.
- 8: a wide resource used fluently and flexibly to convey precise meanings. Uncommon items are used skilfully, with occasional inaccuracies in word choice and collocation. Spelling errors are occasional.
- 7: enough range for some flexibility and precision. Some less common items are used. There is some awareness of style and collocation, though inappropriacies occur. The few errors in spelling or word formation do not reduce clarity.
- 6: generally adequate and appropriate. The meaning is generally clear in spite of a rather restricted range or a lack of precision in word choice. Some errors in spelling or word formation, which do not impede communication.
- 5: limited but minimally adequate. Simple words may be accurate, but the range gives little variation. Frequent simplification or repetition, frequent lapses in word choice. Errors in spelling or word formation may cause some difficulty for the reader.
- 4: limited and inadequate or unrelated to the task. Basic and repetitive, or relying on memorised phrases. Word choice, word formation or spelling may impede meaning.`

const grammar = `grammar (Grammatical Range and Accuracy)
- 9: a wide range of structures used with full flexibility and control. Punctuation and grammar are appropriate throughout. Minor errors are extremely rare.
- 8: a wide range used flexibly and accurately. The majority of sentences are error-free. Occasional, non-systematic errors.
- 7: a variety of complex structures used with some flexibility and accuracy. Error-free sentences are frequent. A few errors may persist, but they do not impede communication.
- 6: a mix of simple and complex sentence forms, but flexibility is limited. Complex structures are not as accurate as simple ones. Errors occur but rarely impede communication.
- 5: the range is limited and rather repetitive. Complex sentences are attempted but tend to be faulty, and the greatest accuracy is in simple sentences. Errors may be frequent and cause some difficulty for the reader.
- 4: a very limited range. Subordinate clauses are rare and simple sentences predominate. Errors are frequent and may impede meaning.`

export function getBandDescriptors(questionType: QuestionType) {
	const paragraphs = paragraphing[questionType === "task2" ? "task2" : "task1"]
	const coherence = `coherence (Coherence and Cohesion)
- 9: the message is followed effortlessly. Cohesion very rarely attracts attention. Paragraphing is skilfully managed.
- 8: the message is followed with ease. Information is logically sequenced and cohesion is well managed, with occasional lapses. Paragraphing is used sufficiently and appropriately.
- 7: information is logically organised with clear progression throughout and only a few minor lapses. A range of cohesive devices, including reference and substitution, is used flexibly, with some inaccuracies or some over- or under-use. ${paragraphs[7]}
- 6: information is generally arranged coherently with a clear overall progression. Cohesive devices are used to some good effect, but links within or between sentences may be faulty or mechanical. Reference may lack flexibility or clarity. ${paragraphs[6]}
- 5: organisation is evident but not wholly logical, and overall progression may be lacking. Sentences are not fluently linked. Cohesive devices are limited, inaccurate or overused. The writing may be repetitive. Paragraphing may be inadequate or missing.
- 4: ideas are evident but not arranged coherently, with no clear progression. Relationships between ideas are unclear. Basic cohesive devices may be inaccurate or repetitive. There may be no useful paragraphing.`

	return [taskResponse[questionType], coherence, vocabulary, grammar].join(
		"\n\n"
	)
}
