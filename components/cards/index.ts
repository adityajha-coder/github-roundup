import type { CardProps } from "./shared";
import IntroCard from "./IntroCard";
import TotalCard from "./TotalCard";
import CalendarCard from "./CalendarCard";
import WhenCard from "./WhenCard";
import LanguageCard from "./LanguageCard";
import CommitsCard from "./CommitsCard";
import PersonaCard from "./PersonaCard";
import ReposCard from "./ReposCard";
import QuartersCard from "./QuartersCard";
import SummaryCard from "./SummaryCard";

export type { CardProps };

export const CARDS: ((p: CardProps) => JSX.Element)[] = [
  IntroCard,
  TotalCard,
  CalendarCard,
  WhenCard,
  LanguageCard,
  CommitsCard,
  ReposCard,
  QuartersCard,
  PersonaCard,
  SummaryCard,
];
