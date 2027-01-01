import type { NeedRecord } from './types'

/*
 * Six pages for somebody who needs a thing done and may not know the name of
 * the field: below Topics, and linked only from there. Each title, first
 * sentence and first question uses the words people type, and answers them.
 * Everything said here is already on the site or in the CV.
 */
export const needs: NeedRecord[] = [
  {
    slug: 'build-a-prototype',
    title: 'Build a prototype',
    metaTitle: 'Hardware prototyping in Lebanon — Rami Kronbi, R&D engineer',
    metaDescription:
      'I’m an R&D engineer in Beirut, Lebanon. I build hardware and robot prototypes end to end, from the idea to the working machine, for startups, companies and labs.',
    definition:
      'I’m an R&D engineer in Beirut, Lebanon. I build hardware and robot prototypes end to end, from the idea to the working machine.',
    line: 'A robot or a device, from the idea to the working machine.',
    intro: [
      'At CNRS-L, Lebanon’s National Council for Scientific Research, I do research and development for the Lebanese government. What I build there is for the country’s infrastructure, and is used by the government and across the Arab region. At Chronos, an engineering lab and startup incubator, I’m a founding engineer: I work beside founders and help them turn an idea into a working product.',
      'If you need a robot or a device built, for a startup, a company or a lab, write to me at [ramykronby@gmail.com](mailto:ramykronby@gmail.com) with what it should do, where it has to work, and by when.',
    ],
    mail: { button: 'Email me about a prototype', subject: 'A prototype' },
    can: [
      {
        what: 'Find out early whether it can work',
        how: 'I can test the risky part in simulation before you buy anything. I did that with a radar that finds a person behind a wall. So far it exists only in simulation.',
        href: '/projects/see-people-through-a-wall',
      },
      {
        what: 'Choose parts that fit together',
        how: 'For my drone I worked out the thrust, the weight and the current first, then chose the motors and the power.',
        href: '/projects/five-inch-carbon-fiber-fpv-drone',
      },
      {
        what: 'Write everything that runs on it',
        how: 'On a robot that finds landmines, built with Wassim Ghaddar and the RHU robotics club, I led all the software: mapping, navigation, detection and the arm.',
        href: '/projects/landmine-detection-extraction-robot',
      },
      {
        what: 'Have it working on the day',
        how: 'In twenty days, Wassim Ghaddar and I built a self-driving race car. It came second in its category at Lebanon’s World Robot Olympiad.',
        href: '/projects/brainiacs-autonomous-race-car',
      },
    ],
    projects: [
      'landmine-detection-extraction-robot',
      'posture-aware-classroom-desk',
      'brainiacs-autonomous-race-car',
    ],
    questions: [
      {
        q: 'Who can build a prototype for my startup in Lebanon?',
        a: 'I can. I’m Rami Kronbi, an engineer in Beirut, and I take a prototype from the idea to a machine that works. I work beside startup founders at [Chronos](https://chronosleb.com/), and do research and development for the Lebanese government at CNRS-L. I also led all the software of a [landmine robot](/projects/landmine-detection-extraction-robot), which we tried in small field tests with the Lebanese Armed Forces, on dummy mines.',
      },
      {
        q: 'How long does it take to build a prototype?',
        a: 'It depends on how much of it is new. Our [race car](/projects/brainiacs-autonomous-race-car) took twenty days. The [landmine robot](/projects/landmine-detection-extraction-robot) took two versions over 2024 and 2025, the first for indoors and the second for rough ground outside.',
      },
      {
        q: 'How much does a hardware prototype cost?',
        a: 'I can only say once I know what it has to do, where it has to work and how many you need. For a feeling of the parts alone: the four boards my [Wi-Fi radar](/projects/see-people-through-a-wall) is designed for cost 12 dollars each, and I estimate the bench kit of my [drone-control course](/projects/drone-control-bootcamp) at 96 to 168 dollars a team, before shipping.',
      },
      {
        q: 'How much should the first version do?',
        a: 'Enough to answer your main question. At [Evoid](/writing/what-a-small-vision-venture-taught-me-about-scope), a small venture I co-founded, I learned that a client rarely needs a whole platform first. They need one prototype that answers one question.',
      },
    ],
    topics: ['robotics-perception', 'embedded-systems', 'control-systems'],
    updated: '2027-01-01',
  },
  {
    slug: 'freelance-computer-vision',
    title: 'A camera that detects, counts or measures',
    metaTitle: 'Freelance computer vision engineer in Lebanon — Rami Kronbi',
    metaDescription:
      'I’m a freelance computer vision engineer in Beirut, Lebanon. I build systems where a camera detects, counts or measures something, and test how accurate they are.',
    definition:
      'I’m a freelance computer vision engineer in Beirut, Lebanon. I build systems where a camera detects, counts or measures something, and I test how wrong they can be before you rely on them.',
    line: 'What a video or a photo can tell you, and how far to trust it.',
    intro: [
      'At Oreyeon I work on real-time vision for airport runway safety. At CNRS-L I do research and development for the Lebanese government, where my tool for sharpening drone and satellite pictures began. As a freelancer I build vision and machine-learning systems for clients.',
      'Write to me at [ramykronby@gmail.com](mailto:ramykronby@gmail.com) with what the camera should tell you and, if you can, a short video from the place itself.',
    ],
    mail: {
      button: 'Email me about a camera',
      subject: 'A computer vision project',
    },
    can: [
      {
        what: 'Count and measure from a video',
        how: 'How many vehicles pass on a street and how fast, from one fixed camera. So far tested on simulated video.',
        href: '/projects/road-speed-audit',
      },
      {
        what: 'Measure from a photo',
        how: 'How long a crack is, and how wide at every point, once the crack is marked in the picture.',
        href: '/projects/fine-crack-tracing-toolkit',
      },
      {
        what: 'Understand what a person does',
        how: 'OmniSign, which I co-founded with Layth Ayache and Tayseer Laz, recognizes Lebanese Sign Language from a phone’s camera: the alphabet and more than 30 words.',
        href: '/projects/omnisign-lebanese-sign-language',
      },
      {
        what: 'See more with the camera you have',
        how: 'A small neural network that sharpens a thermal camera’s picture live, on board a drone.',
        href: '/projects/thermal-super-resolution',
      },
    ],
    projects: [
      'road-speed-audit',
      'fine-crack-tracing-toolkit',
      'omnisign-lebanese-sign-language',
    ],
    questions: [
      {
        q: 'Where can I find a freelance computer vision engineer in Lebanon?',
        a: 'I’m one: Rami Kronbi, in Beirut. I’ve worked on vision systems for clients since 2023: first at [Evoid](/writing/what-a-small-vision-venture-taught-me-about-scope), a small venture I co-founded, where our team delivered five computer-vision applications, and since 2025 as a freelancer. I don’t name a client before they agree to it.',
      },
      {
        q: 'How accurate can one camera be?',
        a: 'It depends on the distance, the angle and the light, so it has to be tested for each case. My [road-speed tool](/projects/road-speed-audit) measured 95% of the vehicles in a simulated test to within about 1 km/h. At 75 metres from the camera the same error was 7.6 km/h, and it missed more than half the vehicles. It hasn’t been checked against radar on a real road yet.',
      },
      {
        q: 'Do I need thousands of pictures to start?',
        a: 'Not always. My road-speed tool finds vehicles by what moves and measures them from the geometry of the road. For [OmniSign](/projects/omnisign-lebanese-sign-language) there was almost no data on Lebanese Sign Language, so we collected more than 40,000 signs.',
      },
      {
        q: 'Does the video have to leave my building?',
        a: 'It doesn’t have to. OmniSign also runs without internet, on a small board, and the road-speed tool works offline and keeps only numbers, no images.',
      },
    ],
    topics: ['computer-vision', 'edge-ai', 'civic-technology'],
    updated: '2027-01-01',
  },
  {
    slug: 'build-an-ai-product',
    title: 'Build an AI product',
    metaTitle:
      'Someone to build your AI app in Lebanon — Rami Kronbi, ML engineer',
    metaDescription:
      'I’m a machine-learning (ML) engineer in Beirut, Lebanon. I build AI apps and products, from the first data to what people use, and I’ve co-founded two of them.',
    definition:
      'I’m a machine-learning (ML) engineer in Beirut, Lebanon. I build AI apps and products, from the first data to the app or device people use.',
    line: 'An AI app or device, from the first data to the people who use it.',
    intro: [
      'I’ve co-founded two. OmniSign, with Layth Ayache and Tayseer Laz, recognizes the alphabet and more than 30 words of Lebanese Sign Language on a phone, and I built its computer-vision pipeline. Bsheel, with Razan Hasbini and Tayseer Laz, is a game on Google Play and the App Store with more than 200 users, and I built the AI that checks the players’ photos. At Chronos I work with startup founders on their own products.',
      'If you have a product, or only the idea for one, write to me at [ramykronby@gmail.com](mailto:ramykronby@gmail.com) with the one thing the AI should do and who will use it.',
    ],
    mail: { button: 'Email me about your product', subject: 'An AI product' },
    can: [
      {
        what: 'Collect data that doesn’t exist yet',
        how: 'For OmniSign we recorded more than 40,000 signs across Lebanon, with deaf community partners.',
        href: '/projects/omnisign-lebanese-sign-language',
      },
      {
        what: 'Add AI to an app that is already running',
        how: 'In Bsheel it looks at every photo before a moderator does, in the live app.',
        href: '/projects/bsheel-quest-app',
      },
      {
        what: 'Make it run on a small device',
        how: 'My thermal network runs at 20 to 30 frames a second on an NVIDIA Jetson that a drone carries.',
        href: '/projects/thermal-super-resolution',
      },
      {
        what: 'Plan for its mistakes',
        how: 'In Basira, a prototype for eye screening, three models read each picture and a doctor decides.',
        href: '/writing/designing-a-council-of-models-for-retinal-screening',
      },
    ],
    projects: [
      'bsheel-quest-app',
      'omnisign-lebanese-sign-language',
      'thermal-super-resolution',
    ],
    questions: [
      {
        q: 'Who can build an AI app or product in Lebanon?',
        a: 'I can. I’m Rami Kronbi, a machine-learning engineer in Beirut, and I work on the whole path: the data, the model, the app or device it runs in, and what happens when it’s wrong. [Bsheel](/projects/bsheel-quest-app) is live, and [OmniSign](/projects/omnisign-lebanese-sign-language) won first prize, Public Choice, at the National FYP Demo Day 2025.',
      },
      {
        q: 'What do I need before I start?',
        a: 'One task the AI should help with, and a few real examples of it. If there are no examples yet, collecting them is the first job.',
      },
      {
        q: 'Do I need my own model?',
        a: 'Often not at the start. The first version of Bsheel’s photo check was one call to an existing model. What mattered more was asking, quest by quest, whether a photo can prove it at all. For [about a third](/writing/moderation-is-the-product-in-a-quest-app) it can’t.',
      },
      {
        q: 'How do I know it’s good enough to rely on?',
        a: 'Let it watch first. Bsheel’s check began by recording what it would have decided while a person still decided, and its answers were compared with theirs.',
      },
      {
        q: 'Can you work with a team outside Lebanon?',
        a: 'I already do. One of my jobs is with a company in Portugal, and I work in English and Arabic.',
      },
    ],
    topics: ['applied-ai', 'edge-ai', 'computer-vision'],
    updated: '2027-01-01',
  },
  {
    slug: 'embedded-hardware',
    title: 'Hardware, end to end',
    metaTitle: 'Jetson, ESP32 and Arduino engineer in Lebanon — Rami Kronbi',
    metaDescription:
      'I’m an embedded systems engineer in Beirut, Lebanon. I build hardware end to end: the sensors, the motors, the Jetson, ESP32 or Arduino, and everything that runs on them.',
    definition:
      'I’m an embedded systems engineer in Beirut, Lebanon. I build hardware end to end: the computer, the sensors, the motors, and everything that runs on them.',
    line: 'Sensors, motors and the computer that runs them, working together.',
    intro: [
      'I designed and built my own drone. For a race car and a school desk that adjusts itself to how you sit, I made the sensors, the control and the software work on hardware my teammates designed, and I led the software of a landmine robot with LiDAR, satellite positioning and an arm. At CNRS-L I do research and development for the Lebanese government, and at Chronos I work beside startup founders as an engineer.',
      'If your machine is stuck, or hasn’t been started, write to me at [ramykronby@gmail.com](mailto:ramykronby@gmail.com) with what it should do and what you have so far.',
    ],
    mail: { button: 'Email me about your hardware', subject: 'Hardware' },
    can: [
      {
        what: 'Connect what sees to what moves',
        how: 'On the race car a Jetson reads the course, and an Arduino steers.',
        href: '/projects/brainiacs-autonomous-race-car',
      },
      {
        what: 'Make a motor or a machine settle',
        how: 'easyPID, my control library, takes care of what usually goes wrong: timing, limits and noise.',
        href: '/projects/easypid-arduino-library',
      },
      {
        what: 'Find out if a sensor can be trusted',
        how: 'My IMU workbench shows a motion sensor live in 3D, with its vibration and its noise, before it goes into a system.',
        href: '/projects/imu-bench',
      },
      {
        what: 'Find the fault in code somebody else wrote',
        how: 'Two of my fixes are part of Betaflight, the software many racing drones fly on.',
        href: '/projects/upstream-open-source-contributions',
      },
    ],
    projects: [
      'posture-aware-classroom-desk',
      'imu-bench',
      'easypid-arduino-library',
    ],
    questions: [
      {
        q: 'Where can I find an ESP32, Arduino or Jetson developer in Lebanon?',
        a: 'I’m Rami Kronbi, an embedded systems engineer in Beirut, and I build the whole machine, not only the board’s code. I use the computer it needs, from an Arduino to an NVIDIA Jetson, and make the sensors, the motors, the control and the software work together around it.',
      },
      {
        q: 'Arduino, ESP32, Raspberry Pi or Jetson: which one do I need?',
        a: 'An Arduino is enough for one job with exact timing, such as steering our [race car](/projects/brainiacs-autonomous-race-car). An ESP32 is faster and has Wi-Fi. A Raspberry Pi or a Jetson makes sense once the machine has to see or run AI: [OmniSign](/projects/omnisign-lebanese-sign-language) runs on both.',
      },
      {
        q: 'My motor overshoots or shakes. What is wrong?',
        a: 'Often one of three things: the control loop doesn’t run at an even pace, the output hits its limit, or the sensor is noisy. I wrote down [how I deal with each](/writing/designing-a-pid-library-for-real-embedded-control).',
      },
      {
        q: 'Do you design the mechanics too?',
        a: 'For small machines, yes: I designed the 3D-printed parts of my [star tracker](/projects/esp32-barn-door-star-tracker), which isn’t built yet. Wassim Ghaddar designed the hardware of the race car. The desk’s came from my team: Bassam Kousa, Ali Daaboul, Mohamad Berjawi and Mohamad Hariri.',
      },
    ],
    topics: ['embedded-systems', 'control-systems', 'edge-ai'],
    updated: '2027-01-01',
  },
  {
    slug: 'drone-help',
    title: 'Help with a drone or its pictures',
    metaTitle:
      'Drone building, tuning and mapping help in Lebanon — Rami Kronbi',
    metaDescription:
      'I’m a drone engineer in Beirut, Lebanon. I build and tune drones, and I make the maps, photos and thermal video they bring back sharper.',
    definition:
      'I’m a drone engineer in Beirut, Lebanon. I help in two ways: building and tuning the drone, and getting more out of the maps and pictures it brings back.',
    line: 'Building and tuning one, or sharpening the maps and pictures it brings back.',
    intro: [
      'I built and tuned my own 5-inch drone, and worked out, in simulation, how a drone can keep flying after it loses a rotor. My tool for enlarging drone and satellite maps began at CNRS-L, where I do research and development for the Lebanese government.',
      'Write to me at [ramykronby@gmail.com](mailto:ramykronby@gmail.com) with the drone or the pictures you have, and what you need from them. For pictures, one sample file helps most.',
    ],
    mail: { button: 'Email me about a drone', subject: 'A drone project' },
    can: [
      {
        what: 'Choose motors, propellers and power',
        how: 'Worked out from the thrust, the weight and the current, before anything is bought.',
        href: '/projects/five-inch-carbon-fiber-fpv-drone',
      },
      {
        what: 'Tune it and set up its GPS',
        how: 'In Betaflight: the control loops, the flight modes and the return to home.',
        href: '/writing/engineering-a-five-inch-fpv-drone-from-first-principles',
      },
      {
        what: 'Enlarge a drone map and keep its coordinates',
        how: 'My open tool enlarges photos, video and whole maps, 1.25 to 4 times.',
        href: '/projects/aerial-super-resolution',
      },
      {
        what: 'Sharpen a thermal camera',
        how: 'A small neural network that does it live, on board the drone.',
        href: '/projects/thermal-super-resolution',
      },
    ],
    projects: [
      'five-inch-carbon-fiber-fpv-drone',
      'aerial-super-resolution',
      'quadrotor-rotor-fault-recovery',
    ],
    questions: [
      {
        q: 'Where can I find a drone engineer in Lebanon?',
        a: 'I’m Rami Kronbi, a drone engineer in Beirut. I build and tune multirotors, write software for what their cameras see, and have two fixes in [Betaflight](/projects/upstream-open-source-contributions), the open-source software many racing drones fly on.',
      },
      {
        q: 'Can a drone map be made sharper without losing its coordinates?',
        a: 'Yes, if it’s a GeoTIFF. I wrote down [each step](/writing/upscale-a-drone-orthomosaic-geotiff). Enlarging a picture can’t bring back what the camera never saw, so I also measure how much detail the model invents. The main model is licensed for non-commercial use only. For a paid job there is a second one, which gives crisper edges and invents about three times as much.',
      },
      {
        q: 'Can a drone keep flying when a motor stops?',
        a: 'In simulation, yes. Mine recovered from all 56 complete rotor losses by letting the drone spin while it holds itself up. I haven’t tried it on a real drone yet. [How it works](/projects/quadrotor-rotor-fault-recovery).',
      },
      {
        q: 'Do you work with Betaflight or PX4?',
        a: 'With both. I tuned my drone in Betaflight, and tried my rotor-fault detection on flights simulated with PX4.',
      },
    ],
    topics: ['drones', 'computer-vision', 'control-systems'],
    updated: '2027-01-01',
  },
  {
    slug: 'talks-and-workshops',
    title: 'Talks, workshops and mentoring',
    metaTitle:
      'Robotics talks, workshops and mentoring in Lebanon — Rami Kronbi',
    metaDescription:
      'I’m a robotics engineer, speaker and mentor in Beirut, Lebanon: talks, hands-on workshops, and mentoring for schools, universities, clubs and hackathons.',
    definition:
      'I’m a robotics engineer, speaker and mentor in Beirut, Lebanon. I give talks, run workshops, and take teams from a first idea to something that works.',
    line: 'For a school, a club, a company or an event.',
    intro: [
      'I’ve done it since 2021: four years of NASA Space Apps Beirut, with 250 to 400 participants a year, the robotics competitions at Rafik Hariri University, and in 2026 two school teams at INJAZ, which both won awards. I speak from the work itself: research and development for the Lebanese government at CNRS-L, startups at Chronos, and machines I’ve built.',
      'If you run a school, a club, a company or an event, write to me at [ramykronby@gmail.com](mailto:ramykronby@gmail.com) with the date, who will be there, and what they should take home.',
    ],
    mail: {
      button: 'Email me about an event',
      subject: 'A talk, a workshop or mentoring',
    },
    can: [
      {
        what: 'A talk',
        how: 'At GDG DevFest Tripoli in 2025: can an assistant that sees and speaks run on small hardware? It ended with a live demo.',
        href: '/writing/talks-workshops-and-teaching',
      },
      {
        what: 'A course on drones and control',
        how: 'Seven evenings, from a first control loop to a simulated drone that survives losing a rotor. Ready, and not taught yet.',
        href: '/projects/drone-control-bootcamp',
      },
      {
        what: 'A mentor for a student team',
        how: 'The two INJAZ teams went from a first idea to a working prototype.',
        href: '/writing/mentoring-two-healthcare-teams-at-injaz',
      },
      {
        what: 'The technical side of a hackathon',
        how: 'Bootcamps, choosing a problem, and mentoring, as at NASA Space Apps Beirut.',
        href: '/writing/what-four-years-of-technical-mentoring-taught-me',
      },
    ],
    projects: [],
    photo: {
      src: '/images/authority/injaz/dosely-booth.jpg',
      alt: 'Rami Kronbi standing with the Dosely team at their booth, a table with their pillbox and bracelet prototypes, at the INJAZ Lebanon exhibition.',
      caption: 'With the Dosely team and their prototypes at INJAZ, 2026.',
    },
    questions: [
      {
        q: 'Where can I find a robotics speaker or mentor in Lebanon?',
        a: 'I’m Rami Kronbi, a robotics engineer in Beirut, and I do both. Teams we supported at NASA Space Apps Beirut reached the global top 10 six times, and both school teams I mentored at INJAZ in 2026 won awards.',
      },
      {
        q: 'What do you talk about?',
        a: 'So far: AI on small hardware, Git and GitHub, and the long way into AI. I can also build a talk around a project on this site, such as the landmine robot, drones or sign language.',
      },
      {
        q: 'For which ages?',
        a: 'School students, as at INJAZ, university students, as at RHU, and developers, as at DevFest.',
      },
      {
        q: 'In which language?',
        a: 'Arabic or English.',
      },
    ],
    topics: ['teaching-and-community', 'robotics-perception', 'applied-ai'],
    updated: '2027-01-01',
  },
]
