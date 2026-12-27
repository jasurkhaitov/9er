"use client"

import type { QuestionType } from "types"

import { FieldError } from "@/components/ui/field-error"
import {
	Select,
	SelectContent,
	SelectItem,
	SelectLabel,
	SelectTrigger,
} from "@/components/ui/select"

const questionTypes: { value: QuestionType; label: string }[] = [
	{ value: "task1-academic", label: "Writing Task 1 (Academic)" },
	{ value: "task1-general", label: "Writing Task 1 (General)" },
	{ value: "task2", label: "Writing Task 2" },
]

type QuestionTypeFieldProps = {
	value: QuestionType | null
	onChange: (value: QuestionType | null) => void
	error?: string
	triggerRef?: React.Ref<HTMLButtonElement>
}

export function QuestionTypeField({
	value,
	onChange,
	error,
	triggerRef,
}: QuestionTypeFieldProps) {
	return (
		<Select items={questionTypes} value={value} onValueChange={onChange}>
			<div className='@container grid gap-1'>
				<div className='flex flex-col gap-1 @sm:flex-row @sm:items-center @sm:gap-3'>
					<SelectLabel className='shrink-0'>Question type</SelectLabel>
					<SelectTrigger
						ref={triggerRef}
						aria-invalid={Boolean(error)}
						aria-describedby='question-type-error'
						placeholder='Choose a question type'
						className='w-60'
					/>
				</div>
				<FieldError id='question-type-error'>{error}</FieldError>
			</div>
			<SelectContent>
				{questionTypes.map(type => (
					<SelectItem key={type.value} value={type.value}>
						{type.label}
					</SelectItem>
				))}
			</SelectContent>
		</Select>
	)
}
