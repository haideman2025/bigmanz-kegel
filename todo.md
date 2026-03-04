# Image Replacement - Eliminate CDN Dependencies

## Files with CDN images to replace:
- [ ] ExerciseGuide.tsx - 11 exercise images
- [ ] ExerciseContext.tsx - 11 exercise images (program thumbnails)
- [ ] Home.tsx - 4 images (hero bg, 3 pillar images)
- [ ] Programs.tsx - 9 images (program thumbnails)
- [ ] useAudioPlayer.ts - 3 audio files → Web Audio API

## Strategy:
- Create inline SVG illustration components for all exercise types
- Replace all <img src={CDN}> with <SVGComponent />
- For hero/pillar: CSS gradients + SVG icons
- For audio: Web Audio API synthesis (no external files)
