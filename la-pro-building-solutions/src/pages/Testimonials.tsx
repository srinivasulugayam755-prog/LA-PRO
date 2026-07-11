/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Star, MessageSquare, Quote, UserPlus, Sparkles, CheckCircle2 } from 'lucide-react';
import { Testimonial } from '../types';

interface TestimonialsProps {
  testimonials: Testimonial[];
  onAddTestimonial: (item: Testimonial) => void;
}

export default function Testimonials({ testimonials, onAddTestimonial }: TestimonialsProps) {
  // Form state
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !location || !comment) {
      alert('Please fill out all fields.');
      return;
    }

    const newTestimonial: Testimonial = {
      id: 'test-' + Date.now(),
      name,
      location,
      rating,
      comment,
      // Default placeholder avatar for real-time submission
      avatarUrl: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random()*100000)}?auto=format&fit=crop&w=120&h=120&q=80`
    };

    onAddTestimonial(newTestimonial);
    setSubmitted(true);

    // Reset fields after delay
    setTimeout(() => {
      setName('');
      setLocation('');
      setRating(5);
      setComment('');
      setSubmitted(false);
    }, 4000);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-3 gap-12 animate-fade-in" id="testimonials-page">
      {/* Left Column: Testimonial Cards List (Spans 2 columns on desktop) */}
      <div className="lg:col-span-2 flex flex-col gap-8">
        <div className="flex flex-col gap-2" id="testimonials-header">
          <span className="font-sans text-xs font-bold uppercase tracking-widest text-blue-600 font-display">Client Reviews</span>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-none">
            What Our Customers Say
          </h1>
          <p className="font-sans text-xs text-slate-500 leading-relaxed">
            Real feedback from villa owners, residential associations, and commercial project managers across Hyderabad and the Patancheru area.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="testimonials-cards-grid">
          {testimonials.map((test) => (
            <div
              key={test.id}
              className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow relative flex flex-col justify-between gap-4"
              id={`testimonial-card-${test.id}`}
            >
              {/* Elegant floating quote icon */}
              <Quote className="absolute top-4 right-4 w-10 h-10 text-blue-500/5 stroke-[1.5]" />

              <div className="flex flex-col gap-3">
                {/* 5-Star Indicator */}
                <div className="flex items-center gap-0.5 text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${i < test.rating ? 'fill-current' : 'text-slate-200'}`}
                    />
                  ))}
                </div>
                {/* Comment */}
                <p className="font-sans text-xs sm:text-sm text-slate-500 leading-relaxed italic">
                  "{test.comment}"
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-3 pt-3 border-t border-slate-100 mt-2">
                <img
                  src={test.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80'}
                  alt={test.name}
                  className="w-10 h-10 object-cover rounded-full border border-slate-200"
                  referrerPolicy="no-referrer"
                />
                <div className="flex flex-col leading-none">
                  <span className="font-display font-bold text-slate-900 text-xs">{test.name}</span>
                  <span className="font-sans text-[10px] text-slate-400 mt-1">{test.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Column: Write a Review Form */}
      <div className="lg:col-span-1 bg-slate-50 border border-slate-100 rounded-3xl p-8 flex flex-col gap-6 h-fit" id="write-review-card">
        <div className="flex flex-col gap-1.5">
          <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-blue-600">Your Opinion Matters</span>
          <h3 className="font-display text-xl font-extrabold text-slate-900 tracking-tight">Share Your Experience</h3>
          <p className="font-sans text-[11px] text-slate-500 leading-relaxed">
            Have we recently installed uPVC frames at your property? Leave a review for our team!
          </p>
        </div>

        {submitted ? (
          <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-2xl text-center flex flex-col items-center gap-3 animate-fade-in" id="review-success">
            <CheckCircle2 className="w-12 h-12 text-emerald-600" />
            <div className="flex flex-col gap-1">
              <h4 className="font-display font-extrabold text-slate-900 text-sm">Thank You So Much!</h4>
              <p className="font-sans text-xs text-slate-500 leading-relaxed">
                Your professional review was saved successfully and is now featured in real-time.
              </p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4 font-sans text-xs" id="review-form">
            <div className="flex flex-col gap-1">
              <label className="text-slate-600 font-bold">Your Name</label>
              <input
                type="text"
                placeholder="e.g. Satish Rao"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="p-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-slate-700"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-slate-600 font-bold">Your City / Locality</label>
              <input
                type="text"
                placeholder="e.g. Patancheru, Hyderabad"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                required
                className="p-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-slate-700"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-slate-600 font-bold">Rating</label>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((stars) => (
                  <button
                    key={stars}
                    type="button"
                    onClick={() => setRating(stars)}
                    className="p-1 hover:scale-110 transition-transform"
                  >
                    <Star
                      className={`w-5 h-5 ${
                        stars <= rating ? 'text-amber-400 fill-current' : 'text-slate-200'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-slate-600 font-bold">Review Comment</label>
              <textarea
                placeholder="Write your experience..."
                rows={4}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                required
                className="p-3 bg-white border border-slate-200 rounded-xl outline-none resize-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-slate-700 leading-relaxed"
              />
            </div>

            <button
              type="submit"
              className="mt-2 py-3 bg-slate-900 hover:bg-slate-800 text-white font-sans font-bold text-xs tracking-wider uppercase rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-lg active:scale-95"
            >
              <UserPlus className="w-4 h-4 text-blue-300" /> Submit Review <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
