# PROMPT 102 — Jan 2021: Hosur Factory, First Profit per Scooter (hosur_factory_jan_2021, 13.7 s, Decoding Brands — Ather)

Copy everything below this line into a new chat and attach the VO clip.

---

Build a motion-graphics animation for my video from the attached VO. Everything you need is in this prompt. The ONLY thing you may ask me before building is about images (see "Images"). Don't ask anything else. Build it, check it, and deliver.

## Output
- Full-frame 3840x2160, 29.97 fps (30000/1001), H.264, CRF 18, yuv420p. The art fills the whole frame.
- Design in a 1920x1080 space and render at 2x (Python + pycairo for vector art, numpy/Pillow for compositing, ffmpeg to encode).
- Deliver two files: `hosur_factory_jan_2021_4K_vo_sfx.mp4` (VO + sound effects) and `hosur_factory_jan_2021_4K_sfx.mp4` (sound effects only).
- Length = VO length (~13.7 s).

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
> In January 2021, it started a new factory in Hosur, Tamil Nadu, which would make 1.1 lakh scooters a year. And in that same year, for the first time, Ather earned more on each scooter than they spent to make it.

## Beats
1. **"January 2021" (0.38-1.4 s):** a small italic "January" (Inter Italic, white) sits above four grey rounded tiles reading 2 0 2 1 in big white digits. Tiles randomly flash to Ather scooter photos for a few frames each, then settle on the digits.
2. **"new factory" (2.1-2.7 s):** the tiles drop out; a rounded card opens with a dark Google-Maps-style map, "NEW FACTORY" decoding above it.
3. **"Hosur Tamil Nadu" (3.0-4.1 s):** a red map pin drops on Hosur with a ripple, and a yellow label "Hosur / Tamil Nadu" pops beside it. Then the card drops down out of frame.
4. **"1.1 lakh scooters a year" (4.6-6.8 s):** the scooter grid flashes in and broadens from 4 to 8 columns; a callout box "CAPACITY / 1.1 LAKH / YEAR".
5. **"Ather earned more on each scooter" (9.6-11.2 s):** the grid dims; a callout from one scooter: "CUSTOMER PAYS" with a big pile. No numbers.
6. **"than they spent to make it" (11.2-12.7 s):** a second callout above it: "COST TO MAKE" with a single small bundle. Hold.

## Sound
Fast photo-flash clicks on the tiles, a slide-out whoosh, a pin drop "plink" with a ripple, flash clicks for the grid, decode ticks and a big cash clatter followed by a single small one.

## Images — the only thing you may ask about
Before building, ask me only one thing: whether I'll upload Ather scooter photos for the tile flashes, a dark map screenshot around Hosur, and top-down scooter cut-outs, or you should source them. If I don't reply, source them yourself (official press images and footage first) and say what you used.

## Before delivering
Render half-scale preview stills at each beat and check: text crisp and fully decoded, nothing overlapping or clipped, the composition balanced, figures exactly as in the VO, and every change landing on its word. Fix anything wrong, then render the 4K files, mux both versions and send them to me.
