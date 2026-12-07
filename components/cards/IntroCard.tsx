"use client";

import { Avatar, type CardProps, H, Pill, Rise, Shell, WIDE } from "./shared";

export default function IntroCard({ wrap }: CardProps) {
  return (
    <Shell holo>
      <Pill>GitHub-RoundUp</Pill>
      <Rise i={1} className="mt-[8cqw] self-center">
        <Avatar src={wrap.avatarUrl} login={wrap.login} size="22cqw" square />
      </Rise>
      <Rise i={2} className={`${WIDE} mt-[5cqw] text-[27cqw] font-black leading-none tracking-[-.04em] text-lime`}>{wrap.year}</Rise>
      <Rise i={3}><H className="mt-[4cqw]">Your year on GitHub, rounded up.</H></Rise>
      <Rise i={4} className="mt-[3cqw] font-mono text-[3.2cqw] text-white/85">@{wrap.login} · tap to start</Rise>
    </Shell>
  );
}
