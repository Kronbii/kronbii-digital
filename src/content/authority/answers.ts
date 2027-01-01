import type { AnswerRecord } from './types'

/*
 * Questions people ask, each on a page of its own (/questions/…), linked only
 * from Topics. The answer comes in the first lines, then what stands behind
 * it. What I did is already on the site; every outside number has its source
 * in `sources`. Change `updated` when the words change.
 */
export const answers: AnswerRecord[] = [
  {
    slug: 'app-for-lebanese-sign-language',
    question: 'Is there an app that recognizes Lebanese Sign Language?',
    metaTitle: 'Is there an app for Lebanese Sign Language? — Rami Kronbi',
    metaDescription:
      'Yes: OmniSign reads the Arabic alphabet and nine Lebanese Sign Language words in your browser. What else exists, and what no app should be trusted with yet.',
    answer:
      'Yes, and you can try one now: [OmniSign](https://omnisign.laythayache.com/) reads the 28 letters of the Arabic alphabet and nine Lebanese Sign Language words from your camera, in the browser. I co-founded it with Layth Ayache and Tayseer Laz. I haven’t found one in the app stores, and ours isn’t there yet.',
    body: [
      { kind: 'h2', text: 'What exists today' },
      {
        kind: 'table',
        head: ['Name', 'What it does', 'Can you use it?'],
        rows: [
          [
            '[OmniSign](/projects/omnisign-lebanese-sign-language)',
            'Reads signs from an ordinary camera and turns them into text and speech. The full version knows the alphabet and more than 30 everyday words.',
            'The demo, yes. For the full version, write to us.',
          ],
          [
            '[Labeeb](https://github.com/ZeinShehab/Labeeb)',
            'A phone app that, by its own description, translates the Arabic alphabet and common Lebanese words.',
            'The code is public, for somebody who can build an app from it.',
          ],
          [
            '[Ishara](https://chronosleb.com/projects/sign-language/), also written E-Shara',
            'A glove with sensors on the fingers. It began as a student project at LAU, and Chronos, where I work, now develops it.',
            'Not to buy. The prototype is being built, and you can write to Chronos about trying it.',
          ],
        ],
      },
      { kind: 'h2', text: 'What no app should be trusted with yet' },
      {
        kind: 'p',
        text: 'I don’t know of any app that follows a free conversation in Lebanese Sign Language, and OmniSign doesn’t. It reached 98% in our own tests under controlled conditions, and light, camera angle and signing speed all change that in real use. At a doctor’s, in court or at the police, ask for an interpreter.',
      },
      { kind: 'h2', text: 'Why there are so few' },
      {
        kind: 'p',
        text: 'Lebanese Sign Language has its own words and grammar, so an app made for American Sign Language, or for another Arab country’s, doesn’t simply carry over. There were almost no recordings to learn from, so we collected more than 40,000 signs ourselves, with deaf community partners.',
      },
      {
        kind: 'p',
        text: 'The Learning Center for the Deaf estimates that about 12,500 deaf people live in Lebanon, with around 30 sign-language interpreters.',
      },
      { kind: 'h2', text: 'If you want to learn it, or need it' },
      {
        kind: 'p',
        text: 'To learn the language, start with people: [the Learning Center for the Deaf](https://lcd-lebanon.org/info/2044/Sign-Language-Classes) has given classes for parents, teachers and anyone interested. Ask them when the next one starts.',
      },
      {
        kind: 'p',
        text: 'If you run a school, a clinic or a service and want to try OmniSign, write to me at [ramykronby@gmail.com](mailto:ramykronby@gmail.com?subject=OmniSign).',
      },
    ],
    sources: [
      {
        label: 'The Beiruter: Lebanon’s neglected fourth language',
        href: 'https://www.thebeiruter.com/article/lebanon%E2%80%99s-neglected-fourth-language/2683',
        kind: 'article',
        note: 'The Learning Center for the Deaf’s estimates of deaf people and interpreters.',
      },
      {
        label: 'The Beiruter: interview with Dr. Hussein Ismail',
        href: 'https://www.thebeiruter.com/article/the-deaf-scholar-who-turned-achievement-into-advocacy/2631',
        kind: 'article',
        note: 'On the language’s own words and grammar.',
      },
    ],
    topics: ['computer-vision', 'applied-ai'],
    published: '2027-01-02',
    updated: '2027-01-02',
  },
  {
    slug: 'find-a-robotics-or-computer-vision-engineer-in-lebanon',
    question:
      'How do I find a robotics or computer vision engineer in Lebanon?',
    metaTitle:
      'How to find a robotics or vision engineer in Lebanon — Rami Kronbi',
    metaDescription:
      'Work out which kind of engineer your project needs, look where people have to show something working, and ask five questions before you say yes.',
    answer:
      'Work out which kind of engineer your project needs, look in the places where people have to show something working, and ask to see it run. I’m one of them: Rami Kronbi, a robotics and computer vision engineer in Beirut.',
    body: [
      { kind: 'h2', text: 'Which kind do you need?' },
      {
        kind: 'table',
        head: ['If it has to', 'Look for', 'An example from my work'],
        rows: [
          [
            'Move or find its way by itself',
            'A robotics engineer',
            '[A robot that maps, drives and looks for landmines](/projects/landmine-detection-extraction-robot), with Wassim Ghaddar and the RHU robotics club',
          ],
          [
            'See, count or measure with a camera',
            'A computer vision engineer',
            '[Measuring how fast cars drive on a street](/projects/road-speed-audit), so far in simulation',
          ],
          [
            'Run sensors and motors on a small board',
            'An embedded systems engineer',
            '[A library that keeps a motor on target](/projects/easypid-arduino-library)',
          ],
          [
            'Learn from examples',
            'A machine-learning engineer',
            '[Recognizing Lebanese Sign Language](/projects/omnisign-lebanese-sign-language), with Layth Ayache and Tayseer Laz',
          ],
        ],
      },
      {
        kind: 'p',
        text: 'Most projects need two of these. Somebody trained in mechatronics works across mechanics, electronics and code, which helps when the project is small and the budget allows one person. That’s my degree, from Rafik Hariri University.',
      },
      { kind: 'h2', text: 'Where to look' },
      {
        kind: 'list',
        items: [
          'University robotics clubs and final-year projects. The students have built something, and their supervisors know who did what.',
          'Competitions, such as the World Robot Olympiad in Lebanon or the robotics competition at LAU. A robot there has to work on the day.',
          'Engineering labs and incubators. Chronos in Beirut, where I work, is one.',
          'Public code. On GitHub you can see what a person wrote, and how they explain it.',
        ],
      },
      { kind: 'h2', text: 'Five things to ask' },
      {
        kind: 'list',
        items: [
          'Can I see it working? A video from the real place says more than a list of skills.',
          'Which part did you do? Robots are built by teams, and a good answer names the others.',
          'What can’t it do yet?',
          'What would you test first in my project, and why?',
          'Who keeps the code and the drawings when we finish?',
        ],
      },
      { kind: 'h2', text: 'If you want to ask me' },
      {
        kind: 'p',
        text: 'I do research and development for the Lebanese government at CNRS-L, and work beside startup founders at [Chronos](https://chronosleb.com/). Write to me at [ramykronby@gmail.com](mailto:ramykronby@gmail.com) with what you want to build, where it has to work, and by when. What I can do is on the pages for [prototypes](/topics/build-a-prototype), [cameras](/topics/freelance-computer-vision), [AI products](/topics/build-an-ai-product), [hardware](/topics/embedded-hardware) and [drones](/topics/drone-help).',
      },
    ],
    sources: [],
    topics: ['robotics-perception', 'computer-vision', 'embedded-systems'],
    published: '2027-01-02',
    updated: '2027-01-02',
  },
  {
    slug: 'how-long-does-a-prototype-take',
    question:
      'How long does it take to go from an idea to a working prototype?',
    metaTitle:
      'How long does a robot or hardware prototype take? — Rami Kronbi',
    metaDescription:
      'A race car took us twenty days, a landmine robot two versions over 2024 and 2025. What made the difference, and what makes the next prototype faster.',
    answer:
      'In my own projects, anything from twenty days for a race car to two versions over 2024 and 2025 for a landmine robot. What decided it was how much was new, whether the data existed, and where the machine had to work.',
    body: [
      { kind: 'h2', text: 'Three of mine' },
      {
        kind: 'table',
        head: ['Project', 'Time', 'Why'],
        rows: [
          [
            '[A race car that drives itself](/projects/brainiacs-autonomous-race-car)',
            'Twenty days, in 2023',
            'The rules were known, and two of us split the work: Wassim Ghaddar designed the hardware, I did the software, sensors and control.',
          ],
          [
            '[A robot that looks for landmines](/projects/landmine-detection-extraction-robot)',
            'Two versions, over 2024 and 2025',
            'The first worked indoors. Outdoors it needed other sensors and another way to know where it is, so that became a second version, tested with dummy mines. I led the software, with Wassim Ghaddar and the RHU Robotics and Technology Club.',
          ],
          [
            '[Bsheel, a game with real-world quests](/projects/bsheel-quest-app)',
            'A first app at a hackathon in 2025, rebuilt in September 2026',
            'The first app showed the idea. Then Razan Hasbini, Tayseer Laz and I rebuilt everything behind it.',
          ],
        ],
      },
      { kind: 'h2', text: 'What makes it longer' },
      {
        kind: 'list',
        items: [
          'Nobody has the data yet. For [OmniSign](/projects/omnisign-lebanese-sign-language) we first had to record more than 40,000 signs, because almost nothing existed for Lebanese Sign Language.',
          'It has to work outside, where the light changes, the ground isn’t flat and GPS can drop out.',
          'It works next to people. It then needs limits, slow movements and a way to stop it.',
          'The parts come from abroad. Order the ones you can’t replace first.',
        ],
      },
      { kind: 'h2', text: 'What makes it shorter' },
      {
        kind: 'list',
        items: [
          'One question. Decide what the first version has to prove, and leave the rest out.',
          'Simulation for the risky part. I worked out [a radar that finds a person behind a wall](/projects/see-people-through-a-wall) in simulation, without building it first.',
          'Buying what already exists, and building only what is new.',
          'Testing in the real place early, even when it looks unfinished.',
        ],
      },
      {
        kind: 'p',
        text: 'If you have an idea and a date, [write to me](mailto:ramykronby@gmail.com) with both. What I can do is on [the page about prototypes](/topics/build-a-prototype).',
      },
    ],
    sources: [],
    topics: ['robotics-perception', 'embedded-systems', 'applied-ai'],
    published: '2027-01-02',
    updated: '2027-01-02',
  },
  {
    slug: 'jetson-raspberry-pi-or-phone',
    question: 'Jetson, Raspberry Pi or phone: which one for AI on a device?',
    metaTitle:
      'Jetson, Raspberry Pi or phone for AI on a device? — Rami Kronbi',
    metaDescription:
      'A phone if people carry it, a Raspberry Pi for one small job in one place, a Jetson for live video. The speeds and prices behind that, and what I ran on each.',
    answer:
      'A phone if people will hold it anyway, a Raspberry Pi if it stays in one place and does one small job, and a Jetson if it has to follow live video or run several models at once.',
    body: [
      { kind: 'h2', text: 'Side by side' },
      {
        kind: 'table',
        head: ['Device', 'Good for', 'Speed and price', 'What I ran on it'],
        rows: [
          [
            'Phone',
            'Something a person points and holds. The camera, screen and battery are already there.',
            'Differs from phone to phone. Nothing extra to buy.',
            '[Sign-language recognition](/projects/omnisign-lebanese-sign-language), on an iPhone 13 Pro. Layth Ayache and I put it on the devices.',
          ],
          [
            'Raspberry Pi 5',
            'A fixed box that looks at a picture a few times a second.',
            'About 15 pictures a second. 175 dollars for the bare board with 8 GB, at a US shop.',
            'The same sign-language recognition, without internet',
          ],
          [
            'Jetson Orin Nano Super',
            'Robots, drones and live video.',
            'About 220 pictures a second. 399 dollars for the whole kit.',
            '[Emotion recognition](/projects/emotion-recognition-autism-support), on a Jetson Orin Nano',
          ],
        ],
      },
      {
        kind: 'p',
        text: 'The speeds come from the same small object detector, YOLO26n, as its makers measured it on both boards. They count the model alone. With the camera, the drawing and your own code around it, expect less. The prices are from January 2027, so look them up again before you order.',
      },
      { kind: 'h2', text: 'Four questions that decide it' },
      {
        kind: 'list',
        items: [
          'How many pictures a second do you need? A door that counts visitors needs a few. A drone needs all of them.',
          'Where does the power come from? The Jetson kit uses 7 to 25 watts, which a small battery feels.',
          'What else has to run? A second model, a map or a screen all share the same chip.',
          'How many will you build? For one, buy the faster board and save time. For a thousand, the cheaper one is worth the extra work.',
        ],
      },
      { kind: 'h2', text: 'Make the model smaller first' },
      {
        kind: 'p',
        text: 'A model that is too slow often needs less precise numbers inside it more than it needs a bigger board. I did that for [a network that sharpens thermal video](/writing/adapting-super-resolution-to-thermal-imagery): on the Jetson Orin a drone carries, it runs at 20 to 30 frames a second. The thermal camera delivers about 20 at most.',
      },
      { kind: 'h2', text: 'Leave the motors to another chip' },
      {
        kind: 'p',
        text: 'On our [self-driving race car](/projects/brainiacs-autonomous-race-car), a Jetson Nano looked at the track and an Arduino Mega steered. A slow picture then never delayed the steering. I’d build it that way again.',
      },
      {
        kind: 'p',
        text: 'Before you buy a Jetson, know that NVIDIA has announced a successor, the Jetson Orin Nano 2, for the first half of 2027.',
      },
      {
        kind: 'p',
        text: 'Still unsure? [Write to me](mailto:ramykronby@gmail.com) with what the device has to see or hear, and how fast it must answer. What I can do is on the pages for [hardware](/topics/embedded-hardware) and [AI products](/topics/build-an-ai-product).',
      },
    ],
    sources: [
      {
        label: 'Ultralytics: YOLO26 on a Raspberry Pi',
        href: 'https://docs.ultralytics.com/guides/raspberry-pi/',
        kind: 'documentation',
        note: 'YOLO26n on a Raspberry Pi 5: 65 milliseconds a picture with NCNN, at 640 pixels.',
      },
      {
        label: 'Ultralytics: YOLO26 on NVIDIA Jetson',
        href: 'https://docs.ultralytics.com/guides/nvidia-jetson/',
        kind: 'documentation',
        note: 'YOLO26n on a Jetson Orin Nano Super: 4.6 milliseconds a picture with TensorRT (FP16).',
      },
      {
        label: 'NVIDIA: Jetson Orin Nano Super Developer Kit',
        href: 'https://www.nvidia.com/en-us/autonomous-machines/embedded-systems/jetson-orin/nano-super-developer-kit/',
        kind: 'documentation',
        note: 'Its power, 7 to 25 watts.',
      },
      {
        label: 'NVIDIA: Jetson prices',
        href: 'https://developer.nvidia.com/embedded/faq',
        kind: 'documentation',
      },
      {
        label: 'PiShop: Raspberry Pi 5 prices',
        href: 'https://www.pishop.us/product-category/raspberry-pi/raspberry-pi-boards/current-pi-boards/',
        kind: 'listing',
      },
      {
        label: 'NVIDIA: the Jetson Orin Nano 2',
        href: 'https://nvidianews.nvidia.com/news/nvidia-announces-jetson-orin-nano-2-robotics-computer-to-redefine-entry-level-edge-ai',
        kind: 'article',
      },
    ],
    topics: ['edge-ai', 'embedded-systems', 'computer-vision'],
    published: '2027-01-02',
    updated: '2027-01-02',
  },
  {
    slug: 'how-exactly-can-one-camera-measure',
    question: 'How exactly can one camera measure speed, cracks or posture?',
    metaTitle: 'How exactly can one camera measure? — Rami Kronbi',
    metaDescription:
      'Under good conditions: a car’s speed to about 1 km/h, a crack’s width to about a tenth of a millimetre, a neck to three or four degrees. And what spoils it.',
    answer:
      'Under good conditions, a car’s speed to about 1 km/h, a crack’s width to about a tenth of a millimetre, and the bend of a neck to three or four degrees. Distance, angle and light decide whether you get that.',
    body: [
      { kind: 'h2', text: 'Speed' },
      {
        kind: 'p',
        text: 'Researchers in Brno measured cars on real roads with an average error of 1.1 km/h, using one camera, and 99% of the errors were within about 3 km/h. My own [road-speed tool](/projects/road-speed-audit) came within about 1 km/h for 95% of the vehicles, but on simulated video. I haven’t checked it against radar on a real road.',
      },
      {
        kind: 'p',
        text: 'Distance spoils it first. At 75 metres from the camera, the same error in my tests grew to 7.6 km/h, and the tool missed more than half the vehicles.',
      },
      {
        kind: 'p',
        text: 'For comparison, the international recommendation for official speed meters allows a fixed one at most 3 km/h of error on any reading, up to 100 km/h. A camera can come close to that, but in most countries only an approved device may be used for fines.',
      },
      { kind: 'h2', text: 'Cracks' },
      {
        kind: 'p',
        text: 'In a published test, a smartphone measured the width of printed lines on five surfaces with an average error of 0.036 millimetres. A real crack is harder, because its edges are rough. Engineers usually ask whether a crack in reinforced concrete is wider than 0.3 or 0.4 millimetres. A close photo with something of known size beside the crack can usually answer that.',
      },
      {
        kind: 'p',
        text: 'What counts is how much wall one pixel covers. My [crack toolkit](/projects/fine-crack-tracing-toolkit) gets the width to within 0.65 of a pixel on average, on drawn cracks whose true width is known. If a pixel covers 0.1 millimetres, that’s about 0.07 millimetres. If it covers a whole millimetre, a fine crack is lost.',
      },
      { kind: 'h2', text: 'Posture' },
      {
        kind: 'p',
        text: 'A study of 25 adults compared a webcam with a laboratory motion-capture system. The typical error was about 3.5 degrees for bending the neck and 8 degrees for bending the back.',
      },
      {
        kind: 'p',
        text: 'That’s enough to notice a big change in how somebody sits, and too little for a small one. On our [classroom desk](/projects/posture-aware-classroom-desk), a camera watched the posture, and other sensors measured the desk itself, so it moved within safe limits. I built it with Bassam Kousa, Ali Daaboul, Mohamad Berjawi and Mohamad Hariri.',
      },
      { kind: 'h2', text: 'Before you trust a number' },
      {
        kind: 'list',
        items: [
          'Measure something you already know, in the same place, with the same camera.',
          'Ask for the error, and at what distance and in what light it was found.',
          'Ask how many things the camera missed. An exact number for half the cars isn’t an exact count.',
        ],
      },
      {
        kind: 'p',
        text: 'If you want to measure something else, send me a short video from the place, at [ramykronby@gmail.com](mailto:ramykronby@gmail.com). More is on [the page about cameras](/topics/freelance-computer-vision).',
      },
    ],
    sources: [
      {
        label: 'Sochor and others, 2017: traffic camera calibration and speed',
        href: 'https://arxiv.org/abs/1702.06451',
        kind: 'article',
      },
      {
        label: 'OIML R 91-1: speed-measuring instruments',
        href: 'https://www.oiml.org/en/files/pdf_r/r091-1-e25.pdf',
        kind: 'documentation',
        note: 'Section 6.4: 3 km/h up to 100 km/h, 3% above that, for fixed instruments.',
      },
      {
        label: 'Sensors 27(1), 149: crack width from a smartphone photo',
        href: 'https://www.mdpi.com/1424-8220/27/1/149',
        kind: 'article',
      },
      {
        label: 'TU Delft: crack width limits in Eurocode 2',
        href: 'https://tudelft-citg.github.io/pre-for-cem/_downloads/120411905e745016e440eade4129f348/Ch_15_EC_Crack_width_control_CRB_07_V2018.pdf',
        kind: 'documentation',
      },
      {
        label: 'Joint angles from a webcam, compared with motion capture',
        href: 'https://arxiv.org/abs/2310.07322',
        kind: 'article',
        note: 'Standard error of measurement: 3.45 degrees for the neck, 8.11 for the back.',
      },
    ],
    topics: ['computer-vision', 'civic-technology'],
    published: '2027-01-02',
    updated: '2027-01-02',
  },
  {
    slug: 'what-a-prototype-quote-needs',
    question:
      'What does a hardware prototype need before anyone can give you a price?',
    metaTitle: 'What to send for a hardware prototype quote — Rami Kronbi',
    metaDescription:
      'One page with seven lines: what it must do, where it works, how many, its size and power, the date, what exists, and what the first version must prove.',
    answer:
      'One page that says what it must do, where it has to work, how many you need, its size and power, by when, what already exists, and what the first version has to prove. Without that, a price is a guess.',
    body: [
      { kind: 'h2', text: 'The page, line by line' },
      {
        kind: 'table',
        head: ['Write down', 'Why it changes the price', 'For example'],
        rows: [
          [
            'What it must do',
            'Every extra function is another part, and another test.',
            'It counts the people who enter a shop.',
          ],
          [
            'Where it works',
            'Rain, heat, dust and children decide the case and the parts.',
            'Indoors, above a door, for a year.',
          ],
          [
            'How many',
            'One can be printed and wired by hand. A hundred need drawings and a supplier.',
            'Three now, fifty if it works.',
          ],
          [
            'Size and power',
            'A battery adds weight, and a lighter one runs out sooner.',
            'Smaller than a book, plugged into the wall.',
          ],
          [
            'By when',
            'Shipping and customs can take longer than the building.',
            'In the shop by the first of June.',
          ],
          [
            'What exists',
            'A sketch, a drawing or an earlier version saves days.',
            'A sketch and a camera we already own.',
          ],
          [
            'What it has to prove',
            'It tells you what to leave out of the first version.',
            'That the count is right nine times out of ten.',
          ],
        ],
      },
      { kind: 'h2', text: 'What each workshop will ask you for' },
      {
        kind: 'list',
        items: [
          'For a machined or printed part: a 3D model, the material, the tolerances and how many.',
          'For an assembled circuit board: the board files (Gerber), the parts list, and a file that says where each part sits.',
          'For a whole product: what it does and for whom, how far you are, how many you want and at what cost each, the date, and the rules it must meet.',
        ],
      },
      {
        kind: 'p',
        text: 'Most people with an idea don’t have the first two yet, and don’t need them. Making those files is part of the engineer’s work.',
      },
      { kind: 'h2', text: 'Ask for a price in steps' },
      {
        kind: 'p',
        text: 'I’d ask first for the price of finding out whether it can work at all. Then for one that works like the product, however it looks, and only then for one that also looks like it. After each step you can stop, and the next price is closer, because less is unknown.',
      },
      { kind: 'h2', text: 'Send it to me' },
      {
        kind: 'p',
        text: 'If you have those seven lines, or only the first three, send them to [ramykronby@gmail.com](mailto:ramykronby@gmail.com?subject=A%20prototype). What I build is on [the page about prototypes](/topics/build-a-prototype), and [how long mine took](/questions/how-long-does-a-prototype-take) has a page of its own.',
      },
    ],
    sources: [
      {
        label: 'JLCPCB: files needed for circuit-board assembly',
        href: 'https://jlcpcb.com/blog/files-needed-for-pcb-assembly',
        kind: 'article',
      },
      {
        label: 'LA NPDT: what to include when you ask for a quote',
        href: 'https://lanpdt.com/request-quote/',
        kind: 'article',
      },
      {
        label: 'Formlabs: from a proof of concept to production',
        href: 'https://formlabs.com/global/blog/validation-testing-product-development-poc-evt-dvt-pvt-mp/',
        kind: 'article',
      },
    ],
    topics: ['embedded-systems', 'robotics-perception'],
    published: '2027-01-02',
    updated: '2027-01-02',
  },
]
