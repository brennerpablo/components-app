const MONTHS = ["Jan 26", "Feb 26", "Mar 26", "Apr 26", "May 26", "Jun 26", "Jul 26", "Aug 26", "Sep 26", "Oct 26", "Nov 26", "Dec 26"]
const SUBSCRIPTIONS = [412, 428, 451, 447, 476, 502, 518, 533, 561, 588, 604, 637]
const SERVICES = [186, 171, 203, 219, 208, 231, 226, 248, 239, 262, 275, 281]

export const revenueData = MONTHS.map((month, i) => ({
  month,
  Subscriptions: SUBSCRIPTIONS[i] * 1_000 + i * 137,
  Services: SERVICES[i] * 1_000 + i * 91,
}))

export const channelData = [
  { channel: "Direct sales", amount: 3_284_500 },
  { channel: "Partners", amount: 2_106_300 },
  { channel: "Online", amount: 1_472_900 },
  { channel: "Marketplaces", amount: 618_400 },
]

export const receivablesData = [
  { bucket: "Not due", amount: 1_842_000 },
  { bucket: "1–30 days late", amount: 326_500 },
  { bucket: "31–90 days late", amount: 118_200 },
  { bucket: "Over 90 days late", amount: 47_900 },
]

export const compactCurrency = (value: number) =>
  Math.abs(value) >= 1e6 ? `$${(value / 1e6).toFixed(1)}M` : Math.abs(value) >= 1e3 ? `$${(value / 1e3).toFixed(0)}K` : `$${value}`
