// Buyer-focused guides complement the commercial service pages.
// relatedServices controls contextual links in both directions.
export const articles = [
  {
    slug: 'pcb-design-quote-cost-and-scope',
    category: 'PCB design',
    title: 'What should a PCB design quote include?',
    seoTitle: 'PCB Design Quote: Cost Factors & Scope Checklist | R2R Global',
    description: 'Compare PCB design quotations with a practical guide to engineering scope, cost factors, revision limits, prototype testing and manufacturing file handover.',
    excerpt: 'Understand what drives a custom PCB design quotation, what deliverables to compare and how to avoid surprises before approving a prototype.',
    published: '2026-12-30',
    primaryService: 'pcb-design',
    relatedServices: ['pcb-design', 'circuit-design', 'custom-circuit-development'],
    intro: 'Two PCB design quotations can look very different even when they refer to the same board. One may cover layout from an approved schematic; another may include component selection, circuit design, layout and prototype support. Before comparing prices, compare the work, deliverables and acceptance criteria.',
    sections: [
      {
        title: 'Define the engineering scope before comparing prices',
        paragraphs: [
          'For a new product, schematic development and PCB layout are separate tasks. The first establishes how the circuit should work; the second turns that circuit into a physical board. If you already have an approved schematic and component list, ask whether the quotation is for PCB layout design services only. If the circuit still needs development, quote that work separately.',
          'For an existing product revision, clarify whether the goal is replacing an unavailable component, fitting a new enclosure, addressing a test failure or changing the product function. An apparently small revision may affect routing, firmware or mechanical fit. Ask what is included in the engineering review.'
        ],
        bullets: ['Layout only: identify the approved schematic, footprints and electrical constraints supplied by the customer.', 'New design: agree the circuit requirements, schematic review and layout milestones.', 'Redesign: identify the existing board revision, the reason for change and the expected re-test.']
      },
      {
        title: 'Why custom PCB design costs vary',
        paragraphs: [
          'Price depends on engineering effort, board complexity and the level of verification required, not just the size of the board. A simple indicator board and a dense board with multiple interfaces can need different design reviews even if their dimensions are similar.',
          'Layer requirements, component density, connector placement, heat management, signal behaviour and manufacturing constraints can affect the work. For power or safety-critical designs, the applicable safety requirements and verification plan must be agreed for that specific product. Do not assume a generic design check establishes compliance.'
        ],
        bullets: ['Ask whether fabrication, assembly, shipping and component purchases are included or quoted separately.', 'Confirm how many review and revision cycles are included and what triggers an additional charge.', 'Separate engineering time from the cost of building and testing physical prototypes.']
      },
      {
        title: 'Compare the deliverables, not only the price',
        paragraphs: [
          'A screenshot or a rendered PCB is useful for review but is not a manufacturing package. Agree which native design files and output files you will receive, who will own them, and whether your manufacturing partner can use those formats.',
          'A fabrication package commonly includes board artwork such as Gerber files and drill data; assembly may also require a bill of materials and component position data. Confirm the exact file requirements with your fabricator or assembly partner. The official PCB editor documentation for KiCad is one reference for the different output types.'
        ],
        bullets: ['A schematic and the agreed board design revision.', 'PCB fabrication and drill files, plus assembly outputs when required.', 'Bill of materials with sufficient component identification for purchasing and review.', 'Any agreed editable project files, review notes, test results and handover documentation.'],
        source: { label: 'KiCad PCB Editor documentation — fabrication outputs', url: 'https://docs.kicad.org/9.0/en/pcbnew/pcbnew.html' }
      },
      {
        title: 'Set a prototype approval milestone',
        paragraphs: [
          'An electrical rules check or design rules check helps identify defined errors in the design data; it does not by itself prove that a physical board meets every product requirement. Agree what tests are needed on the prototype, what counts as a pass and who will perform the tests.',
          'For a new PCB, a practical approval milestone is a confirmed board revision, a manufacturing-ready package and agreed prototype test results. If an issue is discovered, identify whether it is a design correction, a manufacturing fault or a new requirement before approving additional work.'
        ]
      },
      {
        title: 'Request a quote with a clear project brief',
        paragraphs: [
          'If you are comparing PCB design services in India or Delhi NCR, send the same project brief to each shortlisted company. Describe the product function, planned quantity, board constraints, available design files and desired timeline. Ask each provider to respond against the same milestones so the proposals are comparable.',
          'R2R Global’s PCB design service page includes a separate project brief checklist that you can use to organise these requirements. Start with the information you have; mark the remaining points for discussion rather than guessing specifications.'
        ],
        link: { to: '/services/pcb-design#pcb-project-brief', label: 'Use the PCB design project brief checklist' }
      }
    ]
  },
  {
    slug: 'ic-programming-vs-firmware-development',
    category: 'Embedded electronics',
    title: 'IC programming vs firmware development: which do you need?',
    seoTitle: 'IC Programming vs Firmware Development | R2R Global',
    description: 'Learn when to request IC programming, microcontroller firmware development or embedded systems design, and what to prepare for a business project quote.',
    excerpt: 'Already have a HEX file, or need new control logic? Identify the right service, required inputs and acceptance checks before commissioning embedded work.',
    published: '2026-12-30',
    primaryService: 'ic-programming',
    relatedServices: ['ic-programming', 'microcontroller-programming', 'embedded-systems-development'],
    intro: 'An electronics manufacturer may ask for IC programming when it actually needs new firmware, or request firmware development when a validated programming image already exists. These are different engineering scopes. Choosing the right one helps you request a relevant quotation and avoid paying for unnecessary development.',
    sections: [
      {
        title: 'IC programming: load an existing authorised image',
        paragraphs: [
          'If the firmware is already developed, approved and suitable for the target programmable device, IC programming may be the right request. It involves preparing the correct device and programming data, writing the authorised image and performing the agreed verification.',
          'A HEX or binary file may be part of the input, depending on the device and tool. A file alone is not enough to confirm compatibility: the exact part number, device variant, configuration settings and board revision can matter. Do not assume a file from one model will work on another.',
          'Production programming tools can support operations such as writing and verifying device memory. Verification against programming data is not the same as testing the finished product’s functionality.'
        ],
        source: { label: 'Microchip MPLAB IPE — programming and verification', url: 'https://developerhelp.microchip.com/xwiki/bin/view/software-tools/ipe/production-mode/program-device/' },
        link: { to: '/services/ic-programming', label: 'Explore IC programming services' }
      },
      {
        title: 'Firmware development: create or change the behaviour',
        paragraphs: [
          'If your product needs new logic, a different interface, revised LED patterns, sensor handling or another change to behaviour, you need to define a firmware development scope. The developer needs requirements, hardware details and a way to test the intended behaviour.',
          'For an existing product, describe the current behaviour, the desired change and any approved source code or project files available. A programmed chip does not necessarily provide accessible source code. Work from material you own or have permission to use; agree access and ownership before starting.'
        ],
        bullets: ['Define inputs, outputs, operating states and expected behaviour.', 'Confirm the microcontroller, pin assignments, hardware revision and interfaces.', 'Agree deliverables: firmware image, source files if included, version information and test criteria.'],
        link: { to: '/services/microcontroller-programming', label: 'Explore microcontroller programming and firmware development' }
      },
      {
        title: 'When embedded systems development is the better fit',
        paragraphs: [
          'Some requirements cannot be resolved by changing software alone. For example, a new industrial controller may need both a circuit for the required inputs and outputs and firmware that manages the operating states. In that case, coordinate hardware and firmware development instead of treating programming as an isolated task.',
          'If you plan to hire an embedded programmer for a B2B project, state which parts of the hardware are fixed and which may change. Define how the programmer will access representative hardware and how the integrated system will be accepted. A scope covering both hardware and firmware should distinguish the two deliverables.'
        ],
        link: { to: '/services/embedded-systems-development', label: 'Explore embedded systems development' }
      },
      {
        title: 'Prepare the programming or development request',
        paragraphs: [
          'For existing-image programming, provide the exact device identification, an authorised release image, its version, any required device configuration, whether the chip is loose or mounted on the PCB, and the expected quantity. For new firmware, include the functional requirements and available hardware and source files instead.',
          'Before agreeing a production batch, establish a representative sample and a verification approach. If configuration or per-device data differ between units, specify how those differences should be handled. Confirm whether programming, a functional test, or both are included in the scope.'
        ],
        bullets: ['Existing image and known target device: discuss IC programming.', 'No suitable image or changed product logic: discuss firmware development.', 'New circuit plus code: discuss embedded systems development.', 'For any route: record the required version, test acceptance, quantity and timeline.']
      },
      {
        title: 'Choose a service for your business project',
        paragraphs: [
          'If you are looking for IC programming services near you in Delhi NCR, the first question is not just distance but whether the device and your required programming workflow can be supported. R2R Global is based in Ghaziabad and lists IC programming, microcontroller programming and embedded systems development as services. Share the device details and project scope before committing to a quotation.',
          'Avoid sending proprietary source code or production keys in an initial enquiry. First identify the part, requirements, expected volume and whether an approved image is available; arrange a suitable file-sharing process if detailed files are needed.'
        ]
      }
    ]
  },
  {
    slug: 'electronics-product-development-project-brief',
    category: 'Electronics R&D',
    title: 'How to prepare an electronics product development brief',
    seoTitle: 'Electronics Product Development: R&D Project Brief | R2R Global',
    description: 'Prepare a business brief for electronics R&D services: define product requirements, decide between a new design and redesign, and agree prototype milestones.',
    excerpt: 'A practical project brief for OEMs and other businesses commissioning a new circuit, custom PCB or embedded electronic product.',
    published: '2026-12-31',
    primaryService: 'custom-circuit-development',
    relatedServices: ['custom-circuit-development', 'circuit-design', 'pcb-design', 'embedded-systems-development'],
    intro: 'A useful electronics product development brief does not need to start with a chosen microcontroller or a finished schematic. It should explain the business requirement, expected product behaviour and constraints. These details help an electronics product development company decide what engineering work is necessary and what needs to be established before committing to a prototype.',
    sections: [
      {
        title: 'Decide whether you need new development or a redesign',
        paragraphs: [
          'For a new product, write down who will use it, what equipment it connects to and what problem it should solve. Avoid specifying a component simply because a familiar board uses it. Instead, identify fixed interfaces and constraints that the design must satisfy.',
          'For an existing product, document the current board revision, the reason for the change and the functions that must remain unchanged. A redesign requested to address obsolete components is a different problem from one requested to add functions or correct an intermittent fault.'
        ],
        bullets: ['New product: describe the intended function and constraints.', 'Redesign: identify the authorised existing design, the problem and the desired change.', 'Prototype refinement: share the observed behaviour and conditions under which it occurs.']
      },
      {
        title: 'A requirement matrix that a project team can actually use',
        paragraphs: [
          'For each requirement, record its purpose, expected behaviour, priority and how it will be checked. Distinguish mandatory requirements from preferences. Unknown values should be marked for discussion rather than filled with guesses.',
          'For example, an illustrative programmable LED indicator project might require predefined input states to produce distinct light patterns. The brief should specify which patterns are essential, which inputs trigger them and what should happen after a restart. It should also identify the physical space and the electrical interface to the host product. This is an example of requirement writing, not an R2R Global customer project or a fixed technical specification.'
        ],
        bullets: ['Product behaviour: inputs, outputs, operating states and expected responses.', 'Integration: connection points, physical dimensions and enclosure constraints.', 'Commercial requirements: expected volume, target component cost if known and target timeline.', 'Acceptance: measurable tests and who is responsible for providing representative equipment.'],
        link: { to: '/services/circuit-design', label: 'Discuss electronic circuit design services' }
      },
      {
        title: 'Separate hardware, firmware and enclosure responsibilities',
        paragraphs: [
          'An outsourced electronics project may involve several teams. Specify who provides the circuit requirements, who owns the mechanical design and who develops the firmware. A responsibility list helps avoid assumptions about tasks falling outside the agreed engineering scope.',
          'If a controller is involved, document its interfaces and decide whether firmware already exists or needs to be developed. Changes to hardware and firmware should be identified by revision so the correct combination is evaluated during prototype reviews.'
        ],
        link: { to: '/services/embedded-systems-development', label: 'Explore embedded systems development' }
      },
      {
        title: 'Agree milestone decisions before prototype development',
        paragraphs: [
          'A practical milestone is a decision point, not merely a delivery date. At the requirements stage, review known constraints and unresolved questions. At the design review stage, check the agreed design documentation. At the prototype stage, compare observed results against the acceptance criteria.',
          'Keep a short change log with the requirement affected, reason for change, revised deliverables and any effect on schedule or cost. Agree who can approve changes. Prototype approval does not establish production readiness or product-specific compliance; any further qualification must be planned separately.'
        ],
        bullets: ['Requirement agreement: identify assumptions and open questions.', 'Design review: confirm the intended revision and agreed output files.', 'Prototype review: record test observations and remaining issues.', 'Handover: confirm the agreed files, ownership and next-stage responsibilities.'],
        link: { to: '/services/pcb-design#pcb-project-brief', label: 'Use the custom PCB project brief checklist' }
      },
      {
        title: 'Send a useful initial enquiry for electronics R&D services',
        paragraphs: [
          'When contacting an engineering provider, include a concise product description, current project status, essential requirements, expected quantity and target timeline. State what you already have and what you want delivered. Ask the provider to identify missing information and separate agreed deliverables from optional work.',
          'R2R Global provides project-based electronics R&D services in Ghaziabad, Delhi NCR. Start with a requirements discussion before sharing confidential design information; use an agreed file-sharing process for authorised schematics and firmware.'
        ],
        link: { to: '/services/custom-circuit-development', label: 'Discuss your electronics product development requirement' }
      }
    ]
  },
  {
    slug: 'power-electronics-design-project-checklist',
    category: 'Power electronics',
    title: 'Power electronics design: project specification and acceptance checklist',
    seoTitle: 'Power Electronics Design Project Checklist | R2R Global',
    description: 'Prepare a B2B design brief for a custom power electronics, SMPS or light EV charger circuit. Compare project scope, interfaces, acceptance criteria and deliverables.',
    excerpt: 'A buyer checklist for specifying a new charging or power conversion board, separating design tasks from prototype validation and requesting a useful engineering quote.',
    published: '2027-01-02',
    primaryService: 'custom-power-electronics',
    relatedServices: ['custom-power-electronics', 'smps-charger-circuit', 'ev-charger-circuit', 'pcb-design'],
    intro: 'A manufacturer can get more comparable power electronics design proposals by defining the intended application, operating conditions, deliverables and acceptance criteria before requesting a quotation. A board for an industrial power supply and a light EV charger may both need power conversion, but the integration and validation requirements are different. Use this checklist to identify what is known, what must be clarified and who is responsible for each stage.',
    sections: [
      {
        title: 'Choose the engineering scope before specifying a board',
        paragraphs: [
          'A complete charger development project is not the same as a charger control-board revision. Start by identifying the intended product and whether the engineering need is a power circuit, control circuit, sensing interface, PCB layout or a combined development assignment.',
          'For an existing design, include the revision and authorised documents, then describe the change you need. For a new product, provide a functional specification rather than assuming a specific circuit topology. This keeps the engineering discussion focused on the actual requirement.'
        ],
        bullets: ['Power stage: identify the intended input and output interfaces, load and operating conditions.', 'Control board: document the connections to the existing power stage, sensors and control system.', 'PCB layout: provide approved design information and mechanical constraints.', 'Prototype evaluation: agree the representative hardware, acceptance criteria and the party responsible for testing.'],
        link: { to: '/services/custom-power-electronics', label: 'Explore power electronics design services' }
      },
      {
        title: 'SMPS circuit design: what to share for a quotation',
        paragraphs: [
          'For an SMPS design, the specification should identify the supply and load requirements, intended enclosure, operating environment and any relevant isolation, protection or product-standard requirements. If the intended stage charges a battery, specify the battery and interface documentation separately.',
          'State whether the project involves an existing unit, a new circuit, or only fabrication-ready PCB files. Confirm which performance and product-safety evaluations are in scope. Do not infer prototype approval from a schematic or layout review.'
        ],
        bullets: ['Input and output requirements, including the operating ranges.', 'Load description and expected operating states.', 'Board outline, connection points and enclosure information.', 'Required design documentation and prototype evaluation responsibilities.'],
        link: { to: '/services/smps-charger-circuit', label: 'Discuss your SMPS circuit design requirement' }
      },
      {
        title: 'EV charger circuit design: confirm interfaces and intended use',
        paragraphs: [
          'A light EV charging project requires the intended vehicle application, authorised battery and BMS specifications, charging interface, enclosure constraints and applicable product requirements. Clarify whether the engineering request is for a control PCB, a power stage or a wider integrated prototype.',
          'Define compatibility and evaluation requirements with qualified engineering personnel before product approval. An existing connector type or nominal battery voltage alone is not evidence that a new charger board is compatible. R2R Global focuses on circuit development rather than finished charger sales or charging-station installation.'
        ],
        link: { to: '/services/ev-charger-circuit', label: 'Explore EV charger circuit design' }
      },
      {
        title: 'Define a PCB handover package and acceptance record',
        paragraphs: [
          'A useful handover records the exact hardware revision, the agreed design files and any limitations of the prototype evaluation. Discuss what your fabricator or assembly partner needs and which party is responsible for producing and reviewing the files.',
          'Before approving a production design, ask for a shared record of each agreed requirement, its evaluation method, the observed outcome and any open issues. Electrical, thermal, safety and applicable compliance evaluation must be defined for the actual product and performed by qualified personnel. This checklist is for procurement and engineering coordination, not a live testing procedure.'
        ],
        bullets: ['Requirement ID and agreed acceptance criterion.', 'Board and firmware revision evaluated, where applicable.', 'Test responsibility, evidence and unresolved items.', 'Agreed schematic, layout, fabrication files and component documentation.'],
        link: { to: '/services/pcb-design', label: 'Explore PCB design and development' }
      },
      {
        title: 'Copy this brief into your enquiry',
        paragraphs: [
          'A complete initial message need not disclose confidential schematics. Share a short non-confidential summary first, then arrange an appropriate way to provide authorised technical files. Mark unknown details as open questions rather than inventing specifications.',
          'The following fields can be used for a project-based power electronics design quotation. They help distinguish B2B engineering work from a request to buy a finished power supply or charger.'
        ],
        bullets: ['Company and product application:', 'New development or existing board revision:', 'Input, output and intended load requirements:', 'Battery and BMS information, if relevant:', 'Mechanical dimensions and interfaces:', 'Operating environment and applicable requirements:', 'Required design files and prototype deliverables:', 'Expected quantity, target timeline and approval responsibilities:'],
        link: { to: '/services/custom-power-electronics', label: 'Request a project discussion with R2R Global' }
      }
    ]
  },
  {
    slug: 'led-board-prototype-approval-checklist',
    category: 'LED electronics',
    title: 'How to specify and approve a custom LED board prototype',
    seoTitle: 'Custom LED Board Prototype Approval Checklist | R2R Global',
    description: 'A practical checklist for manufacturers specifying LED board geometry, lighting functions, interfaces, prototype acceptance and design handover.',
    excerpt: 'Turn a lighting concept or existing fixture into a documented engineering brief, with clear prototype approval criteria and design handover requirements.',
    published: '2027-01-02',
    primaryService: 'led-pcb',
    relatedServices: ['led-pcb', 'pcb-design', 'microcontroller-programming'],
    intro: 'A custom lighting board can fit its housing and still fail to produce the required visual behaviour. Manufacturers requesting LED circuit board design should define how the board, optical components, enclosure and product controls are expected to work together. This guide helps engineering and procurement teams prepare a brief and agree what a representative prototype must demonstrate before approving production development.',
    sections: [
      {
        title: 'Start with the fixture, not just the PCB outline',
        paragraphs: [
          'A photograph of a sample board is useful for discussion but does not establish the mechanical constraints. A drawing with dimensions, mounting holes, connector positions, available component height and the relationship between LEDs and the lens or reflector helps prevent avoidable revisions.',
          'Identify which mechanical details are fixed and which may change during engineering. If an existing housing is being reused, include its revision and any relevant assembly restrictions. A design intended for a new enclosure may need the enclosure and PCB to be reviewed together.'
        ],
        bullets: ['Board outline, mounting and connector drawing.', 'LED positions in relation to the optical assembly.', 'Available height, clearance and enclosure constraints.', 'Expected production quantity and assembly method.'],
        link: { to: '/services/led-pcb', label: 'Explore LED circuit board design and custom LED circuit design' }
      },
      {
        title: 'Document the lighting functions as separate operating states',
        paragraphs: [
          'For a sequential indicator or custom tail-light assembly, describe what the product should do when each input changes. For a reflector board, describe the intended illumination. For a matrix panel, identify display patterns and the required response to control inputs.',
          'An example state description could specify standby, active illumination, a requested sequence and return to standby. Agree which state takes priority if two supported functions are requested simultaneously. Do not assume these example states are suitable for every vehicle or application; product-level functional and compliance requirements must be confirmed for the intended use.'
        ],
        bullets: ['Input or command that initiates each required state.', 'Expected light behaviour, colour, sequence direction and timing where relevant.', 'Expected behaviour when the command ends or the controller restarts.', 'Required behavior when multiple supported inputs occur together.'],
        link: { to: '/services/microcontroller-programming', label: 'Discuss programmable control requirements' }
      },
      {
        title: 'Agree on how visual and electrical requirements will be evaluated',
        paragraphs: [
          'Use a representative fixture with the intended lens or reflector when visual uniformity and light distribution are important. An exposed board on a bench may look different from the assembled product. Agree the evaluation conditions and how results will be documented.',
          'Specify the intended supply range, connectors, operating environment and expected duty conditions to the design team. Discuss evaluation of light output, thermal behaviour, mechanical fit and electrical functionality. The actual acceptance limits and methods should be defined with qualified engineers for the specific application. This is an approval checklist, not a substitute for engineering validation or applicable product compliance.'
        ],
        bullets: ['Mechanical fit: agreed housing and drawing revision.', 'Visual performance: agreed viewing and illumination conditions.', 'Electrical and thermal behaviour: agreed operating conditions and evaluation responsibilities.', 'Functional response: agreed input states and expected output behaviour.']
      },
      {
        title: 'Separate prototype approval from production handover',
        paragraphs: [
          'Record the board revision, firmware revision if applicable, sample configuration, acceptance findings and any open issues. Confirm whether corrections require a second prototype. A successful first sample should not be treated as approval of untested variants or as proof of regulatory compliance.',
          'For PCB design and development, ask which design outputs are included in the quotation and which will be supplied at each milestone. Discuss the agreed schematic, PCB layout, fabrication and assembly files, component documentation and any firmware handover. Confirm file ownership, supported revisions and responsibility for manufacturing review before production.'
        ],
        link: { to: '/services/pcb-design', label: 'Explore PCB design and development' }
      },
      {
        title: 'Send a project enquiry with these fields',
        paragraphs: [
          'R2R Global lists reflector, running indicator and matrix LED board examples in its project portfolio. Use them to identify a relevant application type, rather than assuming the same circuit will meet a new specification.',
          'For an initial custom LED circuit design enquiry, send the following non-confidential information. More detailed authorised drawings can be shared separately through an agreed channel. The scope and quotation depend on these requirements.'
        ],
        bullets: ['Company name, product and intended application:', 'New fixture or existing product revision:', 'Board size, housing and mounting constraints:', 'Supply, connector and lighting function requirements:', 'Reference drawing or desired pattern:', 'Prototype quantity and estimated production quantity:', 'Required design deliverables and target timeline:', 'Acceptance criteria and any applicable product requirements:'],
        link: { to: '/projects', label: 'View R2R Global project examples' }
      }
    ]
  }
];

export const articlePath = (article) => `/blog/${article.slug}`;
export const guidesForService = (slug) => articles.filter((article) => article.relatedServices.includes(slug));
