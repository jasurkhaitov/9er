import { createCn } from "cn/config"

export const cn = createCn({
	extend: {
		theme: {
			radius: ["box", "control", "panel", "card"],
			shadow: ["tab", "panel", "hover"],
			text: [
				"micro",
				"caption",
				"label",
				"body",
				"nav",
				"action-text",
				"title",
				"write",
				"write-sm",
				"heading",
				"display",
			],
		},
	},
})
