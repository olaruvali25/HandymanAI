"use client";

import { useMemo, useState } from "react";
import { ConfigProvider, Divider, Steps } from "antd";

const flow = [
  {
    title: "Describe the issue",
    label: "Tell Fixly what is happening in plain words.",
    detail:
      "Write what you see, hear, or smell. Example: sink drains slowly and gurgles.",
  },
  {
    title: "Add a photo (optional)",
    label: "A photo helps diagnose faster.",
    detail:
      "Upload or take a quick photo so Fixly can narrow likely causes and avoid trial-and-error.",
  },
  {
    title: "Get your plan",
    label: "Receive steps, tool list, and safe checks.",
    detail:
      "Follow the step sequence inside chat and update progress as you complete each part.",
  },
  {
    title: "Finish and save",
    label: "Keep the repair in history for later.",
    detail:
      "Re-open the same repair anytime if you need to continue or verify the fix later.",
  },
];

export function StoriesSection() {
  const [current, setCurrent] = useState(0);
  const stepItems = useMemo(
    () =>
      flow.map((item) => ({
        title: item.title,
        content: item.label,
      })),
    [],
  );

  return (
    <section id="how-it-works" className="relative w-full py-14 md:py-20">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 md:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-[var(--muted)] uppercase">
            How it works
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-4xl">
            Fixly guides every repair step by step
          </h2>
        </div>

        <div className="glass-panel-premium rounded-3xl p-4 sm:p-5">
          <ConfigProvider
            theme={{
              token: {
                colorPrimary: "#ff7a1a",
                colorText: "#1e2a34",
                colorTextDescription: "#4b5b68",
              },
            }}
          >
            <div className="hidden md:block">
              <Steps
                current={current}
                onChange={setCurrent}
                items={stepItems}
                responsive
              />
            </div>

            <div className="md:hidden">
              <Steps
                current={current}
                onChange={setCurrent}
                orientation="vertical"
                items={stepItems}
              />
            </div>
          </ConfigProvider>

          <Divider className="my-4 border-[var(--border)]" />

          <div className="rounded-2xl border border-[var(--border)] bg-white p-4">
            <p className="text-xs font-semibold tracking-[0.16em] text-[var(--muted)] uppercase">
              Step {current + 1}
            </p>
            <h3 className="mt-1 text-lg font-semibold text-[var(--text)]">
              {flow[current]?.title}
            </h3>
            <p className="mt-2 text-sm text-[var(--text-dim)]">
              {flow[current]?.detail}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
