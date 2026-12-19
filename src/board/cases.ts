import type { CaseInfo } from './works';

/**
 * The product case studies.
 *
 * Each one has an editable source doc (see `source`); the copy here follows those docs. Edit the doc
 * first, then bring the change here. Claims the docs still list under "To check before publishing"
 * are left out on purpose: add them back only once they are confirmed.
 *
 * Images live in /public/works/<case>/. Screens that showed real people's names, phone numbers,
 * registration numbers, a VIN or coworkers' usernames are blurred in those files.
 */

export const DEALER_SERVICE: CaseInfo = {
  kicker: 'Case study · Automotive service · Under NDA',
  title: 'Dealer Service Dashboard',
  meta: ['Role · Product designer', 'Platform · Tablet', 'Timeline · 40-day sprint', 'Built on · Zoho Appstudio'],
  draft: false,
  source: 'https://claude.ai/artifact/26nGToUdLgmxxUAUgW7uZ5',
  summary: 'I designed a tablet app that takes a car through its whole service visit at a dealer service centre, from the moment it arrives to the moment it goes home, in a 40-day sprint.',
  sections: [
    {
      heading: 'A note on what you’ll see',
      paras: ['This project is under an NDA, so I can’t name the client or show the real screens. The pictures here are redrawn to show the ideas, not the product, and the story stays at a high level.'],
    },
    {
      heading: 'Overview',
      paras: [
        'A car maker’s dealer network needed one app for the people who work the service floor: service advisors, technicians and garage staff.',
        'The app covers the whole visit: a car comes in, gets checked and inspected, the work is tracked, and the car goes back to its owner. It was built on Appstudio, the visual development platform I worked on at Zoho, so I also got to design a real product that a customer built with it.',
      ],
    },
    {
      heading: 'The problem',
      paras: ['The old app spread one service visit across many separate screens. Checking a car in alone was a long chain of steps, so it was slow to work through and hard to see where each car stood.'],
    },
    {
      heading: 'Process',
      list: [
        'I mapped the old app’s screens as one flow, to see the whole journey at once.',
        'I learned the service workflow from the client’s documents and from the people who run it.',
        'I split the users into two roles: the advisor who handles cars, and the manager who looks after the floor.',
        'I iterated with the client’s team and an internal team through the sprint.',
      ],
    },
    {
      heading: 'One board for every car',
      paras: ['The home screen became a board where every car sits in a column for its stage, so an advisor sees the whole floor at a glance.'],
      figures: [{ src: 'works/dealer-service/board.webp', aspect: '16/11', alt: 'Redrawn sketch of a tablet board with cars grouped in coloured columns by stage', caption: 'The status board, redrawn.' }],
    },
    {
      heading: 'Two roles, one app',
      paras: ['Advisors see their own cars. Managers get the same board with a way to look at any advisor’s cars.'],
      figures: [{ src: 'works/dealer-service/roles.webp', aspect: '16/11', alt: 'Redrawn sketch of the advisor view next to the manager view with an advisor picker', caption: 'Advisor and manager views, redrawn.' }],
    },
    {
      heading: 'One guided check-in',
      paras: ['The long chain of check-in screens became one guided flow, with clear progress at the top. During inspection, the advisor taps a car diagram to mark what needs attention.'],
      figures: [
        { src: 'works/dealer-service/flow.webp', aspect: '16/11', alt: 'Redrawn diagram: many separate screens before, one stepped check-in after', caption: 'From separate screens to one flow.' },
        { src: 'works/dealer-service/inspect.webp', aspect: '16/11', alt: 'Redrawn sketch of a car diagram with coloured inspection markers', caption: 'Marking the car during inspection, redrawn.' },
      ],
    },
    {
      heading: 'Look and feel',
      paras: ['The app is tablet-first, built for people on their feet. A dark theme keeps it easy on the eyes in a bright workshop or a dim bay.'],
    },
    {
      heading: 'Outcome',
      paras: ['We designed and built the app in 40 days. It showed what Appstudio can do for an enterprise customer, and it led to the idea of a shared design system for dealer apps.'],
    },
    {
      heading: 'What I learned',
      list: [
        'I can learn a new industry fast when I start from the real workflow and the people who do it.',
        'Designing for people with a tablet in hand changes what goes on each screen.',
        'A short sprint works when every iteration goes back to the client quickly.',
      ],
    },
  ],
};

export const APPSTUDIO: CaseInfo = {
  kicker: 'Case study · Low-code platform',
  title: 'Publish and Marketplace in Appstudio',
  meta: ['Role · Product and motion designer', 'Platform · Desktop web', 'Team · Appstudio, Zoho'],
  draft: false,
  source: 'https://claude.ai/artifact/6KQKxn5gw7bog5ZxviC3rL',
  summary: 'As a product and motion designer on Zoho Appstudio, a visual platform for building responsive web apps, I designed Publish and Marketplace, the Actions and Macros system and the Video Zone tutorial pages, and helped the team ship a new look and feel.',
  sections: [
    {
      heading: 'Overview',
      paras: [
        'Appstudio lets people build responsive web applications visually. It started as a technical product used by developers. Our goal, and my own challenge, was to take it to people who don’t code: designers, marketers, anyone who wants to build a small app.',
        'Enterprise customers of Zoho built their front-end apps on Appstudio, connected to Zoho CRM. We also built our own internal tool, Feedback Loop, with it.',
      ],
    },
    {
      heading: 'My role',
      list: [
        'Designed the UI and UX for Publish and Marketplace, end to end.',
        'Designed the Actions panel and the Macros system.',
        'Helped and mentored designers to ship the new Appstudio look and feel, design system and theme, and worked with a fellow designer on inline styling.',
        'Designed UI for the Video Zone tutorial pages.',
      ],
    },
    {
      heading: 'The problem',
      paras: ['Building an app in Appstudio meant working with many kinds of entities: components, APIs, services, assets, controls and design systems. Two problems stood out.'],
      list: [
        'People had no good way to share what they built and reuse each other’s work, inside a team, across an organization, or in public.',
        'Building an app takes hundreds of actions. People had no clear history of what they had done, no way to go back to an earlier state, and no way to repeat a set of steps without doing them again by hand.',
      ],
    },
    {
      heading: 'Process',
      list: [
        'For Publish and Marketplace, I ran a whiteboard workshop with the team and sketched the first flows on paper.',
        'I mapped the hardest part, dependencies: a published component can carry versioned child components, APIs, services, controls and transformers, and all of them have to travel with it.',
        'I designed the publish dialog, hover states and the marketplace, then explored a grid and a list view and a redesigned table.',
        'To design for a developer audience, I learned a lot about programming and worked closely with engineers.',
      ],
      figures: [{ src: 'works/appstudio/dependencies.webp', aspect: '821/1366', alt: 'Dependency tree explorations: each child entity with its version and a List in marketplace action', caption: 'Dependency explorations: choosing which child entities to list with a component.', narrow: true }],
    },
    {
      heading: 'Publish and Marketplace',
      paras: [
        'Think of how the Figma Community works. Anyone can publish an entity from Appstudio, to the public, to a shared workspace or to their organization. That entity can be a component, an API, a service, an asset, a control or a whole design system.',
        'The publish dialog sets the version type, the publisher, where it is published, the license and tags, and shows the full dependency tree before it goes out. The marketplace opens inside the builder, so people can find a component and drop it into their app.',
      ],
      figures: [
        { src: 'works/appstudio/publish-dialog.webp', aspect: '1936/1327', alt: 'Publish component dialog with version, publisher, publish space, license, tags and the dependency tree', caption: 'Publishing a component, with its dependencies.' },
        { src: 'works/appstudio/marketplace-modal.webp', aspect: '1934/1245', alt: 'Marketplace opened inside the builder, with entity cards and Import buttons', caption: 'The marketplace inside the builder. Publisher names are blurred.' },
        { src: 'works/appstudio/marketplace-grid.webp', aspect: '1934/1245', alt: 'Later iteration of the marketplace grid with larger previews', caption: 'A later iteration of the marketplace grid.' },
      ],
    },
    {
      heading: 'Actions and Macros',
      paras: [
        'Every action someone takes while building an app is saved in the Actions panel. They can see the full list, undo, and jump back to any earlier state of the app.',
        'Macros build on that. Someone selects a set of actions and saves it as a reusable macro. If they repeat the same steps often, they do it once and reuse it later, saved under a widget or component like a flex, grid, form or button.',
      ],
    },
    {
      heading: 'What I learned',
      list: [
        'I always had empathy for users. Combining it with logical thinking raised the quality of my work.',
        'Designing a technical product for developers taught me a lot about programming and how software is built.',
        'Taking a technical product to non-technical people is hard, and being part of that challenge was exciting.',
      ],
    },
  ],
};

export const FEEDBACK_LOOP: CaseInfo = {
  kicker: 'Case study · Internal tool',
  title: 'Feedback Loop',
  meta: ['Role · Product designer', 'Platform · Phone, with a desktop version', 'Built on · Zoho Appstudio'],
  draft: false,
  source: 'https://claude.ai/artifact/QhbCBqHYpf9yF3vpfXbUJ3',
  summary: 'Feedback Loop is the internal tool our Appstudio team built with Appstudio itself, to carry customer requests from support to the team that builds the fix and back to the customer. I designed its UI and UX and was on the product management team that built it from scratch.',
  sections: [
    {
      heading: 'Overview',
      paras: [
        'Appstudio users send a steady stream of feedback. The support team handles most of it, but some requests, like new features, bug fixes and UI changes, need the team that builds the product.',
        'Feedback Loop tracks each of those requests from the moment support raises it to the moment the customer hears it shipped. We built it with Appstudio, so it was also a real test of our own product.',
      ],
    },
    {
      heading: 'My role',
      paras: ['I designed the UI and UX and defined the use cases for the whole app, from the first wireframes to the final interface. I was part of the product management team: I worked with the team to list every component, entity and service the app needed, and kept the project on track against the documentation we wrote from the start.'],
    },
    {
      heading: 'The problem',
      paras: ['There was no clear process to track requests that support passed to the product team. They got lost in long email threads.'],
      list: ['Customers didn’t know whether anyone was working on their request.', 'Support couldn’t give clear updates.', 'The product team struggled to prioritise.'],
    },
    {
      heading: 'Process',
      list: [
        'We mapped the journey of a request, from support, to the product team, to a release, and back to the customer.',
        'I wrote the use cases and drafted the screens: filters and search, requests, tasks, flyers and milestones, plus components and colour themes.',
        'We broke the app into components and services. Each team member owned some of them and published each one to our team’s private marketplace in Appstudio.',
        'We imported those published pieces into the main project and assembled the app.',
      ],
    },
    {
      heading: 'Requests',
      paras: ['Every customer request that needs the product team lands here. The team accepts or rejects it, and support gets an acknowledgement either way.'],
      figures: [{ src: 'works/feedback/requests.webp', aspect: '1640/1218', alt: 'Two phone screens of the request list, unattended and closed', caption: 'Requests, unattended and closed.' }],
    },
    {
      heading: 'Tasks',
      paras: ['An accepted request becomes a task. Each task splits into work types, like design, development and testing, each with its own time estimate, so progress shows in real time.'],
      figures: [
        { src: 'works/feedback/task-main.webp', aspect: '1108/2010', alt: 'A task card with progress bars for each work type', caption: 'A task and its work types. Teammates’ handles are blurred.', narrow: true },
        { src: 'works/feedback/edit-task.webp', aspect: '1110/2018', alt: 'Editing a task: work types with days, and release notes', caption: 'Editing a task, with release notes.', narrow: true },
      ],
    },
    {
      heading: 'Milestones and flyers',
      paras: [
        'Tasks are grouped into milestones, each with a deadline. This is how we planned releases and kept everyone on the same page.',
        'When a milestone ships, a flyer tells the customers who asked that their request is done. This closes the loop.',
      ],
      figures: [{ src: 'works/feedback/milestones.webp', aspect: '1814/1039', alt: 'Milestone screens: in progress, open, completed and a milestone’s tasks', caption: 'Milestones.' }],
    },
    {
      heading: 'Outcome',
      paras: ['We built a working internal tool that the team uses every day, and it solved a real problem for us. It also proved that Appstudio can build a complex, real-world app quickly when a team assembles it from published components.'],
    },
    {
      heading: 'What I learned',
      list: [
        'How to keep a smooth workflow when many people own different pieces.',
        'Why systematic documentation from day one matters.',
        'Building with our own product showed us its gaps faster than any test.',
      ],
    },
  ],
};

export const STYLE_PANEL: CaseInfo = {
  kicker: 'Case study · Design tooling',
  title: 'Style Panel redesign',
  meta: ['Role · Product and motion designer', 'Platform · Desktop web', 'Product · Zoho Appstudio'],
  draft: false,
  source: 'https://claude.ai/artifact/QLQNQDXmwsfsjbh6RvwMcy',
  summary: 'I redesigned the Style Panel in Zoho Appstudio so that styling an element feels like designing, with visual controls in place of raw CSS fields.',
  sections: [
    {
      heading: 'Overview',
      paras: ['The Style Panel is where Appstudio users make things look right: layout, spacing, typography, background and effects. The old panel was built with a technical mindset and read like a developer console. The brief was to make it feel as clean and visual as Figma.'],
    },
    {
      heading: 'My role',
      paras: ['I worked on the redesign as product and motion designer. To design it well, I had to learn HTML and CSS properly: the box model, flexbox, grid, positioning, stacking, gradients and how properties cascade.'],
    },
    {
      heading: 'The problem',
      paras: ['The old panel threw raw CSS properties at people.'],
      list: [
        'Labels used CSS names, like justify-content and background-clip, that mean little to most designers.',
        'Options sat behind several levels of accordions.',
        'Everything was text, so people changed a value with no idea what it did until they looked at the canvas.',
        'Controls were inconsistent: dropdowns here, checkboxes there, tiny icons everywhere.',
      ],
      figures: [{ src: 'works/style/existing.webp', aspect: '902/1333', alt: 'The old Style Panel’s sections laid out side by side', caption: 'The existing panel, before.', narrow: true }],
    },
    {
      heading: 'Three groups, one panel',
      paras: ['Marketers wanted to swap images and colours quickly. Designers wanted precise control that worked like the tools they knew. Developers wanted clean, reusable CSS and design systems. The panel had to work for all three.'],
    },
    {
      heading: 'Process',
      list: [
        'I learned the CSS behind each property, so I knew what to simplify, what to show and what to hide.',
        'The turning point: we were asking people to describe what they wanted instead of letting them do it. Visual manipulation in place of form-filling became the north star.',
        'I grouped properties the way designers think, and iterated on each section in Figma through about 20 full-screen versions.',
      ],
    },
    {
      heading: 'A clear structure',
      paras: ['Properties are grouped into Layout, Typography, Spacing, Background and Effects, each collapsible, so people see only what they need now.'],
      figures: [{ src: 'works/style/new-panel.webp', aspect: '1935/1237', alt: 'The new Style Panel beside the canvas, showing flex child and layout controls', caption: 'The new panel, styling a horizontal flex.' }],
    },
    {
      heading: 'Controls that make sense',
      paras: ['Layout uses an interactive flex and grid controller, like Figma’s: click where you want things aligned. Positioning uses a 9-point grid. Spacing keeps the visual box model for padding and margin, made clearer. Hover over a property and the element it styles lights up on the canvas.'],
      figures: [{ src: 'works/style/flex.webp', aspect: '2016/1574', alt: 'Every state of the flex alignment controller, with its justify and align values', caption: 'The flex alignment controller, every state.' }],
    },
    {
      heading: 'Background, in depth',
      paras: ['Background in CSS covers solid colours, gradients, images, sizing, position, repeat and more. Understanding it let me make it simple. A solid colour is just a colour picker. Gradients get a visual editor: add stops on the bar, set the angle visually, pick from swatches. Images get visual size and position controls. Rare options sit in an Advanced section.'],
      figures: [{ src: 'works/style/background.webp', aspect: '2240/883', alt: 'Background controls for solid colour, gradient and image', caption: 'Background: solid, gradient and image.' }],
    },
    {
      heading: 'Outcome',
      paras: ['Early feedback from internal testers, the engineering team and design leads was positive: people said the panel felt much more intuitive and closer to the tools they already use.'],
      figures: [{ src: 'works/style/samples.webp', aspect: '1430/2156', alt: 'Sample app screens built with the new panel', caption: 'Sample screens built with the new panel.', narrow: true }],
    },
    {
      heading: 'What I learned',
      list: [
        'Technical knowledge made me a better designer. I didn’t need to be a developer, but I needed to understand the technology.',
        'Rearranging the old UI was never going to work. The breakthrough came from rethinking the approach.',
        'Clean beats clever. Every control had to earn its place.',
        'Borrowing patterns people already know made the new panel feel familiar from day one.',
      ],
    },
  ],
};

export const DMS: CaseInfo = {
  kicker: 'Case study · Design system',
  title: 'A design system for dealer apps',
  meta: ['Role · Product designer', 'Built on · Zoho Appstudio'],
  draft: false,
  source: 'https://claude.ai/artifact/AJHonFbo1VfLG3tuQUPYxZ',
  summary: 'After the dealer service app, I proposed and started a design system and UI kit for dealer management system (DMS) apps, so each new automotive client could start from a shared base instead of from scratch.',
  sections: [
    {
      heading: 'Overview',
      paras: [
        'The Dealer Service Dashboard was a win for Appstudio and Zoho. Other automotive clients had similar needs, and building a new app from scratch for each one would be slow and hard to scale.',
        'I saw the pattern and proposed a design system and UI kit for the DMS domain: shared components, services and page templates that could be cloned and themed for each client’s brand.',
      ],
    },
    {
      heading: 'My role',
      paras: ['I proposed the approach, researched the domain, and designed the components, template pages and theming. I worked closely with the development team so the designs could be built in Appstudio.'],
    },
    {
      heading: 'The problem',
      paras: ['The core of a dealer management app is much the same across brands: check-in, inspection, estimates, quality checks, billing. But each brand wants its own look, and each has its own workflow details. We needed a way to reuse the core without losing each client’s identity.'],
    },
    {
      heading: 'Process',
      list: [
        'Studied the full service journey, from booking to handover, building on the dealer service project.',
        'Mapped the journeys of service advisors, technicians, clerks and managers.',
        'Brainstormed and sketched the system on paper.',
        'Designed high-fidelity components and page layouts, then themed them for more than one brand to test how far one system could stretch.',
        'Prototyped flows and documented the component library for the developers.',
      ],
    },
    {
      heading: 'What’s in it',
      list: [
        'Core components: headers, data tables for estimates and vehicle details, forms and navigation.',
        'Services and entities: ready-made modules for vehicle check-in, service estimates and quality checklists.',
        'Template pages: a clerk dashboard, appointment lists, a quality checklist and billing, with responsive layouts.',
        'Theming per brand: colours, type and branding, so each client’s app feels like their own on the same base.',
      ],
    },
    {
      heading: 'What I learned',
      list: [
        'Look for the pattern across projects, not only the problem in front of you.',
        'Balancing a generic system with each client’s needs is the hard part of a vertical design system.',
        'Design decisions have business effects, like how fast the next client can go live.',
      ],
    },
  ],
};
