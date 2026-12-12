# Credits

## The hero film

`public/media/hero-reel.mp4`, `hero-reel-square.mp4` and their two posters are cut from seven stock clips from [Pexels](https://www.pexels.com). Each clip runs for 2.8 seconds, in the order of the seven subject areas.

| # | Subject area on the caption | Clip | Author | From |
| --- | --- | --- | --- | --- |
| 1 | Robotics and automation | [Engineers working on a robot](https://www.pexels.com/video/engineers-working-on-a-robot-9244545/) | [Mikhail Nilov](https://www.pexels.com/@mikhail-nilov) | 3.5 s |
| 2 | Artificial intelligence and machine learning | [Downloading Python packages on terminal screen](https://www.pexels.com/video/downloading-python-packages-on-terminal-screen-35475314/) | [shutterbreak](https://www.pexels.com/@shutterbreak) | 0.4 s |
| 3 | Computer vision | [A robotic rover with cameras and sensors](https://www.pexels.com/video/a-robotic-rover-with-cameras-and-sensors-8566716/) | [Kindel Media](https://www.pexels.com/@kindelmedia) | 0.0 s |
| 4 | Embedded systems and IoT | [Person using soldering iron while repairing circuit board](https://www.pexels.com/video/person-using-soldering-iron-while-repairing-circuit-board-7314033/) | [kaboompics](https://www.pexels.com/@karola-g) | 3.0 s |
| 5 | Autonomous systems | [A robotic rover moving around the school](https://www.pexels.com/video/a-robotic-rover-moving-around-the-school-8566725/) | [Kindel Media](https://www.pexels.com/@kindelmedia) | 5.6 s |
| 6 | Industrial automation | [Industrial robotic arm operating in a laboratory](https://www.pexels.com/video/industrial-robotic-arm-operating-in-a-laboratory-32386519/) | [theonlyabdulla](https://www.pexels.com/@theonlyabdulla) | 0.6 s |
| 7 | Physical AI | [A robot and a chessboard](https://www.pexels.com/video/a-robot-and-a-chessboard-8327795/) | [Pavel Danilyuk](https://www.pexels.com/@pavel-danilyuk) | 4.0 s |

The number in each link is the clip's Pexels id, the name `scripts/build-reel.py` expects for the source file. The script holds the crops and the grade (saturation 0.6, contrast 1.05).

## The photograph in the About section

`public/media/about-lab.jpg` (960 by 1200) and `about-lab-480.jpg` are one stock photograph from Pexels: [Man in goggles sitting and working on computer hardware](https://www.pexels.com/photo/man-in-goggles-sitting-and-working-on-computer-hardware-9242262/) by [Mikhail Nilov](https://www.pexels.com/@mikhail-nilov), from the same series as the film's first clip. It is cropped to 4:5 and given the film's grade:

```sh
ffmpeg -i pexels-photo-9242262.jpeg -vf "crop=1600:2000:0:260,scale=960:-2:flags=lanczos,eq=saturation=0.6:contrast=1.05" -frames:v 1 -q:v 3 about-lab.jpg
```

The source is the 1600 pixel wide download. Use `scale=480:-2` for the small file.

## The licence

The clips and the photograph are used under the [Pexels licence](https://www.pexels.com/license/), read on 12 December 2026. In short:

- Free to use, on websites and for commercial work.
- Attribution is not required. This file gives it anyway.
- They may be modified. Here they are trimmed, cropped and graded.

What the licence does not allow, and what that means for this page:

- **No implied endorsement.** The people and the brands in a clip must not appear to endorse the product. Clip 1 shows two people whose faces can be recognised. Clips 3 and 5 show a delivery rover made by another company, and clip 5 shows a campus sign. The photograph shows two people whose faces can be recognised. The page captions each clip with a subject area and nothing else, and the photograph has no caption. Do not add copy that calls these people Prokits students, or these machines Prokits products.
- Identifiable people must not be shown in a bad light or in a way that is offensive.
- The files must not be sold or redistributed on their own, or used as part of a trademark.

Check the licence page again before launch. Pexels can change its terms, and an author can withdraw a clip or a photograph.
