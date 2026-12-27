"use client"

import { XIcon } from "lucide-react"
import Link from "next/link"
import { useRef, useState } from "react"
import type { QuestionType } from "types"

import { CheckButton } from "@/components/checker/check-button"
import { CheckDialog } from "@/components/checker/check-dialog"
import { ChecksLeft } from "@/components/checker/checks-left"
import { ImageField, maxImageMb } from "@/components/checker/image-field"
import { QuestionTypeField } from "@/components/checker/question-type-field"
import { TextActions } from "@/components/checker/text-actions"
import { Button, buttonVariants } from "@/components/ui/button"
import { FieldError } from "@/components/ui/field-error"
import { Textarea } from "@/components/ui/textarea"
import { EssayTextarea } from "@/components/writing/essay-textarea"
import {
	SplitPanel,
	SplitPanelBody,
	SplitPanelFooter,
	SplitPanelHeader,
	SplitPanelPane,
} from "@/components/writing/split-panel"
import { countWords } from "@/lib/count-words"
import { getCheckErrors } from "@/lib/get-check-errors"
import { replaceText } from "@/lib/replace-text"
import { takesPicture } from "@/lib/takes-picture"
import { useChecksLeft } from "@/lib/use-checks-left"
import { cn } from "@/lib/utils"

export function CheckerForm({ member }: { member: boolean }) {
	const [questionType, setQuestionType] = useState<QuestionType | null>(null)
	const [question, setQuestion] = useState("")
	const [image, setImage] = useState<File | null>(null)
	const [answer, setAnswer] = useState("")
	const [submitted, setSubmitted] = useState(false)
	const { checksLeft, loading, refresh } = useChecksLeft(member)
	const questionTypeRef = useRef<HTMLButtonElement>(null)
	const questionRef = useRef<HTMLTextAreaElement>(null)
	const imageRef = useRef<HTMLInputElement>(null)
	const answerRef = useRef<HTMLTextAreaElement>(null)

	const withPicture = takesPicture(questionType)
	const input = {
		questionType,
		question,
		image: withPicture ? image : null,
		essay: answer,
	}
	const missing = getCheckErrors(input)
	const errors = submitted ? missing : {}

	function handleValidate() {
		const firstEmpty =
			(missing.questionType && questionTypeRef) ||
			(missing.question && questionRef) ||
			(missing.image && imageRef) ||
			(missing.essay && answerRef)
		setSubmitted(Boolean(firstEmpty))
		if (firstEmpty) firstEmpty.current?.focus()
		return !firstEmpty
	}

	function handleQuestionText(text: string) {
		if (!replaceText(questionRef.current, text)) setQuestion(text)
	}

	function handleText(text: string) {
		if (!replaceText(answerRef.current, text)) setAnswer(text)
	}

	return (
		<SplitPanel aria-label='Check my essay' className='min-h-120 flex-1'>
			<SplitPanelHeader>
				<label htmlFor='question' className='text-title'>
					Question
				</label>
				<span className='hidden text-title @3xl:inline'>Your essay</span>
			</SplitPanelHeader>
			<SplitPanelBody>
				<SplitPanelPane>
					<div className='flex flex-1 flex-col gap-4 p-4 @3xl:p-6'>
						<QuestionTypeField
							value={questionType}
							onChange={setQuestionType}
							error={errors.questionType}
							triggerRef={questionTypeRef}
						/>
						<ul className='grid list-disc gap-1 pl-4 text-caption text-ink-muted marker:text-brand'>
							<li>
								{withPicture
									? `Add a picture (JPG, PNG, WebP, max ${maxImageMb} MB). Text is optional.`
									: "Type or paste the question, or scan a photo of it."}
							</li>
						</ul>
						<div className='relative @3xl:flex @3xl:min-h-24 @3xl:max-h-52.5 @3xl:shrink-0 @3xl:grow @3xl:basis-24 @3xl:has-[[role=alert]]:min-h-32'>
							<Textarea
								ref={questionRef}
								id='question'
								rows={8}
								placeholder='Paste the question here.'
								aria-invalid={Boolean(errors.question)}
								aria-describedby='question-error'
								value={question}
								onChange={event => setQuestion(event.target.value)}
							/>
							{!question && (
								<div className='absolute top-11 left-3 mr-3'>
									<TextActions target='question' onText={handleQuestionText} />
								</div>
							)}
						</div>
						<FieldError id='question-error' className='-mt-3'>
							{errors.question}
						</FieldError>
						{withPicture && (
							<ImageField
								label='Picture of the question'
								value={image}
								onChange={setImage}
								problem={errors.image}
								inputRef={imageRef}
							/>
						)}
					</div>
					{checksLeft !== "unlimited" && (
						<SplitPanelFooter className='pl-6 @max-3xl:border-t'>
							<ChecksLeft checksLeft={checksLeft} loading={loading} />
						</SplitPanelFooter>
					)}
				</SplitPanelPane>
				<SplitPanelPane className='flex-1 @max-3xl:min-h-80'>
					<p className='flex h-13 shrink-0 items-center justify-center border-b text-title @3xl:hidden'>
						Your essay
					</p>
					<div className='relative flex flex-1 flex-col'>
						<EssayTextarea
							ref={answerRef}
							className='pr-14 @3xl:pr-16'
							aria-label='Your essay'
							aria-invalid={Boolean(errors.essay)}
							aria-describedby='essay-error'
							placeholder='Paste or type your essay here.'
							value={answer}
							onChange={event => setAnswer(event.target.value)}
						/>
						{answer ? (
							<Button
								variant='ghost'
								size='icon'
								className='absolute top-3 right-5 text-ink-muted @3xl:top-5'
								aria-label='Clear your essay'
								onClick={() => handleText("")}
							>
								<XIcon />
							</Button>
						) : (
							<div className='absolute top-13 left-4 mr-4 @3xl:top-15 @3xl:left-6 @3xl:mr-6'>
								<TextActions target='essay' onText={handleText} />
							</div>
						)}
					</div>
					<FieldError id='essay-error' className='px-4 @3xl:px-6'>
						{errors.essay}
					</FieldError>
					<SplitPanelFooter className='justify-between gap-4.5 pl-4 @3xl:pl-6'>
						<span>{countWords(answer)} words</span>
						{loading ? (
							<CheckButton loading />
						) : checksLeft === 0 ? (
							<Link
								href='/login'
								className={cn(
									buttonVariants({ size: "panel" }),
									"shrink text-center text-action-text whitespace-normal @max-3xl:text-label"
								)}
							>
								Register for more free checks
							</Link>
						) : (
							<CheckDialog
								input={input}
								onValidate={handleValidate}
								onFail={refresh}
							/>
						)}
					</SplitPanelFooter>
				</SplitPanelPane>
			</SplitPanelBody>
		</SplitPanel>
	)
}
