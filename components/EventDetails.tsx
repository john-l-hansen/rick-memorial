"use client";

import React from "react";
import { MapPin, Clock } from "lucide-react";

export default function EventDetails() {
  const eventDate = "Saturday, November 7, 2026";
  const eventTime = "11:00 a.m. — 3:00 p.m.";
  const venueName = "Fraternal Order of Eagles — Azusa Aerie #2810";

  return (
    <section id="details" className="scroll-mt-24">
      <div className="bg-white rounded-lg border border-brand-200/90 shadow-warm p-6 sm:p-10 transition-all hover:shadow-elevated">
        <div className="text-center max-w-xl mx-auto mb-8">
          <span className="text-xs font-semibold tracking-widest text-brand-700 uppercase font-sans">
            In Remembrance
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-brand-950 mt-1.5">
            Celebration of Life
          </h2>
          <div className="w-12 h-0.5 bg-brand-400 mx-auto my-3" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-2">
          {/* Date & Time */}
          <div className="flex items-start gap-4 p-5 rounded-md bg-brand-50/60 border border-brand-100">
            <div className="p-3 bg-brand-100 text-brand-900 rounded-md shrink-0" aria-hidden="true">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-semibold text-brand-950 mb-1">
                When We Gathered
              </h3>
              <p className="text-brand-900 font-medium">{eventDate}</p>
              <p className="text-brand-700 text-sm italic font-serif mt-0.5">{eventTime}</p>
              <p className="text-xs text-brand-700 font-sans mt-3">
                Held in loving memory of Rick.
              </p>
            </div>
          </div>

          {/* Location */}
          <div className="flex items-start gap-4 p-5 rounded-md bg-brand-50/60 border border-brand-100">
            <div className="p-3 bg-brand-100 text-brand-900 rounded-md shrink-0" aria-hidden="true">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-semibold text-brand-950 mb-1">
                Where We Gathered
              </h3>
              <p className="text-brand-900 font-medium">{venueName}</p>
              <p className="text-brand-700 text-sm font-serif italic mt-0.5">
                1603 San Gabriel Canyon Road
                <br />
                Azusa, California 91702
              </p>
            </div>
          </div>
        </div>

        {/* Post-Gathering Reflection Note */}
        <div className="mt-8 p-5 bg-brand-100/50 rounded-md border border-brand-200 text-center">
          <p className="text-brand-900 font-serif italic text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            “Thank you to everyone who brought a favorite memory of Rick—written down or carried in
            your heart—and shared stories together with our family. Our Digital Memory Book below
            remains open for anyone who wishes to add a reflection.”
          </p>
        </div>
      </div>
    </section>
  );
}
