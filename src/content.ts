/** Project copy carried over from ericwu.work. Notes are still placeholder. */

export type Link = {
  label: string
  href: string
}

export type Project = {
  contribution?: string
  category: 'electromechanical' | 'software'
  photoGroups?: Entry['photoGroups']
  devpostUrl?: string
  slug: string
  title: string
  blurb: string
  year: string
  /** Path under public/, e.g. '/boxbots.jpg'. */
  image?: string
  /** YouTube *embed* URL. Takes the place of `image` on the detail page. */
  video?: string
  /** 4:3 tile for the projects grid. `line` is a matching line drawing shown on hover. */
  tile?: { src: string; line?: string; fit?: 'contain' | 'cover' }
  /** Collaborators, write-ups, repos — anything worth linking beside the prose. */
  links?: Link[]
  body: (string | (string | Link)[])[]
}

/**
 * A dated entry. Shared shape behind both /notes and /work — `title` is the
 * role for work and the headline for notes, and `org` is where it happened,
 * which notes simply leave off.
 */
export type Entry = {
  summary?: string
  image?: string
  imageAlt?: string
  slug: string
  title: string
  date?: string
  readingList?: (Link & { author: string; note?: string })[]
  /** Employer, team or publication. Rendered beside the date. */
  org?: string
  /** Optional link for `org`; only followed on the detail page. */
  orgUrl?: string
  /** Org logo, a path under public/ — shown at the right of the list row. */
  logo?: string
  logoStyle?: 'shield' | 'uwfe'
  photoGroups?: {
    afterParagraph: number
    layout?: 'two-over-one' | 'fixed-columns' | 'schematics' | 'pcb'
    heading?: string
    photos: { src: string; alt: string; caption: string; width: number; height: number; cropBottom?: number; maxWidth?: number }[]
  }[]
  body: (string | (string | Link)[])[]
}

/** Schematic gallery shared by the research and project write-ups. */
export const researchPhotos: NonNullable<Entry['photoGroups']> = [{
  afterParagraph: 2,
  layout: 'schematics',
  photos: [
    { src: '/smart-tatami-power-pico.png', alt: 'Smart Tatami power supply and Raspberry Pi Pico schematic', caption: '', width: 1584, height: 1224 },
    { src: '/smart-tatami-bias-row-select.png', alt: 'Smart Tatami bias and row selection schematic', caption: '', width: 1584, height: 1224 },
    { src: '/smart-tatami-adc-output.png', alt: 'Smart Tatami ADC output schematic', caption: '', width: 1584, height: 1224 },
    { src: '/smart-tatami-input-protection.png', alt: 'Smart Tatami input protection schematic', caption: '', width: 1584, height: 1224 },
  ],
}]

export const projects: Project[] = [
  {
    slug: 'smart-tatami',
    tile: { src: '/tiles/smart-tatami.webp', line: '/tiles/smart-tatami-line.webp', fit: 'contain' },
    contribution: 'velostat sensor array and custom pcb design in altium.',
    image: '/smart-tatami-enclosure-thumb.png',
    photoGroups: [
      {
        afterParagraph: 3,
        layout: 'pcb',
        photos: [
          { src: '/smart-tatami-pcb-3d-transparent.png', alt: '3D view of the Smart Tatami PCB with a Raspberry Pi Pico, terminal blocks, and sensor circuitry.', caption: '3d board view', width: 948, height: 1146, maxWidth: 270 },
          { src: '/smart-tatami-pcb-layout-transparent.png', alt: 'Smart Tatami PCB layout showing copper routing, component footprints, and the board outline in Altium.', caption: 'pcb layout and routing', width: 943, height: 1152, maxWidth: 270 },
          { src: '/smart-tatami-enclosure-transparent.png', alt: 'White 3D printed L-shaped enclosure for the Smart Tatami PCB, with wire slots on the side and labelled lid openings.', caption: '3d printed enclosure', width: 1082, height: 652 },
          { src: '/smart-tatami-enclosure-open-transparent.png', alt: 'Exploded view of the Smart Tatami enclosure with the lid lifted off the PCB inside the base.', caption: 'pcb inside the enclosure', width: 1100, height: 1024 },
        ],
      },
      ...researchPhotos,
    ],
    category: 'electromechanical',
    title: 'smart tatami',
    year: 'sep 2026 - present',
    blurb: 'a pressure-sensing judo mat. undergraduate research @ university of waterloo',
    body: [
      "i'm developing a pressure-sensing judo mat to measure contact location and relative force during throws. the sensor data will complement multi-camera pose estimation to connect body movement with contact on the mat.",
      "my focus is the sensing electronics: a velostat sensor array and a custom pcb i'm designing in altium. the board uses a microcontroller, multiplexers, an adc, and signal-conditioning circuitry to scan and read the array.",
      "i'm starting with a 2 by 2 m prototype, targeting foot-level pressure resolution. the modular design is intended to scale to a full 10 by 10 m mat.",
    ],
  },
  {
    slug: 'omni-assist',
    tile: { src: '/tiles/omni-assist.webp', line: '/tiles/omni-assist-line.webp', fit: 'contain' },
    contribution: 'wheel hubs, motor mounts, and ratcheting clamps in solidworks; motor electronics and frame assembly.',
    category: 'electromechanical',
    devpostUrl: 'https://devpost.com/software/omni-assist',
    title: 'omni-assist',
    year: 'mar 2026',
    image: '/omniassist.jpg',
    photoGroups: [
      { afterParagraph: 0, layout: 'two-over-one', photos: [
        { src: '/omni-assist-demo.gif', alt: 'Close-up of the Omni Assist ratcheting clamp attached to a chair frame.', caption: 'omni-assist\'s ratcheting clamps!', width: 480, height: 270 },
        { src: '/omni-assist-build.gif', alt: 'A chair fitted with the Omni Assist motorized attachment moving across the room.', caption: 'omni-assist\'s mecanum drive in action!', width: 480, height: 270 },
        { src: '/omniassist.jpg', alt: 'The Omni Assist wheelchair attachment.', caption: '', width: 1024, height: 778 },
      ] },
    ],
    blurb: 'a device that makes any chair autonomous. 1st in hardware & best use of viam @ YHack',
    body: [
      'built an autonomous navigation attachment that locks onto any standard wheelchair and drives it to spoken destinations like "take me to the door." The system ran three concurrent loops: a voice loop parsing speech into goal coordinates through ElevenLabs and an Anthropic LLM, a 10–20 Hz planning loop combining A* global planning with DWA + potential-field local control over a 4-layer spatial memory (LiDAR occupancy, ORB-feature landmarks, dynamic obstacle priors, learned traversal cost), and a 50–100 Hz motor loop on an Arduino Mega. The attachment clamps onto the wheelchair frame via a friction-drive mechanism, so the chair still works manually at any time.',
      'i was responsible for the electromechanical portion of this project. i used SolidWorks to design and 3d print wheel hubs, motor mounts, and the ratcheting clamp design that allows it to attach to almost any chair. two lipo batteries were wired in series to four VNH5019 motor drivers, all controlled by an arduino mega. the frame was built with scrap aluminium extrusions with holes drilled into them to attach the wheels and ratcheting systems.',
    ],
  },
  
  {
    slug: 'autonomous-self-driving-robot',
    contribution: 'lidar costmap and path planning in ros2, containerized in docker.',
    category: 'software',
    title: 'autonomous self driving robot',
    year: 'jan 2026',
    // Still for the list view; the detail page shows the video instead.
    image: '/autonomous-robot.jpg',
    video: 'https://www.youtube.com/embed/ch-srK1s9WU',
    blurb:
      'a ros2 assignment for a self-navigating vehicle',
    body: [
      'I built a modular autonomy stack for a small-scale autonomous vehicle, focused on real-time environment mapping and path planning. This included a custom costmap that fused simulated LiDAR data with obstacle inflation to create a reliable navigable map of the surroundings.',
      'I then implemented a graph-based planner to generate efficient, collision-free routes, tuning parameters like map resolution and safety margins to balance smooth motion and performance.',
      'Containerized in Docker and visualized in Foxglove.',
    ],
  },
  {
    slug: 'waterloowash',
    category: 'software',
    devpostUrl: 'https://devpost.com/software/waterloowash',
    title: 'waterloowash',
    year: 'dec 2025',
    image: '/waterloowash.png',
    blurb: 'a free website that makes doing the laundry at waterloo easier. 1st place @ figma hackathon',
    body: [
      ["We (Eric and ", { label: 'Ryan', href: 'https://wangdynasty.ca' }, ") have had some crazy issues using laundry spaces in Waterloo. From flooded washers to waiting for over an hour for a free dryer at 3 AM, we've experienced it all. Because of this trauma, we really wanted to make an app that solves our issues. Doing laundry is such a mundane, boring, and oftentimes a time-wasting task, especially for first years. With our app, we gamified the chore of laundry, turning it into an interactive, community-based platform to improve communication, and most importantly save time."],
      'This app, WaterlooWash, was created using Figma and Figma Make. Full app implementation coming soon.',
    ],
  },
  {
    slug: 'arduino-arcade-machine',
    tile: { src: '/tiles/arcade-machine.webp', line: '/tiles/arcade-machine-line.webp', fit: 'contain' },
    contribution: 'sensor and motor mounts in solidworks, plus wiring and programming the dispensing door.',
    category: 'electromechanical',
    devpostUrl: 'https://devpost.com/software/skee-bidi',
    title: 'arduino arcade machine',
    year: 'nov 2025',
    image: '/boxbots.jpg',
    photoGroups: [
      { afterParagraph: 0, layout: 'two-over-one', photos: [
        { src: '/arcade-wiring.jpg', alt: 'Arduino boards, breadboards, motor drivers, and an ultrasonic sensor wired together on a work table.', caption: 'wiring and testing the arduinos.', width: 900, height: 1200 },
        { src: '/arcade-electronics.jpg', alt: 'Arduino controllers and wiring installed inside the cardboard arcade machine.', caption: 'the electronics inside the machine.', width: 1200, height: 900 },
        { src: '/boxbots.jpg', alt: 'The completed cardboard skee-ball arcade machine.', caption: '', width: 1200, height: 1600, maxWidth: 260 },
      ] },
    ],
    blurb: 'a skee-ball machine made with scrap cardboard and 3d printed parts. 1st in game track @ boxbots hackathon',
    body: [
      'Won the Best Game award at the BoxBots hackathon, which was actually my very first hackathon! My team and I built Skee-bidi, an arcade-style skee-ball machine created purely out of cardboard. Our fully automated design featured three Arduino microcontrollers communicating over I²C, enabling synchronized data transfer between the sensors, the timer, and the scorekeeping displays. For ball detection, we integrated both infrared and ultrasonic sensors.',
      'I was responsible for developing the CAD models in SolidWorks for this project, which included designing custom mounts for the IR and ultrasonic sensors, as well as a dedicated DC motor mount and the dispensing door assembly. Beyond the mechanical design, I also handled the wiring and programming of the motor controller for the dispensing door, integrating it seamlessly into our I²C communication network.',
    ],
  },
  {
    slug: 'vex-robotics',
    tile: { src: '/tiles/vex-robotics.webp', line: '/tiles/vex-robotics-line.webp', fit: 'contain' },
    contribution: 'robot cad in fusion 360, custom laser-cut parts, and tightly packaged odometry pods.',
    blurb: 'robot CAD and mechanical design. provincial champions and worlds competitors in 2024.',
    title: 'vex robotics',
    category: 'electromechanical',
    image: '/vex-robot.webp',
    year: 'high school',
    body: [
      'i competed in high school V5RC in alberta with team 3388c, where i was responsible for CAD and robot design. we won provincials and attended worlds in 2024.',
      'i learned fusion 360 from the ground up and designed custom laser-cut parts to solve our robot\'s mechanical design challenges. our worlds robot used a winch mechanism to pull itself onto the bar for extra points.',
      'i also designed x-y odometry pods for a thin drivetrain with very little free space. i iterated on the design dozens of times to fit the pods around the drive motors and each other.',
    ],
    photoGroups: [
      { afterParagraph: 0, layout: 'fixed-columns', photos: [
        { src: '/vex-worlds-climb.gif', alt: 'The Worlds robot lifting itself onto the bar with its winch climbing mechanism.', caption: 'our worlds robot climbing mechanism in action!', width: 400, height: 225 },
        { src: '/vex-solo-awp.gif', alt: 'Our VEX robot running a solo autonomous win point routine on the practice field.', caption: 'our solo autonomous win point routine.', width: 480, height: 360 },
        { src: '/vex-odometry.webp', alt: 'CAD design of the first iteration of the odometry pods.', caption: 'the first iteration of our odometry pods!', width: 985, height: 937 },
        { src: '/vex-odometry-installed.png', alt: 'Underside CAD view showing the odometry pods fitted between the drivetrain motors.', caption: 'bottom view of our provincial robot', width: 1104, height: 1273 },
        { src: '/vex-worlds-robot.webp', alt: 'Team 3388C Worlds robot with its metal frame, blue team panels, and climbing mechanism.', caption: 'our worlds robot.', width: 1792, height: 2112 },
        { src: '/vex-robot.webp', alt: 'CAD rendering of the VEX competition robot.', caption: 'the provincial robot, designed in fusion 360 with custom laser-cut parts.', width: 1961, height: 1063 },
        { src: '/vex-drivetrain.webp', alt: 'CAD overview of the custom laser-cut robot parts.', caption: 'an overview of all the laser-cut parts i designed.', width: 660, height: 1147 },
      ] },
    ],
  },
]

/** Personal notes and reading lists. */
export const notes: Entry[] = [
  {
    slug: 'short-stories-i-found-interesting',
    title: 'short stories i found interesting',
    readingList: [
      { label: 'the egg', href: '/the-egg.html', author: 'andy weir' },
      { label: 'the last question', href: '/the-last-question.html', author: 'isaac asimov' },
      { label: 'three days of happiness', href: 'https://vgperson.com/other/mangaviewer.php?m=3', author: 'sugaru miaki', note: 'longer, but 100% worth the read' },
      { label: 'the end poem', href: '/end-poem.html', author: 'julian gough' },
    ],
    body: [],
  },
]

/** Work experience and engineering teams. */
export const work: Entry[] = [
  {
    slug: 'undergraduate-researcher',
    photoGroups: researchPhotos,
    summary: 'developing a pressure-sensing judo mat to measure contact location and relative force.',
    title: 'undergraduate researcher',
    org: 'university of waterloo',
    logo: '/waterloo-shield.svg',
    logoStyle: 'shield',
    date: 'sep 2026 - present',
    body: [
      "i'm developing a pressure-sensing judo mat to measure contact location and relative force during throws. the sensor data will complement multi-camera pose estimation to connect body movement with contact on the mat.",
      "my focus is the sensing electronics: a velostat sensor array and a custom pcb i'm designing in altium. the board uses a microcontroller, multiplexers, an adc, and signal-conditioning circuitry to scan and read the array.",
      "i'm starting with a 2 by 2 m prototype, targeting foot-level pressure resolution. the modular design is intended to scale to a full 10 by 10 m mat.",
    ],
  },
  {
    slug: 'spyder-controls',
    summary: 'pcba test fixtures. over 70% fewer false failures.',
    title: 'electromechanical engineering intern',
    org: 'spyder controls',
    orgUrl: 'https://www.spydercontrols.com/',
    logo: '/spyder-controls.png',
    date: 'summer 2026',
    body: [
      'as one of three electromechanical engineers at spyder controls, i was responsible for designing, building, and troubleshooting test fixtures for PCBA validation. ',
      'the test fixtures were designed in CorelDraw, and were made primarily of laser cut acrylic/acetal. ',
      "a great example of a test fixture that i worked extensively on was for spyder's  SSP24 switch product. previous fixture iterations were slow, with lots of room for error and a high false-failure rate. By designing guider rods, a copper plated shield, pcb dies, and building a more robust top plate, i was able to cut down the false-failure rate by over 70%.",
      '(wip)'
    ],
  },
  {
    slug: 'watonomous',
    summary: 'humanoid mechanical design. 6 dof leg contributions and component selection.',
    title: 'humanoid team member',
    org: 'watonomous',
    orgUrl: 'https://www.watonomous.ca/projects/humanoid',
    logo: '/watonomous.png',
    date: 'summer 2026 - present',
    body: [
      'currently on the mechanical subteam for the humanoid. made contributions to the 6 DOF leg and was responsible for sourcing, researching and evaluating parts for design decisions',
      
    ],
  },
  {
    slug: 'waterloo-formula-electric',
    summary: 'designing and machining suspension parts for our electric race car.',
    title: 'suspension engineer',
    org: 'university of waterloo formula electric',
    logo: '/uwfe-icon.png',
    logoStyle: 'uwfe',
    date: 'sep 2025 - may 2026',
    photoGroups: [
      {
        afterParagraph: 0,
        photos: [
          { src: '/uwfe-potentiometer-mount.webp', alt: 'Grey 3D-printed potentiometer mount attached to the purple roll damper assembly.', caption: 'the redesigned potentiometer mount on the roll damper assembly.', width: 1215, height: 1620 },
        ],
      },
      {
        afterParagraph: 2,
        heading: 'in the machine shop',
        photos: [
          { src: '/uwfe-plate.webp', alt: 'Machined aluminium plate with six countersunk holes.', caption: 'aluminium plate with countersunk mounting holes.', width: 2880, height: 2160 },
          { src: '/uwfe-bracket.png', alt: 'Machined aluminium L-bracket with holes in both faces.', caption: 'an aluminium l-bracket after machining.', width: 688, height: 550 },
          { src: '/uwfe-lathe.webp', alt: 'Cylindrical workpiece held in a lathe chuck with a dial indicator against its surface.', caption: 'checking a workpiece on the lathe with a dial indicator.', width: 1215, height: 1620 },
          { src: '/uwfe-small-parts.png', alt: 'Small machined metal components held in a hand.', caption: 'a few of the smaller machined parts.', width: 358, height: 274 },
          { src: '/uwfe-drilling.png', alt: 'Drill bit aligned with a small workpiece held in the lathe chuck.', caption: 'a drilling setup on the manual lathe.', width: 517, height: 499 },
        ],
      },
    ],
    body: [
      "i worked on suspension components for waterloo's electric formula sae car. i redesigned the roll damper's 3d-printed potentiometer mount in solidworks to increase stiffness and improve measurement accuracy during calibration.",
      'i machined over 20 aluminium and steel components on manual mills and lathes, including spacers, plugs, top hats, plates, and l-brackets. the work involved drilling, reaming, tapping, and countersinking.',
      'i checked dimensions with calipers and micrometers, meeting tolerances as tight as ±0.05 mm.',
    ],
  },

]

export const findProject = (slug?: string) => projects.find((p) => p.slug === slug)
