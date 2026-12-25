"use client";

import React from "react";
import { MessageSquare, Mail } from "lucide-react";

export default function RSVPSection() {
  const contactEmail = "ricksmemorialtribute11726@gmail.com";

  return (
    <section id="rsvp" className="scroll-mt-24">
      <div className="bg-brand-950 text-brand-50 rounded-lg p-6 sm:p-12 shadow-elevated border border-brand-800 relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-700/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-2xl mx-auto text-center relative z-10">
          <span className="text-xs font-semibold tracking-widest text-brand-400 uppercase font-sans">
            With Deep Gratitude
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-brand-50 mt-1.5 mb-4">
            Thank You for Celebrating Rick
          </h2>
          <div className="w-12 h-0.5 bg-brand-700 mx-auto mb-6" />

          <div className="space-y-4 text-brand-200 font-serif text-base sm:text-lg leading-relaxed mb-8">
            <p>
              Rick’s Celebration of Life took place on{" "}
              <strong className="text-brand-50 font-semibold">Saturday, November 7, 2026</strong>, at
              the Fraternal Order of Eagles in Azusa. Thank you to everyone who attended, shared
              stories, and held our family in your thoughts and prayers.
            </p>
            <p className="text-brand-300 italic text-sm sm:text-base">
              Our Digital Memory Book above remains open if you’d like to read reflections or leave
              a favorite memory of Rick for the family to keep.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="#memories"
              className="px-5 py-2.5 bg-brand-100 text-brand-950 font-semibold rounded hover:bg-white transition-colors text-xs uppercase tracking-wider inline-flex items-center gap-2 shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-950"
            >
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              Share a Memory
            </a>
            <a
              href={`mailto:${contactEmail}?subject=${encodeURIComponent("Remembering Rick")}`}
              className="px-5 py-2.5 bg-brand-900/90 border border-brand-700 text-brand-100 font-medium rounded hover:bg-brand-800 hover:text-white transition-colors text-xs uppercase tracking-wider inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-950"
            >
              <Mail className="w-4 h-4 text-brand-400" aria-hidden="true" />
              Contact the Family
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
