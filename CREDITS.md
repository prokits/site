# Credits

## The hero film

`public/media/hero-reel.mp4`, `hero-reel-tall.mp4` and their two posters are cut from seven stock clips from [Pexels](https://www.pexels.com). Each clip runs for 2.8 seconds, in the order of the seven subject areas.

| # | Subject area on the caption | Clip | Author | From |
| --- | --- | --- | --- | --- |
| 1 | Robotics and automation | [Engineers working on a robot](https://www.pexels.com/video/engineers-working-on-a-robot-9244545/) | [Mikhail Nilov](https://www.pexels.com/@mikhail-nilov) | 3.5 s |
| 2 | Artificial intelligence and machine learning | [Downloading Python packages on terminal screen](https://www.pexels.com/video/downloading-python-packages-on-terminal-screen-35475314/) | [shutterbreak](https://www.pexels.com/@shutterbreak) | 0.4 s |
| 3 | Computer vision | [A robotic rover with cameras and sensors](https://www.pexels.com/video/a-robotic-rover-with-cameras-and-sensors-8566716/) | [Kindel Media](https://www.pexels.com/@kindelmedia) | 0.0 s |
| 4 | Embedded systems and IoT | [Person using soldering iron while repairing circuit board](https://www.pexels.com/video/person-using-soldering-iron-while-repairing-circuit-board-7314033/) | [kaboompics](https://www.pexels.com/@karola-g) | 3.0 s |
| 5 | Autonomous systems | [A robotic rover moving around the school](https://www.pexels.com/video/a-robotic-rover-moving-around-the-school-8566725/) | [Kindel Media](https://www.pexels.com/@kindelmedia) | 5.6 s |
| 6 | Industrial automation | [Industrial robotic arm operating in a laboratory](https://www.pexels.com/video/industrial-robotic-arm-operating-in-a-laboratory-32386519/) | [theonlyabdulla](https://www.pexels.com/@theonlyabdulla) | 0.6 s |
| 7 | Physical AI | [A robot and a chessboard](https://www.pexels.com/video/a-robot-and-a-chessboard-8327795/) | [Pavel Danilyuk](https://www.pexels.com/@pavel-danilyuk) | 4.0 s |

The number in each link is the clip's Pexels id, the name `scripts/build-reel.py` expects for the source file. The script holds the crops and the grade (saturation 0.6, contrast 1.05, and an exposure for each clip that brings the bright ones down).

The `-av1.mp4` versions use the same footage. The posters are the first frame of each cut, served as WebP (`hero-reel.webp` and its 1200px copy, `hero-reel-tall.webp` and its 540px copy).

## The photographs on Home, Hardware, Academy, Platform, About and Careers

All are stock photographs from Pexels, given the film's grade (saturation 0.6, contrast 1.05) and saved in `public/media/` as WebP, with smaller copies named by width (`scripts/optimise-media.sh` writes them). The number at the end of each link is the photograph's Pexels id. Home reuses the four hardware photos, `ac-projects` and `ac-bootcamps`. The hardware menu uses the same four equipment shots. The pages' share images are drawn from these photographs, the article covers and the shop's pictures, relit in red and white, and some of them mirrored (`src/share/cards.ts` says which). Two more pictures are only on share images. `share/arm.webp`, on Home's, is the arm of `tile-hardware.webp` cut out by hand and brightened by a quarter. `share/platform-window.webp`, on the Platform's, is a screenshot of the session window on the site's own Platform page.

| File | Where | Photograph | Author | Changes |
| --- | --- | --- | --- | --- |
| `hw-hero.webp` | Hardware, hero | [A robotic device](https://www.pexels.com/photo/a-robotic-device-8439004/) | [Pavel Danilyuk](https://www.pexels.com/@pavel-danilyuk) | mirrored, right edge cropped, darkened (gamma 0.5) |
| `hw-arms.webp`, `tile-hardware.webp` | Hardware, product lines; the Hardware tile on the other pages | [Robot on a black background](https://www.pexels.com/photo/robot-on-a-black-background-8438865/) | [Pavel Danilyuk](https://www.pexels.com/@pavel-danilyuk) | the maker's wordmark on the arm retouched out; cropped to 4:3 and 16:9 |
| `hw-kits.webp` | Hardware, product lines | [Close up of woman using a tool](https://www.pexels.com/photo/close-up-of-woman-using-a-tool-7859760/) | [aedrian](https://www.pexels.com/@aedrian) | cropped to 4:3 |
| `hw-edge.webp` | Hardware, product lines | [Microcontroller and tools on dark surface](https://www.pexels.com/photo/microcontroller-and-tools-on-dark-surface-35652456/) | [tanhatamannasyed](https://www.pexels.com/@tanhatamannasyed) | cropped to 4:3 |
| `hw-lab.webp` | Hardware, product lines; Careers, first screen | [Electronics lab with oscilloscopes on desks](https://www.pexels.com/photo/electronics-lab-with-oscilloscopes-on-desks-34007243/) | [khezez](https://www.pexels.com/@khezez) | whole frame |
| `hw-band.webp` | Hardware, the lab band; About, first screen | [Mechanical engineer soldering in workshop](https://www.pexels.com/photo/mechanical-engineer-soldering-in-workshop-3912983/) | [ThisIsEngineering](https://www.pexels.com/@thisisengineering) | whole frame |
| `ac-hero.webp` | The presentation's share image; not on a page at present (the Academy's first screen until the redesign) | [A group of people assembling a robot](https://www.pexels.com/photo/a-group-of-people-assembling-a-robot-9242833/) | [Mikhail Nilov](https://www.pexels.com/@mikhail-nilov) | whole frame |
| `ac-workshops.webp` | Academy, programmes; Home, the Academy section | [Man and woman testing a motherboard](https://www.pexels.com/photo/man-and-woman-testing-a-motherboard-9242807/) | [Mikhail Nilov](https://www.pexels.com/@mikhail-nilov) | whole frame |
| `ac-faculty.webp` | Academy, programmes; Home, the Academy section | [Business meeting presentation in modern office](https://www.pexels.com/photo/business-meeting-presentation-in-modern-office-34221175/) | [Luis Sevilla](https://www.pexels.com/@luis-sevilla-252657) | the website on the wall screen and the screen maker's name blurred, the laptop makers' marks retouched out |
| `ac-bootcamps.webp` | Academy, programmes; Home, the Academy section | [Engineers in workshop](https://www.pexels.com/photo/engineers-in-workshop-3862627/) | [ThisIsEngineering](https://www.pexels.com/@thisisengineering) | the words and the two logos on one shirt and lanyard blurred |
| `ac-semester.webp` | Academy, programmes; Home, the Academy section | [Students during lecture](https://www.pexels.com/photo/students-during-lecture-8199151/) | [Yan Krukov](https://www.pexels.com/@yankrukov) | whole frame |
| `ac-projects.webp` | Academy, first screen and programmes; Home, the Academy section | [Woman in black shirt wearing protective goggles holding black and green screw driver](https://www.pexels.com/photo/woman-in-black-shirt-wearing-protective-goggles-holding-black-and-green-screw-driver-9242845/) | [Mikhail Nilov](https://www.pexels.com/@mikhail-nilov) | whole frame |
| `tile-academy.webp` | The Academy tile on the other pages | [Workers with a machine](https://www.pexels.com/photo/workers-with-a-machine-9242822/) | [Mikhail Nilov](https://www.pexels.com/@mikhail-nilov) | cropped to 16:9 |
| `pf-monitoring.webp` | Not on a page at present (the Platform's first collage until the redesign) | [Scientists testing a device](https://www.pexels.com/photo/scientists-testing-a-device-8438992/) | [Pavel Danilyuk](https://www.pexels.com/@pavel-danilyuk) | whole frame |
| `pf-lab.webp` | Not on a page at present (the Platform's first collage until the redesign) | [Diverse group learning programming in computer lab](https://www.pexels.com/photo/diverse-group-learning-programming-in-computer-lab-30879378/) | [Kenneth Chiamaka Ejiofor](https://www.pexels.com/@kenneth-chiamaka-ejiofor-2149965804) | whole frame |
| `pf-dashboards.webp` | Not on a page at present (the Platform's first collage until the redesign) | [Woman holding folder](https://www.pexels.com/photo/woman-holding-folder-8559933/) | [Timur Weber](https://www.pexels.com/@timur-weber) | whole frame |
| `pf-assessment.webp` | Not on a page at present (the Platform's first collage until the redesign) | [A person holding a motherboard](https://www.pexels.com/photo/a-person-holding-a-motherboard-9242893/) | [Mikhail Nilov](https://www.pexels.com/@mikhail-nilov) | whole frame |
| `pf-learning.webp` | Not on a page at present (the Platform's first collage until the redesign) | [Educator working on laptop in classroom environment](https://www.pexels.com/photo/educator-working-on-laptop-in-classroom-environment-39190907/) | [silverkblack](https://www.pexels.com/@silverkblack) | whole frame |

Authors are named as their Pexels profile address gives them. Check each name on its page before printing it anywhere else.

## The article covers

All three are stock photographs from Pexels, each saved in `public/media/articles/` as a 1920 by 960 JPEG. The JPEG goes into the article's share image and its JSON-LD; the pages load the WebP copies beside it, at 1920, 960 and 640 wide, which `scripts/optimise-media.sh` writes. Each is cropped to 2:1 with its subject near the centre, since the index cuts its 3:2 and 16:10 frames from the centre of these files, and given the film's grade (saturation 0.6, contrast 1.05):

```sh
ffmpeg -i <source> -vf "crop=<w>:<h>:<x>:<y>,scale=1920:960:flags=lanczos,eq=saturation=0.6:contrast=1.05" -frames:v 1 -q:v 3 <slug>-cover.jpg
```

Then run `sh scripts/optimise-media.sh` for the WebP copies. The crop in each row is in pixels of the original download. The number at the end of each link is the photograph's Pexels id.

| File | Article | Photograph | Author | Changes |
| --- | --- | --- | --- | --- |
| `uart-vs-spi-cover.jpg` | UART vs SPI: choosing a serial bus for a robot | [Close-up photo of person working on a motherboard](https://www.pexels.com/photo/close-up-photo-of-person-working-on-a-motherboard-9242891/) | [Mikhail Nilov](https://www.pexels.com/@mikhail-nilov) | cropped to 2:1, `crop=3400:1700:300:300` of the 4000 by 2667 original |
| `quadrature-encoders-cover.jpg` | How a quadrature encoder tells a motor's direction | [Close-up photo of an industrial machine](https://www.pexels.com/photo/close-up-photo-of-an-industrial-machine-9242912/) | [Mikhail Nilov](https://www.pexels.com/@mikhail-nilov) | cropped to 2:1, `crop=2666:1333:1334:1000` of the 4000 by 2667 original |
| `pid-position-loop-cover.jpg` | Tuning a PID position loop, one term at a time | [Close-up shot of a robotic device](https://www.pexels.com/photo/close-up-shot-of-a-robotic-device-8439084/) | [Pavel Danilyuk](https://www.pexels.com/@pavel-danilyuk) | cropped to 2:1, `crop=5192:2596:0:0` of the 5192 by 3466 original |

## The presentation's photographs

The photographs in `public/media/deck/` come from [Wikimedia Commons](https://commons.wikimedia.org). Unlike the Pexels files above, they are used under Creative Commons licences. Each was cropped and given the film's grade (saturation 0.6, contrast 1.05), then saved as WebP at quality 82, 2400 pixels wide at most. Each has a smaller copy, 1000 pixels wide for the cover and 1200 for the rest. The crop in each row is in pixels of the original file. Where a maker's logo, a label or printed text could be read, it was blurred or painted out. The `ui-` files in that folder are screenshots, not photographs, and are not listed here.

| File | Where | Photograph | Author | Licence | Changes |
| --- | --- | --- | --- | --- | --- |
| `cover.webp`, `cover-1000.webp` | Presentation, cover (slide 01) | [2013 Roboon India 15](https://commons.wikimedia.org/wiki/File:2013_Roboon_India_15.JPG) | [Jayeshjain88](https://commons.wikimedia.org/wiki/User:Jayeshjain88) | CC BY-SA 3.0 | cropped to 4:5, `crop=2130:2662:1870:330` of the 4000 by 3000 original, scaled to 2000 by 2500; the crop leaves out both students' faces; no retouching |
| `school.webp`, `school-1200.webp` | Presentation, schools (slide 13) | [Students at a school in Bangalore, India learning to code on Progate](https://commons.wikimedia.org/wiki/File:Students_at_a_school_in_Bangalore,_India_learning_to_code_on_Progate.jpg) | [Nayakyashraj](https://commons.wikimedia.org/wiki/User:Nayakyashraj) | CC BY-SA 4.0 | cropped to 3:2, `crop=3752:2501:2248:703` of the 6000 by 3752 original, scaled to 2400 by 1600; the crop leaves out two students seen in profile; painted out: the computer maker's logos on two monitors and a computer case, and two stickers on the case |
| `college.webp`, `college-1200.webp` | Presentation, colleges (slide 13) | [2013 Roboon India 8](https://commons.wikimedia.org/wiki/File:2013_Roboon_India_8.JPG) | [Jayeshjain88](https://commons.wikimedia.org/wiki/User:Jayeshjain88) | CC BY-SA 3.0 | cropped to 3:2, `crop=3075:2050:500:950` of the 4000 by 3000 original, scaled to 2400 by 1600; the crop leaves out handwriting on the wall; blurred: the labels on two rivet guns and an air compressor |
| `workshop.webp`, `workshop-1200.webp` | Presentation, the Academy card (slide 08) | [2013 Roboon India 10](https://commons.wikimedia.org/wiki/File:2013_Roboon_India_10.JPG) | [Jayeshjain88](https://commons.wikimedia.org/wiki/User:Jayeshjain88) | CC BY-SA 3.0 | cropped to 3:2, `crop=3000:2000:0:1800` of the 3000 by 4000 original, scaled to 2400 by 1600; the crop leaves out the three students' faces; no retouching |
| `idle-lab.webp`, `idle-lab-1200.webp` | Presentation, the idle lab (slide 05) | [Computer Laboratory](https://commons.wikimedia.org/wiki/File:Computer_Laboratory.jpg) | [Kiruthikapalani](https://commons.wikimedia.org/wiki/User:Kiruthikapalani) | CC BY-SA 4.0 | cropped to 3:2, `crop=4080:2720:0:240` of the 4080 by 3060 original, scaled to 2400 by 1600; blurred: the computer maker's logos on four computer cases and three monitors |
| `hands.webp`, `hands-1200.webp` | Presentation, faculty training (slide 11) | [Soldering process (1)](https://commons.wikimedia.org/wiki/File:Soldering_process_%281%29.jpg) | [Mrshaxas](https://commons.wikimedia.org/wiki/User:Mrshaxas) | CC BY-SA 4.0 | cropped to 3:2, `crop=3150:2100:400:250` of the 4080 by 3060 original, scaled to 2400 by 1600; the crop leaves out a phone screen; no retouching |

Authors are named as the licence on each file's page names them. Every licence was read on the file's own page on 14 December 2026.

These photographs are used under two licences: [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) and [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The obligations are:

- **Credit.** Wherever the presentation is shown or sent, credit each photograph by title, author, source and licence, and say that it was changed. This table does that for the repository. Slide 21 of the presentation does it for the deck: each row there links to the photograph's page. Keep that slide in any copy or PDF, and keep it in step with this table and with `src/presentation/decks/one/images.ts`.
- **Share-alike.** The changed files must stay under the same licence (CC BY-SA 3.0 files may move to 4.0), so anyone may reuse them on those terms. This does not extend to the rest of the presentation.
- **No endorsement.** The licences give no right to suggest that the authors, the people shown or the places endorse Prokits.

No frame shows a face that can be recognised: each crop was chosen to leave faces out, and the people who remain are seen from behind or as hands at work. A Creative Commons licence covers the photographer's rights and not the rights of the people in the picture, so keep it that way when a crop changes. Some file titles name the institution or the event; no cropped frame shows it. No caption, alt text or line of copy may name these places or events, or call these people Prokits students, teachers or customers. They stand in for photographs of Prokits' own sessions and should be replaced by them.

## The shop's pictures

The pictures in `public/media/shop/` are cut out, on a transparent ground, 1200 x 900 with a copy 480 pixels wide. The two of the SO101 come from photographs and a video; the two of the OMX are ROBOTIS's own drawings of its product. The site prints no credit for any of them. CC BY 4.0 requires one wherever the picture is published, so **the Unassembled photograph must be replaced, or credited on the site, before launch**.

| File | Variant | Source | Author | Licence | Changes |
| --- | --- | --- | --- | --- | --- |
| `shop/so101-assembled.webp` | SO101 Arm Kit, Assembled | [SO101_Follower.webp](https://github.com/TheRobotStudio/SO-ARM100/blob/main/media/SO101_Follower.webp) and [SO101_Leader.webp](https://github.com/TheRobotStudio/SO-ARM100/blob/main/media/SO101_Leader.webp), from the SO-101's own repository | The Robot Studio | [Apache 2.0](https://github.com/TheRobotStudio/SO-ARM100/blob/main/LICENSE) | both arms cut out and set in one picture; the LeRobot sticker on the follower's lower link painted out; a soft shadow added under each |
| `shop/so101-unassembled.webp` | SO101 Arm Kit, Unassembled | [How to Assemble the SO-101 Robot Arm](https://www.youtube.com/watch?v=CqpdjxJ1ziU&t=20s), the frames from 0:18 to 0:24 averaged | e-Yantra, IIT Bombay | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) (YouTube's Creative Commons licence, read on 29 December 2026) | each part cut out and laid out in rows; the green mat's cast taken out and the blacks lifted; a soft shadow added. Left out: two webcams, the power supply, the clamp, the driver board, the screws, the motor cables, a screwdriver and a pen |
| `shop/omx-assembled.webp` | OMX Arm Kit, Assembled | [main_image.webp](https://github.com/ROBOTIS-GIT/ai_worker_website/blob/main/docs/public/quick_start_guide/omx/main_image.webp), from the repository of ROBOTIS's documentation site | ROBOTIS | [Apache 2.0](https://github.com/ROBOTIS-GIT/ai_worker_website/blob/main/LICENSE) | resized; a soft shadow added under each base |
| `shop/omx-unassembled.webp` | OMX Arm Kit, Unassembled | [omx_l_assembly_video.mp4](https://github.com/ROBOTIS-GIT/ai_worker_website/blob/main/docs/public/assembly_guide/omx_l_assembly_video.mp4), twelve of its frames, from the same repository | ROBOTIS | [Apache 2.0](https://github.com/ROBOTIS-GIT/ai_worker_website/blob/main/LICENSE) | each part cut out, set at one scale and laid out in rows; its warm grey made neutral and darker; a soft shadow added. The two links are one drawing used twice, as they are the same part, and so are some of the motors, horns and screws |

They are stand-ins: none shows a kit Prokits has packed. The SO101's Unassembled picture shows the parts of the follower arm only, and the OMX's the parts of the leader only. The OMX's Assembled picture shows a camera, which the kit doesn't include. Replace them with photographs of the actual kit before launch. The Robot Studio, Hugging Face, ROBOTIS, e-Yantra and IIT Bombay have no part in Prokits, so no copy may suggest that they endorse it.

## The licence

The clips and the photographs are used under the [Pexels licence](https://www.pexels.com/license/), read on 12 December 2026. In short:

- Free to use, on websites and for commercial work.
- Attribution is not required. This file gives it anyway.
- They may be modified. Here they are trimmed, cropped and graded.

What the licence does not allow, and what that means for this page:

- **No implied endorsement.** The people and the brands in a clip must not appear to endorse the product. Clip 1 shows two people whose faces can be recognised. Clips 3 and 5 show a delivery rover made by another company, and clip 5 shows a campus sign. The page captions each clip with a subject area and nothing else. Do not add copy that calls these people Prokits students, or these machines Prokits products.
- The same holds for the three inner pages. Most of their photographs show people whose faces can be recognised, and machines, instruments and boards made by other companies. No caption, alt text or line of copy may call these people Prokits students, faculty or staff, or these machines Prokits products. They stand in for photographs of the client's own labs and should be replaced by them.
- Identifiable people must not be shown in a bad light or in a way that is offensive.
- The files must not be sold or redistributed on their own, or used as part of a trademark.

Check the licence page again before launch. Pexels can change its terms, and an author can withdraw a clip or a photograph.

## Typefaces

The site serves the Latin variable fonts locally. [Mona Sans](https://www.npmjs.com/package/@fontsource-variable/mona-sans) and [Geist Mono](https://www.npmjs.com/package/@fontsource-variable/geist-mono) come from Fontsource 5.3.1. The SIL Open Font License files are in `public/fonts/`.

`src/share/mona-sans-latin-ext.woff2` is the Latin Extended file of the same Mona Sans package (`mona-sans-latin-ext-standard-normal.woff2`), under the same licence. The share images need it for the ₹. The site doesn't serve it.
