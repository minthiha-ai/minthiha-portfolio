import { experience, type Role } from "@/data/portfolio";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// Fixed so server and client render the same markup. Move forward when updating content.
const TIMELINE_START = "2017-01";
const TIMELINE_END = "2026-12";
export const LATEST_YEAR = 2026;

const toNumber = (ym: string) => {
    const [year, month] = ym.split("-").map(Number);
    return year * 12 + month - 1;
};

const origin = toNumber(TIMELINE_START);
const total = toNumber(TIMELINE_END) - origin + 1;

const formatMonth = (ym: string) => {
    const [year, month] = ym.split("-").map(Number);
    return `${MONTHS[month - 1]} ${year}`;
};

export const formatRange = (role: Role) =>
    `${formatMonth(role.start)} – ${role.end ? formatMonth(role.end) : "Present"}`;

// Oldest first, as fractions of the chart width.
export const bars = [...experience].reverse().map((role) => ({
    role,
    left: (toNumber(role.start) - origin) / total,
    width: (toNumber(role.end ?? TIMELINE_END) - toNumber(role.start) + 1) / total,
}));

export const years = Array.from({ length: 10 }, (_, i) => 2017 + i);
