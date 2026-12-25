import type { TopicRecord } from './types'

export const topics: TopicRecord[] = [
  {
    slug: 'computer-vision',
    title: 'Computer vision',
    metaTitle:
      'Computer vision engineer in Lebanon — Rami Kronbi',
    metaDescription:
      'Rami Kronbi is a computer vision engineer in Beirut, Lebanon: super-resolution for drones and thermal cameras, crack and speed measurement, and sign language recognition.',
    definition:
      'Engineering systems that extract useful structure from images or video.',
    intro: [
      'I’m a computer vision engineer in Beirut, Lebanon. At Oreyeon I work on real-time vision for airport runway safety, and since 2025 I’ve also built vision and machine-learning pipelines for clients.',
      'The projects below answer three kinds of question. Some recover detail a camera missed: thermal super-resolution that keeps up with a drone’s camera, and aerial super-resolution that enlarges drone and satellite imagery without losing its place on the map. Some measure: a crack’s length and width from its mask, or a car’s speed from one fixed camera, so far on simulated video. And some read people so a machine can respond: Lebanese Sign Language in OmniSign, posture at a classroom desk, and emotion recognition to support children with autism.',
      'In all of them, half the work is finding out how wrong the answer is. That’s why the aerial model is tested against real aircraft photos of the same ground, and why every speed comes with its uncertainty.',
      'If you have a camera and something you need it to tell you, write to me at [ramykronby@gmail.com](mailto:ramykronby@gmail.com).',
    ],
    questions: [
      'What computer-vision systems has Rami Kronbi built?',
      'Which of them run in real time or on edge hardware?',
      'Which projects expose reusable open-source code?',
    ],
  },
  {
    slug: 'robotics-perception',
    title: 'Robotics and perception',
    metaTitle:
      'Robotics engineer in Lebanon — Rami Kronbi',
    metaDescription:
      'Rami Kronbi is a robotics engineer in Beirut, Lebanon: ROS 2 autonomy for a landmine robot, an autonomous race car, drones, SLAM, sensor fusion and control.',
    definition:
      'Connecting sensing and estimation to a physical system that must act under timing and hardware constraints.',
    intro: [
      'I’m a robotics engineer in Beirut, Lebanon, with a mechatronics degree from Rafik Hariri University. The part I like most is the join between seeing and moving: a sensor says something about the world, and a machine has to act on it in time.',
      'The largest robot here is the landmine detection and extraction rover, field-tested with the Lebanese Armed Forces. I led all its software on ROS 2: LiDAR SLAM in 2D and then 3D, navigation, detection, and the arm’s kinematics. The smallest is an Arduino that follows a lamp. Between them are a race car that came second at the World Robot Olympiad in Lebanon, a 5-inch drone, a quadrotor that keeps flying after losing a rotor in simulation, and a dashboard that shows what an IMU is really measuring.',
      'I also help other people build theirs. I organized RHU’s robotics competitions, including Lebanon’s first IEEE Micromouse, and mentored teams for the World Robot Olympiad.',
      'If you’re building a robot, or trying to find out whether you can, write to me at [ramykronby@gmail.com](mailto:ramykronby@gmail.com).',
    ],
    questions: [
      'Which projects fuse perception with real actuation?',
      'How does perception timing interact with control cadence?',
      'What has Rami Kronbi actually deployed near a sensor?',
    ],
  },
  {
    slug: 'drones',
    title: 'Drones',
    metaTitle: 'Drone engineer in Lebanon — Rami Kronbi',
    metaDescription:
      'Rami Kronbi is a drone engineer in Beirut, Lebanon: a 5-inch FPV quadcopter built from scratch, rotor-fault recovery, Betaflight and PX4 fixes, and aerial imaging.',
    definition:
      'Building, tuning and simulating multirotors, and getting more out of what their cameras see.',
    intro: [
      'I’m an engineer in Beirut, Lebanon, and drones are where my fields meet: control, embedded systems and vision, on a machine that falls if any of them is late.',
      'I designed and built a 5-inch carbon-fiber quadcopter, sized from its thrust, weight and current, and tuned it in Betaflight through GPS and return-to-home. In simulation I taught a quadrotor to notice a lost rotor within tens of milliseconds and fly on. I’ve sent small fixes upstream to Betaflight and PX4, and turned the whole path into a course, from a first PID loop to that quadrotor.',
      'The other half is what the drone sees. Thermal super-resolution sharpens a thermal camera’s picture on a Jetson carried on board, and aerial super-resolution does it for live video or a whole orthomosaic, keeping the map coordinates.',
      'If you’re building a drone, or have footage that needs to show more, write to me at [ramykronby@gmail.com](mailto:ramykronby@gmail.com).',
    ],
    questions: [
      'Which drones has Rami Kronbi built?',
      'What happens when a quadrotor loses a rotor?',
      'How can drone imagery be sharpened without losing its georeferencing?',
    ],
  },
  {
    slug: 'embedded-systems',
    title: 'Embedded systems',
    metaTitle:
      'Embedded systems engineer in Lebanon — Rami Kronbi',
    metaDescription:
      'Rami Kronbi is an embedded systems engineer in Beirut, Lebanon: Arduino, ESP32, flight controllers and Jetson, real-time control, sensors, and the easyPID library.',
    definition:
      'Software and control designed around real devices, bounded compute, sensors, timing, and actuators.',
    intro: [
      'I’m an embedded systems engineer in Beirut, Lebanon, and most of what I build ends up on a small board that has to sense, decide and act on time: an Arduino, an ESP32, a flight controller, a Jetson. The algorithm is rarely the hard part. The hard part is everything around it: a loop that has to run at a fixed rate, an output that hits its limit, a sensor whose noise you have to measure before you can trust it.',
      'The projects below go roughly from small to large. Two early Arduino loops, one hitting targets with bursts of water and one following a light on two axes, made error, overshoot and settling things I could watch. easyPID is a PID controller as a library that doesn’t care which board it runs on, with the parts a real loop needs: timing, anti-windup and a filtered derivative.',
      'The race car splits the work between a Jetson Nano that sees and an Arduino Mega that steers, and the BEMO desk puts a camera in front of an ESP32 that moves the desk. On the 5-inch drone the inner loops are Betaflight’s, so my work was sizing the propulsion and power, tuning, and testing GPS and the radio link. The star tracker’s ESP32 times every microstep from the exact geometry of the mechanism, and the IMU test bench measures what a sensor needs before it goes into a system.',
      'Some of it goes back upstream: in Betaflight, my fix to the Redpine radio driver’s debug output is merged, and one for short flash reads is approved and waiting to merge. And the drone-control bootcamp puts the whole stack into seven evenings, from PID on an RC circuit to a quadrotor that survives losing a rotor; it’s ready for its first cohort.',
      'If you have a board that has to sense, decide and act on time, write to me at [ramykronby@gmail.com](mailto:ramykronby@gmail.com).',
    ],
    questions: [
      'Which embedded control systems has Rami Kronbi built?',
      'Where does reusable open-source code live?',
      'How are timing and saturation treated as first-class concerns?',
    ],
  },
  {
    slug: 'control-systems',
    title: 'Control systems',
    metaTitle:
      'PID and control systems engineering — Rami Kronbi',
    metaDescription:
      'PID and control work by Rami Kronbi, an engineer in Beirut: the easyPID Arduino library, drone tuning, rotor-fault recovery and a seven-evening control course.',
    definition:
      'Measuring error and driving physical behavior predictably despite noise, delay, saturation, and imperfect mechanics.',
    intro: [
      'Most of my control work starts with PID, because most machines do. easyPID is my Arduino library for it, in the Arduino Library Manager, with the parts the textbook equation leaves out: timing, anti-windup, a filtered derivative, and an optional relay autotuner.',
      'I learned it on machines I could watch: a light tracker on two axes, the steering of a race car, a 5-inch drone tuned in Betaflight. Rotor-fault recovery goes the furthest, with a Kalman estimator, a CUSUM detector and a yaw-relaxed controller that keep a quadrotor flying after it loses a rotor, in simulation. The star tracker goes the other way: its error is pure geometry, so the ESP32 removes it by timing every microstep.',
      'I put all of it into a course of seven evenings, from PID on an RC circuit to that quadrotor. It’s designed and ready for its first cohort.',
      'If something you built won’t settle, or you’d like to run the course, write to me at [ramykronby@gmail.com](mailto:ramykronby@gmail.com).',
    ],
    questions: [
      'Where has PID control been applied end to end?',
      'How is saturation handled in practice?',
      'Which projects expose per-term controller state for tuning?',
    ],
  },
  {
    slug: 'edge-ai',
    title: 'Edge AI',
    metaTitle:
      'Edge AI on Jetson, Raspberry Pi and phones — Rami Kronbi',
    metaDescription:
      'Edge AI projects by Rami Kronbi in Beirut: real-time thermal super-resolution on a Jetson Orin, sign language recognition on phones and a Raspberry Pi 5, and more.',
    definition:
      'Running machine-learning inference near the sensor, where latency, power, memory, and reliability constrain the model.',
    intro: [
      'Edge AI means the model runs beside the sensor, on a board with little power and no time to spare. My projects here run on NVIDIA Jetson boards, a Raspberry Pi 5, and phones.',
      'Thermal super-resolution runs at 20 to 30 frames a second on a Jetson Orin carried by a drone, faster than a thermal camera delivers them. OmniSign reads Lebanese Sign Language on a phone, or offline on a small board. The emotion-recognition prototype ran on a Jetson Orin Nano, as a support tool for children with autism.',
      'If you have a model that works on a desktop and has to work on a machine, write to me at [ramykronby@gmail.com](mailto:ramykronby@gmail.com).',
    ],
    questions: [
      'Which models has Rami Kronbi deployed on Jetson-class hardware?',
      'What speed and quality figures are attached to which hardware?',
      'How is “real time” bounded by hardware and input size?',
    ],
  },
  {
    slug: 'open-source-engineering',
    title: 'Open-source engineering',
    metaTitle:
      'Open-source robotics and vision tools by Rami Kronbi',
    metaDescription:
      'Open-source tools by Rami Kronbi: the easyPID Arduino library, an IMU dashboard, crack measurement and 360° stitching in Python, and fixes to Betaflight and PX4.',
    definition:
      'Software whose implementation, usage, limits, and contribution path are publicly inspectable.',
    intro: [
      'These are the tools I’ve published for other people to use, each with its code and its limits written down. easyPID installs from the Arduino Library Manager. The IMU dashboard has a live demo that runs in the browser with no hardware. The crack toolkit and the 360° stitcher are Python you can run from a terminal.',
      'Some of my work goes into other people’s projects instead: small, tested fixes to Betaflight, PX4 and OpenFront.',
      'If you use one of these and something breaks, open an issue on GitHub or write to me at [ramykronby@gmail.com](mailto:ramykronby@gmail.com).',
    ],
    questions: [
      'Which of Rami Kronbi’s libraries and packages are public?',
      'Where are the tests, documentation, and CLI contracts?',
      'What are the stated limits of each release?',
    ],
  },
  {
    slug: 'applied-ai',
    title: 'Applied AI',
    metaTitle:
      'Applied AI and machine learning in Lebanon — Rami Kronbi',
    metaDescription:
      'Applied AI by Rami Kronbi, a machine-learning and computer-vision developer in Beirut: retinal screening, sign language, content checks and image enhancement.',
    definition:
      'Model-driven software embedded in a defined workflow with review, safety, and operational constraints.',
    intro: [
      'I build machine-learning and vision pipelines for clients from Beirut, and most of what I’ve learned is that the model is one step in somebody’s work. What matters is what happens around it: who checks its answer, and what it does when it isn’t sure.',
      'Basira has three models read every retinal image and leaves the decision to a doctor. Bsheel’s proof checks started in shadow mode, recording what they would have decided while a person still decided. The aerial model is scored on the detail it invents as well as the detail it recovers.',
      'If you have a decision that could use a model, and people who will live with its mistakes, write to me at [ramykronby@gmail.com](mailto:ramykronby@gmail.com).',
    ],
    questions: [
      'Where do models sit inside a larger workflow?',
      'How is deterministic policy separated from model output?',
      'What safety boundaries are explicit in each project?',
    ],
  },
  {
    slug: 'civic-technology',
    title: 'Civic technology',
    metaTitle:
      'Civic technology in Lebanon — Rami Kronbi',
    metaDescription:
      'Public-interest engineering by Rami Kronbi in Lebanon: road-speed audits from one camera, and essays on building AI for society, beside R&D work at CNRS-L.',
    definition:
      'Public-interest software designed around access, accountability, and institutions.',
    intro: [
      'At CNRS-L, Lebanon’s National Council for Scientific Research, I build projects for the Lebanese government. This page is the part I do on my own: tools and essays for the public good.',
      'The road-speed audit takes one fixed camera and gives a street its average speed, its V85 and its share of drivers over the limit, each with its uncertainty. It has been tested on simulated video, not yet on a real road, so if you’re a municipality or a road-safety group with a street in mind, I’d like to hear from you: [ramykronby@gmail.com](mailto:ramykronby@gmail.com).',
    ],
    questions: [
      'Which civic tools has Rami Kronbi built?',
      'How is provenance treated as a product feature?',
      'Where does each project draw its own limits?',
    ],
  },
  {
    slug: 'teaching-and-community',
    title: 'Teaching and community',
    metaTitle:
      'Robotics mentor and speaker in Lebanon — Rami Kronbi',
    metaDescription:
      'Rami Kronbi mentors and speaks on robotics and AI in Lebanon: INJAZ, NASA Space Apps Beirut, National Physics Day, GDG DevFest, and robotics competitions at RHU.',
    definition:
      'Mentoring, teaching, and organizing: the work done with people rather than for them.',
    intro: [
      'I’ve taught and mentored in Lebanon since 2021. For four years I was lead technical organizer of NASA Space Apps Beirut, with 250 to 400 participants a year, and teams I mentored reached the global top 10 six times. In 2026 I mentored two school teams at INJAZ, and both won awards.',
      'At RHU I was a lab and teaching assistant, organized the robotics competitions, and founded National Physics Day across four universities. I’ve spoken at GDG DevFest Tripoli about running multimodal assistants on small hardware.',
      'If you run a school, a club or a hackathon and want a mentor or a speaker, write to me at [ramykronby@gmail.com](mailto:ramykronby@gmail.com).',
    ],
    questions: [
      'Who has Rami Kronbi mentored?',
      'Which communities and events has he organized?',
      'Where has he spoken or taught?',
    ],
  },
  {
    slug: 'local-first-software',
    title: 'Local-first software',
    metaTitle: 'Local-first software — Rami Kronbi',
    metaDescription:
      'Applications that keep their primary workflow and data usable on the user’s machine rather than depending on a remote service.',
    definition:
      'Applications that keep their primary workflow and data usable on the user’s machine rather than depending on a remote service.',
    questions: [
      'What does local-first mean in each project?',
      'How is backup and export handled?',
      'Where do model providers stay under the user’s control?',
    ],
  },
]

export const topicMap = Object.fromEntries(topics.map((t) => [t.slug, t]))

export function getTopic(slug: string): typeof topics[number] | undefined {
  return topicMap[slug]
}
