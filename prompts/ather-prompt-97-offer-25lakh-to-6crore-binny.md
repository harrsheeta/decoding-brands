# PROMPT 97 — ₹25 Lakh Ask → ₹6 Crore Offer (Sachin & Binny) (offer_25lakh_to_6crore_binny, 14.3 s, Decoding Brands — Ather)

Copy everything below this line into a new chat and attach the VO clip.

---

Build a motion-graphics animation for my video from the attached VO. Everything you need is in this prompt. The ONLY thing you may ask me before building is about images (see "Images"). Don't ask anything else. Build it, check it, and deliver.

## Output
- Full-frame 3840x2160, 29.97 fps (30000/1001), H.264, CRF 18, yuv420p. The art fills the whole frame.
- Design in a 1920x1080 space and render at 2x (Python + pycairo for vector art, numpy/Pillow for compositing, ffmpeg to encode).
- Deliver two files: `offer_25lakh_to_6crore_binny_4K_vo_sfx.mp4` (VO + sound effects) and `offer_25lakh_to_6crore_binny_4K_sfx.mp4` (sound effects only).
- Length = VO length (~14.3 s).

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
> …they went to ask for just 25 lakh rupees… and they came back with an offer that was almost 25 times bigger. Sachin even bought his Flipkart co-founder Binny Bansal along… in about 15 days the round was closed, and Ather was saved.

## Beats
1. **Circle (0.1-0.7 s):** a dark-green circle made of a fine dot pattern grows in at centre over a soft radial dark background.
2. **"ask" (~0.95-1.3 s):** "₹25,00,000" decodes in the circle (Indian digit grouping), with "ORIGINAL ASK" small below.
3. **"25 times bigger" (4.45-5.95 s):** the circle grows; the counter rolls up to "₹6,00,00,000" and the label becomes "OFFER".
4. **"Sachin" (~7.5 s):** cut to a full-frame black-and-white photo of Sachin and Binny Bansal. A thin cyan-white box frames Sachin's face and his face turns colour inside it; "SACHIN BANSAL / CO-FOUNDER, FLIPKART" decodes to the right.
5. **"Binny Bansal" (~9.1 s):** the box glides to Binny, same treatment: "BINNY BANSAL / CO-FOUNDER, FLIPKART".
6. **"round was closed" (~10.25 s):** cut to full-frame Ather scooter footage.
7. **"Ather was saved" (12.35-13.0 s):** the footage shrinks into a rectangle on the right, the circle with "₹6,00,00,000" returns on the left, joined by a thin line. Hold.

## Sound
A soft swell for the circle, decode ticks, a fast counter roll ending in a hit, camera-shutter clicks with each face box, a whoosh into the footage and a warm resolve on "saved".

## Images — the only thing you may ask about
Before building, ask me only one thing: whether I'll upload a photo of Sachin and Binny Bansal together and a clip of Ather scooter footage, or you should source them. If I don't reply, source them yourself (official press images and footage first) and say what you used.

## Before delivering
Render half-scale preview stills at each beat and check: text crisp and fully decoded, nothing overlapping or clipped, the composition balanced, figures exactly as in the VO, and every change landing on its word. Fix anything wrong, then render the 4K files, mux both versions and send them to me.
