# PROMPT 92 — Scooter Economics Grid: ₹10 Lakh → ₹10,000 (economics_grid_10lakh, 19.6 s, Decoding Brands — Ather)

Copy everything below this line into a new chat and attach the VO clip.

---

Build a motion-graphics animation for my video from the attached VO. Everything you need is in this prompt. The ONLY thing you may ask me before building is about images (see "Images"). Don't ask anything else. Build it, check it, and deliver.

## Output
- Full-frame 3840x2160, 29.97 fps (30000/1001), H.264, CRF 18, yuv420p. The art fills the whole frame.
- Design in a 1920x1080 space and render at 2x (Python + pycairo for vector art, numpy/Pillow for compositing, ffmpeg to encode).
- Deliver two files: `economics_grid_10lakh_4K_vo_sfx.mp4` (VO + sound effects) and `economics_grid_10lakh_4K_sfx.mp4` (sound effects only).
- Length = VO length (~19.6 s).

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
> Now if that company makes 1000 scooters in that year, each scooter has to carry 10 lakh rupees of that cost. But if the same company makes 1 lakh scooters, each one carries just about 10,000 rupees. Only the number of scooters has changed, but the entire economics have changed.

## Beats
1. **Logo (0.05 s):** the small Ather mark pops in a white circle with ATHER decoding below it. A line draws right from it (0.55-1.45 s) while the camera pans with it.
2. **Rectangle + grid (1.3-2.7 s):** the line ends in a thin-stroke rectangle that draws on and blinks once; a 4x6 grid of top-view scooters flashes in cell by cell.
3. **"each scooter has to carry" (~2.9 s):** every scooter dims except one; the camera eases right. A callout runs from that scooter to a box "01 / COST PER SCOOTER"; a big green bundle pile builds and "₹10 LAKH" decodes on "10 lakh" (~4.0 s). The callout fades at ~5.8 s.
4. **"1 lakh scooters" (~7.1 s):** the rectangle broadens from 4 to 6 columns; the new columns flash in.
5. **"each one carries" (~9.5 s):** a second scooter (bottom-right) gets a callout "02 / PER SCOOTER NOW". Its pile appears big, then shrinks to a single small bundle as "₹10,000" decodes on "10,000" (~11.0 s).
6. **"number of scooters has changed" (~14.7 s):** the rectangle's border turns dashed and flickers.
7. **"entire economics have changed" (~16.3 s):** the grid slides left; a connector branches into two stacked cards: "01 / 1,000 SCOOTERS / ₹10 LAKH" (big pile) and "02 / 1 LAKH SCOOTERS / ₹10,000" (one bundle). Hold.

## Sound
A soft blip on the logo, a line-draw swish, a fast scatter of flash clicks as the scooters appear, decode ticks on every label, a cash-stack clatter as piles build and a reverse clatter as a pile shrinks, a glitch buzz on the dashed flicker, and two card thuds at the end.

## Images — the only thing you may ask about
Before building, ask me only one thing: whether I'll upload top-down cut-outs of Ather scooters in white, beige, black and red, and the Ather "A" mark, or you should source them. If I don't reply, source them yourself (official press images and footage first) and say what you used.

## Before delivering
Render half-scale preview stills at each beat and check: text crisp and fully decoded, nothing overlapping or clipped, the composition balanced, figures exactly as in the VO, and every change landing on its word. Fix anything wrong, then render the 4K files, mux both versions and send them to me.
