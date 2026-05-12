# Video Setup Guide

## Current Configuration
The portfolio currently uses FREE CDN videos from Pixabay and Pexels as fallbacks:
- **Pixabay Video**: Abstract Technology Background
- **Pexels Video**: Modern Tech Animation

These are automatically used when the video loads.

---

## How to Add Your Own Local Video

### Step 1: Get a Background Video
Download a video from:
- **Pexels Videos**: https://www.pexels.com/search/videos/
- **Pixabay Videos**: https://pixabay.com/videos/
- **Unsplash Videos**: https://unsplash.com/videos

**Recommended specs:**
- Format: MP4 (for best browser support)
- Duration: 10-30 seconds
- Resolution: 1920x1080 or higher
- File size: < 20MB (compress if needed)

### Step 2: Convert Video (If Needed)
Use **FFmpeg** to optimize:
```bash
ffmpeg -i input.mp4 -c:v libx264 -crf 28 -preset fast -c:a aac -b:a 128k output.mp4
```

### Step 3: Add Video Files
1. Place your video in: `public/videos/`
2. Name it appropriately:
   - Hero background: `hero-bg.mp4`
   - Footer background: `footer-bg.mp4`

### Step 4: Update Components
In **HeroSection.tsx**, update the video source:
```jsx
<source src="/videos/hero-bg.mp4" type="video/mp4" />
```

In **Footer.tsx**, update similarly:
```jsx
<source src="/videos/footer-bg.mp4" type="video/mp4" />
```

---

## Online CDN Videos (Current Setup)
The portfolio uses these free streaming sources:

**Hero & Footer:**
- Primary: `https://cdn.pixabay.com/vimeo/325191565/abstract%20technology-325191565.mp4`
- Fallback: `https://videos.pexels.com/video-files/4325024/4325024-sd_640_360_25fps.mp4`

These automatically stream and work well for production.

---

## Video Performance Tips
- Keep videos under 20MB
- Use H.264 codec (MP4 format)
- Set opacity to 30-40% for Hero, 15-20% for Footer
- Always use `muted` and `autoPlay` attributes
- Provide fallback gradient backgrounds
- Test on mobile connections

---

## Vercel Deployment Notes
- Videos in `public/` folder are automatically served
- Ensure videos are < 25MB for Vercel's limits
- CDN videos stream directly (no size limit)
- Always keep fallback gradients in place
