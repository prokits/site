# Cuts the hero film from its seven source clips (CREDITS.md): 2.8 s of each at 25 fps, one grade, in
# two shapes: the whole 16:9 frame, and a 3:4 crop for phones and portrait tablets. Writes a JPEG poster
# from the first frame of each. Needs ffmpeg.
# Then run scripts/optimise-media.sh: it encodes the AV1 versions and turns the posters into WebP.
#   python3 scripts/build-reel.py <folder holding the sources as <id>.mp4> [out folder, default public/media]
# To re-cut: change a clip's id, its in-point (start, seconds), its exposure (the headline and the menu
# stand on the film in white, so gamma brings a bright clip down to sit with the dark ones and white caps
# its brightest parts; 1 leaves either alone; the terminal's cap is low because its own words sit under ours)
# or the tall cut's crop offset (x, in pixels of the 1920 by 1080 frame; a phone shows the middle 500).
# Keep seven clips of SEG seconds, or change SEGMENT in src/sections/HeroReel.tsx to match.
import subprocess, sys

CLIPS = [  # in the order of the brief's seven subject areas
    {'id': '9244545', 'start': 3.5, 'gamma': 1.1, 'white': 0.78, 'x': 235},  # Robotics and automation
    {'id': '35475314', 'start': 0.4, 'gamma': 0.6, 'white': 0.54, 'x': 45},  # Artificial intelligence and machine learning
    {'id': '8566716', 'start': 0.0, 'gamma': 0.76, 'white': 0.63, 'x': 705},  # Computer vision
    {'id': '7314033', 'start': 3.0, 'gamma': 0.7, 'white': 0.7, 'x': 475},  # Embedded systems and IoT
    {'id': '8566725', 'start': 5.6, 'gamma': 0.78, 'white': 0.66, 'x': 555},  # Autonomous systems
    {'id': '32386519', 'start': 0.6, 'gamma': 0.7, 'white': 0.76, 'x': 795},  # Industrial automation
    {'id': '8327795', 'start': 4.0, 'gamma': 0.95, 'white': 0.74, 'x': 465},  # Physical AI
]
SEG, FPS = 2.8, 25
N = round(SEG * FPS)  # frames a clip; also the keyframe interval, so every cut starts on a keyframe
GRADE = 'eq=saturation=0.6:contrast=1.05'
FRAME = 'scale=1920:1080:force_original_aspect_ratio=increase:flags=lanczos,crop=1920:1080'
CUTS = {  # name: (scale and crop, crf)
    'hero-reel': (lambda c: FRAME, 24),
    'hero-reel-tall': (lambda c: f"{FRAME},crop=810:1080:{c['x']}:0", 25),
}

src = sys.argv[1]
out = sys.argv[2] if len(sys.argv) > 2 else 'public/media'
for name, (geo, crf) in CUTS.items():
    ins, parts = [], []
    for k, c in enumerate(CLIPS):
        ins += ['-ss', str(c['start']), '-t', str(SEG + 0.4), '-i', f"{src}/{c['id']}.mp4"]
        parts.append(f"[{k}:v]fps={FPS},{geo(c)},{GRADE}:gamma={c['gamma']},colorlevels=romax={c['white']}:gomax={c['white']}:bomax={c['white']},setsar=1,trim=end_frame={N},setpts=PTS-STARTPTS,format=yuv420p[v{k}]")
    graph = ';'.join(parts) + ';' + ''.join(f'[v{k}]' for k in range(len(CLIPS))) + f'concat=n={len(CLIPS)}:v=1:a=0[o]'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', *ins, '-filter_complex', graph, '-map', '[o]', '-an',
                    '-c:v', 'libx264', '-profile:v', 'high', '-preset', 'slow', '-crf', str(crf), '-pix_fmt', 'yuv420p',
                    '-r', str(FPS), '-g', str(N), '-keyint_min', str(N), '-sc_threshold', '0',
                    '-movflags', '+faststart', f'{out}/{name}.mp4'], check=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{out}/{name}.mp4', '-frames:v', '1', '-q:v', '3',
                    '-update', '1', f'{out}/{name}.jpg'], check=True)
    print(f'{out}/{name}.mp4 and .jpg')
