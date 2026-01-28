# Demo Videos

This folder contains demo videos for EduHub.

## Certificate Demo Video

**File:** `certificate-demo.mp4`
**Duration:** 2 minutes
**Description:** Overview of how the certificate program works at EduHub

### To Generate the Demo Video

You can generate a sample MP4 video using FFmpeg with the following command:

```bash
ffmpeg -f lavfi -i color=c=blue:s=1920x1080:d=120 -f lavfi -i sine=f=1000:d=120 -pix_fmt yuv420p certificate-demo.mp4
```

Or using a more realistic approach with text overlay:

```bash
ffmpeg -f lavfi -i color=c=#667eea:s=1920x1080:d=120 -vf "drawtext=fontfile=Arial.ttf:text='EduHub Certificate Program':fontsize=80:fontcolor=white:x=(w-text_w)/2:y=(h-text_h)/2" -f lavfi -i sine=f=1000:d=120 -pix_fmt yuv420p certificate-demo.mp4
```

### Alternative: Canvas-based Video

If FFmpeg is not available, the video player will fall back to showing the placeholder gradient with play icon and text.
