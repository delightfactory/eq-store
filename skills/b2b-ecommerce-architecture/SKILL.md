---
name: b2b-ecommerce-architecture
description: Use when designing ecommerce, quotation, B2B, flooring calculator, product catalog, order, or admin flows for EQ Store.
---

# B2B Ecommerce Architecture Skill

## Goal
Keep the platform aligned with the hybrid ecommerce + quote + B2B vision.

## Core rules
- Do not turn quote-only products into normal checkout products without confirmation.
- Preserve a structured Request Quote flow.
- Treat flooring as a calculator + quote opportunity.
- Support direct sales and serious project leads.
- Keep future wholesale accounts possible.

## Design checks
For each feature, answer:
1. Is this retail, B2B, or project-based?
2. Does it need direct checkout, quote request, or sales contact?
3. What data must be stored for follow-up?
4. What admin action is required?
5. What future phase could extend it?

## Data integrity rules
- Product pricing and availability must be centrally controlled.
- Order totals must not rely only on frontend calculations.
- Quote requests must preserve the original customer input.
- Use status flows for quotes and orders.

## Required output
Provide:
- Recommended flow.
- Required entities/fields.
- Admin implications.
- Risks and edge cases.
