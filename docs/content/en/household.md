---
title: Household and pets
description: Waste bins, the mailbox, thirsty plants, washing machines, pets, robot mowers, sprinklers and pools in the 3D view.
---

Furniture from the garden and household packs turns everyday things into small live signals.

## Waste bins

Waste bins (garden pack, four colours, 120 and 240 l) take a *Pickup date (sensor)*, for example from Waste Collection Schedule. The sensor can report days as a number (`0` = today), a `daysTo` attribute, `today`/`tomorrow` (also `heute`/`morgen`/`übermorgen`), a date such as `2026-12-24` or `24.12.2026`, or text such as `in 3 days` / `in 3 Tagen`. The day before and on the day, the bin glows and shows its pin. The *Today* card lists the bins due today or tomorrow.

## Mailbox

Pick the *Post sensor* (for example a contact on the flap). The mailbox glows for `on`, or for the text states `post`, `mail`, `yes`, `ja`, `true`, `voll`, `full` or `detected` (case-insensitive).

## Plants

Set *Soil moisture (sensor)* and *Thirsty below (%)*. A numeric state is read as a percentage; below the threshold the plant glows. A binary sensor also works: `on` means thirsty, `off` means not thirsty.

## Washer, dryer, dishwasher

When the device has a remaining-time sensor in Home Assistant, its pin says "25 min left".

## Pets

Pets (the pets pack: cat, dog, rabbit) walk around their room, round the furniture, with breaks in between. With a **Room sensor** (Bermuda, ESPresense) a pet roams the room it really is in.

## Garden

- **Robot mowers:** a mower or dock from *Garden 2* linked to a `lawn_mower` mows lanes over its lawn while it mows.
- **Sprinklers, pools and ponds:** pools, ponds and beds show water temperature and pump on their pin.
- **Gardens linked to their area:** an outdoor area linked to a Home Assistant area brings its devices into the [Outside panel](outside.md#the-outside-panel).

## Cleaning and the fuse box

- *🧹 Clean* per room.
- The fuse box's circuits per room.
- Robot vacuums are covered under [Live features](live.md#robot-vacuum-on-the-plan).

## People

People are shown in their rooms through [Presence](devices.md#presence-people-in-their-rooms). With *People and cameras as part of the room* in the [settings](outside.md), their markers and those of the cameras shrink with the room, and people keep clear of the furniture and hide behind walls. What a camera detects right now keeps its full size.

## Next

[Announcements →](announcements.md)
