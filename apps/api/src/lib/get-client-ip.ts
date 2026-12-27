import { isIP, isIPv4 } from "node:net"

import type { Request } from "express"

export const CLIENT_IP_HEADER = "x-client-ip"

const mappedIPv4 = /^::ffff:(\d+\.\d+\.\d+\.\d+)$/i

function getNetwork(ip: string) {
	const [head = "", tail] = ip.split("%")[0]!.split("::")
	const start = head ? head.split(":") : []
	const end = tail ? tail.split(":") : []
	const zeros = tail === undefined ? 0 : 8 - start.length - end.length
	const groups = [...start, ...Array<string>(Math.max(zeros, 0)).fill("0"), ...end]

	return groups
		.slice(0, 4)
		.map(group => parseInt(group, 16).toString(16))
		.join(":")
}

export function getClientIp(req: Request) {
	const ip = [req.ip, req.socket.remoteAddress].find(
		address => address && isIP(address)
	)
	if (!ip) return "unknown"

	const address = ip.match(mappedIPv4)?.[1] ?? ip
	return isIPv4(address) ? address : `${getNetwork(address)}::/64`
}
