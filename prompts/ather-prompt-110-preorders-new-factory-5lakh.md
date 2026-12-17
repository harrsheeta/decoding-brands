# PROMPT 110 — 1.8 Lakh Pre-orders → New Factory (preorders_new_factory_5lakh, 23.4 s, Decoding Brands — Ather)

Copy everything below this line into a new chat and attach the VO clip.

---

Build a motion-graphics animation for my video from the attached VO. Everything you need is in this prompt. The ONLY thing you may ask me before building is about images (see "Images"). Don't ask anything else. Build it, check it, and deliver.

## Output
- Full-frame 3840x2160, 29.97 fps (30000/1001), H.264, CRF 18, yuv420p. The art fills the whole frame.
- Design in a 1920x1080 space and render at 2x (Python + pycairo for vector art, numpy/Pillow for compositing, ffmpeg to encode).
- Deliver two files: `preorders_new_factory_5lakh_4K_vo_sfx.mp4` (VO + sound effects) and `preorders_new_factory_5lakh_4K_sfx.mp4` (sound effects only).
- Length = VO length (~23.4 s).

## Show look: "Decoding Brands" Ather episode, dark economics style
Ignore any saved themes from other episodes; follow ONLY this look.
- **Background:** near-black #070707. A grey dot grid sits just above it: dots of 2.1 px radius every 26 px, colour #9E9E9E, strongest in the top-left and bottom-right corners (about 40% opacity) and fading to nothing by about 70% of the way across the diagonal. Every box is filled pitch black, so the dots never show inside a box.
- **Type:** Tanker (free, Indian Type Foundry) in caps, tracked about +0.12 em, off-white #EDEDED. Tanker has no ₹, so set the ₹ in DejaVu Sans Bold. Labels ~33 px, dates ~30 px, big figures 54-90 px.
- **Text reveals:** every label "decodes": characters cycle through random A-Z 0-9 # % & $ and lock in left to right over ~0.5 s. Use the final string's width for layout so nothing jitters.
- **Callouts:** a small white dot with a thin ring pops on the subject. A 1.3 px line runs out at 45 degrees, then straight across, and ends in a dot on the left-middle of a box. The box (1.2 px #CCCCCC stroke, black fill) draws on from that point, up and down at once, in ~0.45 s. Top-left inside the box: a small number ("01"), a 30 px underline, then the label. The figure sits bottom-centre.
- **Money:** isometric stacks of bright-green ₹ bundles (top face light green, darker side faces, a pale paper strap, faint horizontal edge lines). A pile builds one bundle at a time (~30 ms each), then a thin white outline traces it.
- **Scooters:** top-down Ather scooter sprites in four colours (white, beige, black, red), in cells of 74x128 px inside a thin-stroke rectangle. Cells "flash in": each one appears at a random time with a quick white flash.
- **Logo:** the ATHER wordmark in white on a black disc (~180 px radius) with a soft light-grey drop shadow, or the small Ather "A" mark in a white circle with ATHER decoding in below it.
- **Timeline:** a thin white line near the bottom (y ~ 840-900) with a glowing white head dot that runs along it. Stops get a date label below; a vertical connector rises to a black card above the stop. The camera pans along the line between stops.
- **Accents:** bottle green #006A4E for gains, red #DB2924 for losses and bad news.
- **Motion:** ease-in-out cubic for camera moves, ease-out cubic for lines and boxes, a small back-ease overshoot on pops. The camera pans; it never zooms unless the beats say so.

## VO and timing
Transcribe the attached VO with word timestamps (faster-whisper "small"; if PyAV throws an error, convert to 16 kHz mono WAV first). Use the real timestamps: every visual change lands on its word. The times below come from the original edit, so treat them as a guide.

Expected transcript:
> From July to September of 2026, Ather got 1.8 lakh pre-orders. But its factory in Hosur could only make about 35,000 scooters a month. So for every month, Ather was getting about 25,000 more orders than it could make. So today, Ather is building its biggest factory yet in Maharashtra. And the first phase of this factory alone is capable to make more than 5 lakh scooters per year.

## Beats
1. **"July to September of 2026" (0.5-2.3 s):** the timeline runs from a JUL 2026 stop to SEP 2026.
2. **"1.8 lakh pre-orders" (3.1-4.9 s):** a 12-column x 5-row scooter grid flashes in above; a box "PRE-ORDERS / JUL - SEP 2026 / 1.8 LAKH".
3. **"factory in Hosur… 35,000 scooters a month" (5.6-8.9 s):** a bracket spans the first 7 columns (35 of 60); a box "HOSUR FACTORY / 35,000 / MONTH". An "EVERY MONTH" header appears on "for every month" (~9.7 s).
4. **"25,000 more orders" (11.2-13.1 s):** the other 5 columns turn red one by one, with a red "EXTRA" bracket; a box "EXTRA ORDERS / MORE THAN IT COULD MAKE / 25,000 / MONTH" in red.
5. **"biggest factory yet in Maharashtra" (15.8-17.6 s):** the camera pans right to the dark India map; Maharashtra lights up bottle green, a pin lands, and a label "BIGGEST FACTORY" decodes.
6. **"first phase… more than 5 lakh scooters per year" (18-22.6 s):** a grid (new factory) with a box "FIRST PHASE" whose figure decodes to "5 LAKH+ / SCOOTERS / YEAR". Hold.
All figures come from the VO: 1.8 lakh / 3 months = 60,000 a month = 35,000 made + 25,000 extra (grid of 60 = 35 + 25).

## Sound
A running timeline tone, flash clicks, decode ticks, a bracket click, a run of negative blips as columns turn red, a whoosh to the map, a pin drop, and a big final hit.

## Images — the only thing you may ask about
Before building, ask me only one thing: whether I'll upload top-down scooter cut-outs and India_States.svg, or you should source them. If I don't reply, source them yourself (official press images and footage first) and say what you used.

## Before delivering
Render half-scale preview stills at each beat and check: text crisp and fully decoded, nothing overlapping or clipped, the composition balanced, figures exactly as in the VO, and every change landing on its word. Fix anything wrong, then render the 4K files, mux both versions and send them to me.
