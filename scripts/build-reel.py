# Cuts the hero film from its seven source clips (CREDITS.md): 2.8 s of each at 25 fps, one grade,
# a wide crop and a square crop, and a JPEG poster from the first frame of each cut. Needs ffmpeg.
# Then run scripts/optimise-media.sh: it encodes the AV1 versions and turns the posters into WebP.
#   python3 scripts/build-reel.py <folder holding the sources as <id>.mp4> [out folder, default public/media]
# To re-cut: change a clip's id, its in-point (start, seconds) or its crop offset (y for the wide cut,
# x for the square one, in pixels of the scaled frame). Keep seven clips of SEG seconds, or change
# SEGMENT and SUBJECTS in src/sections/HeroReel.tsx to match.
import subprocess, sys

CLIPS = [  # in the order of the brief's seven subject areas
    {'id': '9244545',  'start': 3.5, 'y': 20,  'x': 250},  # Robotics and automation
    {'id': '35475314', 'start': 0.4, 'y': 140, 'x': 100},  # Artificial intelligence and machine learning
    {'id': '8566716',  'start': 0.0, 'y': 50,  'x': 300},  # Computer vision
    {'id': '7314033',  'start': 3.0, 'y': 70,  'x': 300},  # Embedded systems and IoT
    {'id': '8566725',  'start': 5.6, 'y': 190, 'x': 420},  # Autonomous systems
    {'id': '32386519', 'start': 0.6, 'y': 90,  'x': 560},  # Industrial automation
    {'id': '8327795',  'start': 4.0, 'y': 120, 'x': 380},  # Physical AI
]
SEG, FPS = 2.8, 25
N = round(SEG * FPS)  # frames a clip; also the keyframe interval, so every cut starts on a keyframe
GRADE = 'eq=saturation=0.6:contrast=1.05'
CUTS = {  # name: (scale and crop, crf)
    'hero-reel': (lambda c: f"scale=1920:-2,crop=1920:800:0:{c['y']}", 23),
    'hero-reel-square': (lambda c: f"scale=-2:1080,crop=1080:1080:{c['x']}:0", 25),
}

src = sys.argv[1]
out = sys.argv[2] if len(sys.argv) > 2 else 'public/media'
for name, (geo, crf) in CUTS.items():
    ins, parts = [], []
    for k, c in enumerate(CLIPS):
        ins += ['-ss', str(c['start']), '-t', str(SEG + 0.4), '-i', f"{src}/{c['id']}.mp4"]
        parts.append(f"[{k}:v]fps={FPS},{geo(c)},{GRADE},setsar=1,trim=end_frame={N},setpts=PTS-STARTPTS,format=yuv420p[v{k}]")
    graph = ';'.join(parts) + ';' + ''.join(f'[v{k}]' for k in range(len(CLIPS))) + f'concat=n={len(CLIPS)}:v=1:a=0[o]'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', *ins, '-filter_complex', graph, '-map', '[o]', '-an',
                    '-c:v', 'libx264', '-profile:v', 'high', '-preset', 'slow', '-crf', str(crf), '-pix_fmt', 'yuv420p',
                    '-r', str(FPS), '-g', str(N), '-keyint_min', str(N), '-sc_threshold', '0',
                    '-movflags', '+faststart', f'{out}/{name}.mp4'], check=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{out}/{name}.mp4', '-frames:v', '1', '-q:v', '3',
                    '-update', '1', f'{out}/{name}.jpg'], check=True)
    print(f'{out}/{name}.mp4 and .jpg')
