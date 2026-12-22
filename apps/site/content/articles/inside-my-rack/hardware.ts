// Part codes match the assemblies in Homelab.glb. Front pins use the
// 600 × 600 poster. The rear pin follows the splitter in the live viewer.
export const hardware = [
  {
    id: 'rackmate-t2', part: '01', name: 'RackMate T2', role: 'Enclosure',
    note: 'The lab lives in a DeskPi RackMate T2, a 10-inch rack with 12U of mounting space. With a handle on each side, I can move the computers, network and backup power together and leave the wiring in place.',
    url: 'https://wiki.deskpi.com/rackmate/rackmate-t2/',
  },
  {
    id: 'router', part: '05', name: 'Beryl 7', role: 'Router',
    pin: [42, 131], point: [214, 214],
    note: 'When I move the rack, its network comes with it. The Beryl 7 keeps the same local DNS names and IP addresses for the machines inside. It’s also a Wi-Fi access point, so even at a remote site I can join the rack’s network and reach my services.',
  },
  {
    id: 'patch-panel', part: '06', name: 'Patch panel', role: '12 ports',
    pin: [42, 231], point: [182, 238],
    note: 'The top row of jacks is a shortcut to the back of the rack. The long cables stay put. When I want to change a connection, I can move one of the short white leads at the front.',
  },
  {
    id: 'switch', part: '07', name: 'PoE switch', role: 'Network',
    pin: [42, 338], point: [222, 283],
    note: 'The blue row below the patch panel is the switch. It connects the ThinkCentre and the Turing Pi to the network. PoE stands for Power over Ethernet. Follow the white cable around the back to see how it powers the router.',
  },
  {
    id: 'thinkcentre', part: '08B', name: 'ThinkCentre Tiny', role: 'Mini PC',
    pin: [558, 241], point: [290, 335],
    note: 'Look for the little red tab under the switch. That’s a whole Lenovo desktop on its side in a 3D-printed tray. Two short extensions bring the HDMI and Ethernet ports around from the back to the left of the computer.',
  },
  {
    id: 'cluster', part: '10', name: 'Turing Pi 2.5', role: 'Cluster',
    pin: [558, 370], point: [271, 384],
    note: 'The two upright boards look a bit like sticks of RAM. Each one is an RK1 computer with its own processor and memory. I’ve populated slots one and three, which leaves room for two more computers on the same board.',
  },
  {
    id: 'ups', part: '13', name: 'UPS', role: 'Backup power',
    pin: [558, 495], point: [280, 505],
    note: 'The plain black box at the bottom is the uninterruptible power supply. The outlets face the back of the rack. Its battery buys the computers time to shut down cleanly when the power goes out.',
  },
  {
    id: 'poe-splitter', part: '16', name: 'PoE splitter', role: 'Rear',
    pin: [558, 240], point: [300, 264], rear: true,
    note: 'See the little box between the switch and the ThinkCentre? One Ethernet cable brings it both power and data. The splitter sends them to the Beryl 7 through separate leads, so the router doesn’t need its own wall plug.',
  },
];
