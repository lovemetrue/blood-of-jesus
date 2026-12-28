import { BookOpen, Heart, HeartHandshake, LockOpen } from "lucide-react";

/** Раздел «Учение»: блоки и порядок листания. Отсюда же берёт пункты меню Header. */
export const TEACHING_GROUPS = [
  {
    title: "Любовь",
    icon: Heart,
    pages: [
      { path: "/love/god", label: "Любовь к Богу" },
      { path: "/love/self", label: "Любовь к себе" },
      { path: "/love/neighbor", label: "Любовь к ближнему" },
    ],
  },
  {
    title: "Вера",
    icon: BookOpen,
    pages: [
      { path: "/faith/promises", label: "Вера в обетования" },
      { path: "/faith/inheritance", label: "Вера в наследие" },
    ],
  },
  {
    title: "Завет",
    icon: HeartHandshake,
    pages: [
      { path: "/covenant/salvation", label: "Завет спасения" },
      { path: "/covenant/dedication", label: "Завет посвящения" },
      { path: "/covenant/giving", label: "Завет даяния" },
    ],
  },
  {
    title: "Свобода",
    icon: LockOpen,
    pages: [
      { path: "/freedom/demonic", label: "Свобода от демонического угнетения" },
      { path: "/freedom/curses", label: "Свобода от проклятий" },
    ],
  },
];

export const TEACHING_PAGES = TEACHING_GROUPS.flatMap((group) => group.pages);
