import img1 from '../images/img1.png';
import img2 from '../images/img2.png';
import img3 from '../images/img3.png';
import img4 from '../images/img4.png';
import img5 from '../images/img5.png';
import img6 from '../images/img6.png';
import img7 from '../images/img7.png';
import img8 from '../images/img8.png';

export const projectFilters = [
  'All',
  'PCB Design',
  'Power Electronics',
  'EV',
  'Solar',
  'LED',
  'Automation',
];

export const projects = [
  {
    id: 'led-reflector-board',
    relatedServices: ['led-pcb', 'pcb-design', 'reflector-circuit'],
    name: 'LED Reflector Circuit Board',
    category: 'LED',
    tags: ['LED', 'PCB Design'],
    application: 'Reflector-based LED fixtures',
    tech: ['Constant-current drive', 'Custom LED layout'],
    description:
      'LED board and driver arrangement designed around a reflector housing.',
    enquiry: 'For a similar reflector board, share the housing dimensions, LED arrangement, supply conditions and intended light output. The design review can address driver requirements, mounting and available heat paths.',
    review: 'Agree the board outline, electrical interface and light-output acceptance requirements before prototype approval.',
    variant: 'led',
    image: img1,
  },

  {
    id: 'smps-charger-pcb',
    relatedServices: ['smps-charger-circuit', 'custom-power-electronics', 'pcb-design', 'custom-circuit-development'],
    name: 'SMPS Charger Circuit PCB',
    category: 'Power Electronics',
    tags: ['Power Electronics', 'PCB Design'],
    application: 'Battery charging',
    tech: ['Switch-mode power stage', 'Feedback regulation'],
    description:
      'Switch-mode charger circuit with protection stages and a power-oriented PCB layout.',
    enquiry: 'For a new charger project, share the input supply, battery type, charging requirements, enclosure constraints and applicable product standards. Confirm whether the scope is circuit development, PCB layout or prototype evaluation.',
    review: 'Agree product-specific charging, thermal and safety verification requirements; the example does not establish compliance or operating ratings.',
    variant: 'power',
    image: img2,
  },

  {
    id: 'ev-charger-board',
    relatedServices: ['ev-charger-circuit', 'custom-power-electronics', 'pcb-design'],
    name: 'EV Charger Control Board',
    category: 'EV',
    tags: ['EV', 'Power Electronics'],
    application: 'Electric scooty battery charging',
    tech: ['Charge control', 'Protection circuits'],
    description:
      'Charger circuit design for electric two-wheeler battery packs.',
    enquiry: 'For an electric two-wheeler charging requirement, provide the battery and BMS specifications, charger interface, intended operating conditions and applicable standards. Define the required design deliverables before estimating the work.',
    review: 'Confirm the battery and charger interface, acceptance criteria and responsibilities for product-level testing.',
    variant: 'power',
    image: img3,
  },

  {
    id: 'solar-mppt-board',
    relatedServices: ['solar-mppt', 'custom-power-electronics'],
    name: 'Solar MPPT Controller Board',
    category: 'Solar',
    tags: ['Solar', 'Power Electronics'],
    application: 'Solar-to-battery charging',
    tech: ['MPPT control', 'Voltage and current sensing'],
    description:
      'Maximum power point tracking controller circuit for solar charging.',
    enquiry: 'For a similar controller, share the solar module specifications, battery system, intended operating conditions and enclosure dimensions. Discuss whether control-circuit development, sensing interfaces or a board revision is required.',
    review: 'Agree the expected operating range and evaluation conditions before approving the controller design.',
    variant: 'solar',
    image: img4,
  },

  {
    id: 'running-indicator-board',
    relatedServices: ['led-pcb', 'running-indicator-circuit'],
    name: 'Running Indicator LED Board',
    category: 'LED',
    tags: ['LED', 'PCB Design'],
    application: 'Sequential indicator lighting',
    tech: ['Sequencing logic', 'LED drive stages'],
    description:
      'Sequencing circuit for running and chasing LED indicators.',
    enquiry: 'For a custom indicator, share the fixture dimensions, desired sequence, trigger and reset behaviour, supply conditions and LED arrangement. Where programmable control is needed, define the timing and functional requirements.',
    review: 'Agree the visual sequence, board fit and intended functional tests; firmware requirements depend on the selected control approach.',
    variant: 'led',
    image: img5,
  },

  {
    id: 'matrix-led-board',
    relatedServices: ['led-pcb', 'matrix-led-circuit', 'custom-circuit-development'],
    name: 'Matrix LED Display Board',
    category: 'LED',
    tags: ['LED', 'PCB Design'],
    application: 'Display and signage panels',
    tech: ['Row-column scanning', 'Modular layout'],
    description:
      'Matrix LED circuit with scanning drive for pattern displays.',
    enquiry: 'For a matrix display project, provide the display dimensions, row and column arrangement, intended patterns, brightness requirements and control interface. Clarify whether new firmware or only a circuit and PCB design is required.',
    review: 'Confirm display behaviour, mechanical fit and the evaluation criteria for the agreed design.',
    variant: 'matrix',
    image: img6,
  },

  {
    id: 'pid-controller-board',
    relatedServices: ['pid-controller', 'circuit-design', 'custom-circuit-development'],
    name: 'PID Controller Board',
    category: 'Automation',
    tags: ['Automation', 'PCB Design'],
    application: 'Temperature and process regulation',
    tech: ['Sensor conditioning', 'PID control loop'],
    description:
      'PID-based controller circuit with sensor input and output stage.',
    enquiry: 'For a process controller, provide the sensor and load information, process requirements, available supply and required control behaviour. Describe the interfaces and enclosure constraints rather than assuming a particular controller implementation.',
    review: 'Define normal operating conditions, response requirements and the agreed acceptance tests for the intended process.',
    variant: 'control',
    image: img7,
  },

  {
    id: 'metering-board',
    relatedServices: ['metering-circuits', 'circuit-design'],
    name: 'Metering Circuit Board',
    category: 'Automation',
    tags: ['Automation', 'PCB Design'],
    application: 'Voltage and current measurement',
    tech: ['Signal conditioning', 'Display interface'],
    description:
      'Measurement and metering electronics with conditioned sensing inputs.',
    enquiry: 'For a custom metering board, provide the measurement range, required accuracy, display or communication requirements and intended operating environment. Confirm the input interface and the documentation needed for the design handover.',
    review: 'Agree how the intended measurement accuracy and interface behaviour will be evaluated at the prototype stage.',
    variant: 'control',
    image: img8,
  },
];
