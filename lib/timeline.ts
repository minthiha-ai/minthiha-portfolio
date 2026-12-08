import { experience, type Role } from "@/data/portfolio";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// Fixed so server and client render the same markup. Move forward when updating content.
const TIMELINE_END = "2026-12";
const TIMELINE_START = "2017-10";

const toNumber = (ym: string) => {
    const [year, month] = ym.split("-").map(Number);
    return year * 12 + month - 1;
};

const origin = toNumber(TIMELINE_START);

export const totalMonths = toNumber(TIMELINE_END) - origin + 1;

export const formatMonth = (ym: string) => {
    const [year, month] = ym.split("-").map(Number);
    return `${MONTHS[month - 1]} ${year}`;
};

export const formatIndex = (index: number) => {
    const value = origin + index;
    return `${MONTHS[value % 12]} ${Math.floor(value / 12)}`;
};

export const formatRange = (role: Role) =>
    `${formatMonth(role.start)} – ${role.end ? formatMonth(role.end) : "Present"}`;

export const clips = experience.map((role) => {
    const from = toNumber(role.start) - origin;
    const to = toNumber(role.end ?? TIMELINE_END) - origin + 1;
    return { role, from, to };
});

export type Clip = (typeof clips)[number];

export const rolesAt = (index: number) => clips.filter((clip) => index >= clip.from && index < clip.to);

export const yearMarks = Array.from({ length: 9 }, (_, i) => {
    const year = 2018 + i;
    return { year, at: (year * 12 - origin) / totalMonths };
});
