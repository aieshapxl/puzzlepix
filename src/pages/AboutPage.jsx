import React from "react";

import { Sparkles, Camera, Puzzle, Download, Clock3 } from "lucide-react";

const AboutPage = () => {
  const faqs = [
    {
      question: "what is puzzlepix?",
      answer:
        "puzzlepix is a little photo puzzle game where you capture a moment, turn it into a puzzle, and piece it back together.",
    },
    {
      question: "how do i play?",
      answer:
        "simply allow camera access, capture your photograph, and rearrange the shuffled pieces until the original picture comes together.",
    },
    {
      question: "can i download my picture?",
      answer:
        "absolutely! once you solve the puzzle, you can download your completed photograph and keep the moment.",
    },
    {
      question: "do i need to create an account?",
      answer:
        "no account or sign-up is required. just open puzzlepix and start playing.",
    },
    {
      question: "are my photographs stored anywhere?",
      answer:
        "puzzlepix is designed to process your captured photograph directly in your browser, without uploading it to a server.",
    },
  ];

  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <div className="mb-16 text-center">
        <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#dfcfc2] bg-[#fffaf4]/60 px-4 py-2 text-[9px] uppercase tracking-[0.2em] text-[#963f4b]">
          <Sparkles size={13} />a little about us
        </span>

        <h1 className="font-serif text-5xl italic tracking-tight text-[#354b40] sm:text-7xl">
          more than just
          <span className="block text-[#963f4b]">pieces of a picture.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[#89776e]">
          a little camera, a little puzzle, and a moment worth keeping.
          puzzlepix turns your everyday photographs into playful little
          challenges.
        </p>
      </div>

      <div className="mb-20 grid gap-4 sm:grid-cols-3">
        {[
          {
            icon: Camera,
            title: "capture",
            description: "take a photograph of your favourite moment.",
          },
          {
            icon: Puzzle,
            title: "piece together",
            description: "solve the shuffled pieces to reveal your picture.",
          },
          {
            icon: Download,
            title: "keep forever",
            description: "download your completed photograph.",
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-2xl border border-[#e3d5ca] bg-[#fffaf4]/55 p-6 backdrop-blur-xl"
            >
              <Icon size={21} strokeWidth={1.5} className="text-[#963f4b]" />
              <h3 className="mt-5 font-serif text-2xl italic text-[#354b40]">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-6 text-[#927d70]">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mx-auto max-w-3xl">
        <div className="mb-8 text-center">
          <span className="text-[9px] uppercase tracking-[0.25em] text-[#963f4b]">
            the little details
          </span>
          <h2 className="mt-3 font-serif text-4xl italic text-[#354b40] sm:text-5xl">
            a few things you might wonder
          </h2>
          <p className="mt-3 text-xs text-[#927d70]">
            curious about how the magic works?
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <details
              key={faq.question}
              className="group rounded-2xl border border-[#e3d5ca] bg-[#fffaf4]/55 px-6 py-5 backdrop-blur-xl"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium text-[#51443f]">
                <span className="flex items-center gap-4">
                  <span className="font-serif text-lg italic text-[#963f4b]">
                    0{index + 1}
                  </span>
                  {faq.question}
                </span>

                <span className="text-xl font-light text-[#963f4b] transition-transform duration-300 group-open:rotate-45">
                  +
                </span>
              </summary>

              <p className="ml-9 mt-4 max-w-xl text-xs leading-7 text-[#927d70]">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>

      <div className="mt-20 flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#a18e82]">
        <Clock3 size={13} />
        made for little moments and holiday memories
      </div>
    </section>
  );
};

export default AboutPage;