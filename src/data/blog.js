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
  }
];

export const articlePath = (article) => `/blog/${article.slug}`;
export const guidesForService = (slug) => articles.filter((article) => article.relatedServices.includes(slug));
