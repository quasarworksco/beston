# Product

<!-- impeccable:product-schema 1 -->

> Facts marked *(inferred)* come from the client's brief and public Facebook page, not from an interview. Confirm them with BESTON.

## Platform

web

## Stack

Current repository: static HTML/CSS/JS prototype (GitHub Pages) used as the sales demo.
Proposed production stack *(inferred, delegated to DGP)*: Next.js + Supabase (Postgres, Auth, Storage) + Stripe (Payments + Connect) + an LLM API for the AI layer, hosted on Vercel with Cloudflare in front.

## Users

- International buyers and long-term tenants looking for a home on the Costa del Sol (UK, Nordics, Germany, Netherlands, France, Middle East, Latin America), often searching from abroad on a phone.
- Families relocating to Marbella who need a long-term rental first and may buy later.
- Owners, developers and partner agencies who list properties (later phase).
- BESTON's own team, who manage listings, reservations, payments and leads.

## Product Purpose

BESTON is an international real-estate platform for the Costa del Sol: long-term rentals (apartments, houses) and sales (apartments, houses, villas, plots, mansions). Visitors search, compare, reserve and pay securely online, the way they book a hotel on Booking.com. Success = reservations and deposits paid online, plus qualified viewing requests for sales.

## Positioning

Booking-style transactional flow (instant reservation + secure deposit) applied to long-term rentals and property sales, which local portals still handle by email form. Brand promise from its Facebook page: "BEST properties at an affordable price".

## Operating Context

- Based in Marbella, Spain. Domain bought: beston.es. Contact: Andrea Sanchez, WhatsApp +34 685 52 99 25.
- References chosen by the client: booking.com, airbnb.com, solvilla.es.
- Spanish rental law: legal deposit (fianza) of 1 month for homes; sales are secured with a reservation deposit and then a private purchase contract (arras) before the notary. Payment online therefore means deposits/first month, never the full purchase price.
- Costa del Sol agencies share stock through the Resales-Online MLS and Kyero/Idealista XML feeds *(inferred)*.

## Capabilities and Constraints

Required by the brief: search, advanced filters, comparison, reservation, secure online payments, multilingual, AI, modern professional design.
Open decisions: number of languages at launch, commission model (own stock only vs. marketplace with third-party listings), payment provider account holder.

## Brand Commitments

- Logo: gold building-and-B emblem with "BESTON" in a classical serif on deep brown (assets/brand/, extracted from the Facebook profile image). Colors: brown #3D1B11, gold gradient #F3D48F → #C9973F → #8E5F1F.
- Tagline: "BEST properties at an affordable price".
- No emojis; SVG icons only (DGP rule).

## Evidence on Hand

- No real listings, photos, reviews or testimonials yet. Demo listings in assets/js/data.js are sample data and must stay labelled as such.
- Photos in assets/img are stock/sample images.

## Product Principles

1. Transaction first: every property page ends in a clear, priced next step (reserve, pay deposit, book viewing).
2. Honest money: deposits, fees and what is refundable are shown before payment, in the visitor's currency.
3. Built for buyers abroad: every flow works in their language, on a phone, without a phone call.
4. AI that searches, not AI that chats for show: natural-language search and answers about Spanish buying/renting.
5. Affordable to run: managed services, no custom servers to maintain.

## Accessibility & Inclusion

WCAG 2.2 AA. Multilingual (EN, ES, DE, FR in demo; more at launch).
