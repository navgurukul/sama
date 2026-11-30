/*
 * Sama Onboarding Journey: "The Second Life of a Laptop"
 * ------------------------------------------------------
 * All content for the private /onboarding page lives here, so the onboarding
 * owner can update it without touching the layout.
 *
 * Source: "Sama Onboarding Journey: The Second Life of a Laptop" guide
 * (Sama Initiatives & Impact one-pager Sept 2026, Sama Saathi Programme
 * Impact Report 2026, thesama.in, Renew Desk LinkedIn post).
 *
 * Conventions
 *  - `todo: "..."`   -> shows as a dashed "To be added" note (the guide's [square brackets]).
 *  - video `url: null` -> shows the brief as a "Video coming" card. Paste a link
 *    (YouTube, Drive, Loom...) into `url` once the team records it.
 *  - Task ids must stay unique: answers are saved in the browser under them.
 */

export const TAGLINE = 'A laptop’s second life. Someone’s first.';

export const DAYS = [
  {
    id: 'day1',
    n: 1,
    title: 'The Laptop Gets a Second Life',
    sections: 'Sections 1 to 8: Welcome, Sama at a Glance, the laptop’s first life, Sama’s laptop angle, outreach, partners, MoU and pickup, Ops',
    end: 'By the end of Day 1, our laptop is picked up, wiped, refurbished and ready.',
    closer: {
      title: 'End of Day 1',
      text: 'Our laptop is ready for its second life. But where will it go, and who will it meet? Find out on Day 2.',
    },
  },
  {
    id: 'day2',
    n: 2,
    title: 'The Laptop Finds Its Home',
    sections: 'Sections 9 to 13: Distribution, Sama Saathi, beyond the laptop, Comms, your journey begins',
    end: 'By the end of Day 2, our laptop is in the hands of someone who needs it, and you are part of the Sama team.',
    closer: {
      title: 'End of Day 2',
      text: 'Our laptop has begun its second life. So have you. Welcome to Sama.',
    },
  },
];

/* The 9 stops the laptop passes through, used by the journey tracker. */
export const STOPS = [
  { key: 'desk', label: 'Corporate desk', icon: 'desk' },
  { key: 'store', label: 'IT storeroom', icon: 'box' },
  { key: 'yes', label: 'Company says yes', icon: 'hand' },
  { key: 'wiped', label: 'Picked up & wiped', icon: 'shield' },
  { key: 'ready', label: 'Refurbished & ready', icon: 'wrench' },
  { key: 'road', label: 'On its way', icon: 'truck' },
  { key: 'kendra', label: 'A Saathi’s business', icon: 'store' },
  { key: 'home', label: 'Second life begun', icon: 'heart' },
];

export const SECTIONS = [
  /* ------------------------------ DAY 1 ------------------------------ */
  {
    n: 1, day: 1, id: 'welcome', title: 'Welcome to Sama', stop: 'desk', time: '45 min',
    intro: 'Your journey starts with the people, not the process: a note from our founder and your first meeting with the team.',
    blocks: [
      { type: 'note', title: 'Founder’s welcome note', who: 'Founder',
        todo: 'To be written by the founder. Suggested points: why Sama exists, what the founder hopes you will feel by the end of Day 2, and one personal story of the first laptop that changed a life.' },
      { type: 'video', id: 'v-wishes' },
      { type: 'list', title: 'First meeting: founder and team', items: [
        'Introductions around the room: name, team, and “the laptop moment” that brought each person to Sama.',
        'You introduce yourself: where you come from and what made you say yes to Sama.',
        'The founder sets the frame for your two days: follow the laptop.',
      ] },
    ],
    status: 'Our laptop is still on a desk in a corporate office. Nobody at Sama knows it exists yet.',
  },
  {
    n: 2, day: 1, id: 'glance', title: 'Sama at a Glance', stop: 'desk', time: '30 min',
    intro: 'Sama Digital Foundation turns end-of-life corporate laptops into education and income tools for underserved women and youth across India. Think of this section as the trailer before the movie.',
    blocks: [
      { type: 'video', id: 'v-glance' },
      { type: 'pair', items: [
        ['Who we are', 'Sama collects retired laptops from companies, refurbishes them, and gives them a second life as tools for learning, skills and livelihoods.'],
        ['Our mission', 'Enable 1 million women and young people from underserved communities to access opportunities through digital inclusion by 2030.'],
      ] },
      { type: 'stats', title: 'What we have done so far', items: [
        ['20,000+', 'Laptops refurbished and distributed'],
        ['3.5 lakh+', 'Beneficiaries reached nationally'],
        ['5,390 MT', 'Carbon emissions saved'],
        ['6,078', 'Trees planted'],
      ], source: 'Source: Sama Initiatives & Impact one-pager, September 2026.' },
      { type: 'callout', text: 'Recognition: featured in Hindustan Times Genesis, and selected for the ^delta incubator 2026 cohort (1 of 5 from 480+ applicants).' },
      { type: 'live', title: 'Live on our website today',
        lead: 'The same live impact counter you see on the thesama.in homepage. It grows as laptops reach people.' },
      { type: 'quote', eyebrow: 'What drives us', title: 'A computer is no longer optional.',
        text: 'For a first-time learner in India, it is the classroom, the bank, the job application and the shop counter. Sama makes sure that not having a device is never what holds back an underserved woman or young person.',
        vision: 'Everyone in India who has never used a computer, using one with confidence.' },
      { type: 'film', title: 'The Sama film', src: 'https://drive.google.com/file/d/1KUbE0jDX03YPiVaZJbb7xb4twuJgeEwu/preview',
        note: 'The same film on our homepage. Watch it before the team’s “Sama at a Glance” video.' },
      { type: 'initiatives', title: 'Four initiatives, one goal', items: [
        ['Digital Inclusion and AI Literacy', 'Digital Labs in government schools, colleges and skilling centres.', 'img/college-lab.jpg'],
        ['Sama Saathi', 'Women-led digital service centres called Sama Digi Kendras.', 'img/saathi-kendra.jpg'],
        ['Employee Volunteering and Engagement', 'Mentorship, masterclasses, and hands-on repair days for corporate teams.', 'img/renew-desk.jpg'],
        ['Build for Good Hackathon', 'A national social-impact hackathon for students.', 'img/bfg-finalists.jpg'],
      ], foot: 'You will meet each of these during your journey.' },
    ],
    status: 'Our laptop is still on a desk in a corporate office. You now know where it could go.',
  },
  {
    n: 3, day: 1, id: 'first-life', title: 'The Laptop’s First Life', stop: 'store', time: '20 min',
    intro: 'Corporate India retires roughly 70 lakh working laptops every year, and most of them end up in a storeroom, a resale market or a shredder.',
    blocks: [
      { type: 'text', text: 'In a company, a laptop is a work tool. It is issued to an employee, used every day, and replaced when it gets older or the company upgrades its fleet. At that point it becomes an “IT asset to be disposed of”. It still works. It just no longer has a job.' },
      { type: 'task', kind: 'think', id: 't3', lead: 'Answer before you read further, in your own words.', qs: [
        ['t3-1', 'What does a laptop mean to you? Think about the first laptop you owned or used.'],
        ['t3-2', 'When a company replaces an old laptop, what do you think happens to it?'],
      ] },
      { type: 'facts', eyebrow: 'Now compare with the facts', title: 'India has two digital gaps. They meet in the same place.',
        lead: 'On one side, organisations retire devices that have reached the end of their corporate life. On the other, schools, colleges, skilling centres and communities need working computers to turn a curriculum into something people can actually sit down and do.',
        items: [
          ['6.19 lakh', 'Schools with no functional computer for teaching: 42% of every school in India', 'UDISE+ 2024–25'],
          ['12.16 crore', 'Students enrolled in India’s government schools', 'UDISE+ 2024–25'],
          ['4.2%', 'Of rural households own a computer of any kind; 9.9% nationally', 'NSS 79th round (CAMS) 2022–23'],
          ['13.98 lakh MT', 'E-waste generated in FY 2024–25; 29% never formally collected or recycled', 'CPCB, Rajya Sabha reply, July 2025'],
          ['274.5 kg', 'CO₂e in lifecycle emissions avoided each time one laptop is reused instead of replaced', 'Laptop life-cycle assessment, 2025'],
          ['85% vs 33.9%', 'Among rural 14–18 year-olds, 85% of those with a computer at home could use one, against 33.9% of those without. Access is what changes the outcome.', 'ASER'],
        ], foot: 'From the “The problem” section of our homepage.' },
    ],
    status: 'Our laptop has just been retired by its company. It sits in an IT storeroom, still working.',
  },
  {
    n: 4, day: 1, id: 'angle', title: 'Sama’s Laptop Angle', stop: 'store', time: '20 min',
    intro: 'Where a company sees an asset to dispose of, Sama sees a second life: a working laptop that can open a classroom, a job or a business for someone who has never owned one.',
    blocks: [
      { type: 'note', title: 'Founder’s note: Why laptops?', who: 'Founder',
        todo: 'To be written by the founder. Suggested points: the moment Sama realised that retired laptops could become national infrastructure for digital access, and why a laptop does more than a phone for learning and livelihoods.' },
      { type: 'list', title: 'How Sama gets its laptops', items: [
        'Corporate donations: companies donate their retired laptop fleets as part of their CSR.',
        'Employee drives: employees donate devices through initiatives like the Renew Desk (Section 11).',
      ] },
      { type: 'callout', text: 'Why it matters beyond people. Every laptop reused is one less piece of e-waste. Our refurbishment work has saved 5,390 MT of carbon emissions so far.' },
    ],
    status: 'Sama is looking for our laptop’s company. The journey is about to begin.',
  },
  {
    n: 5, day: 1, id: 'outreach', title: 'The Journey Begins: Outreach', stop: 'yes', time: '45 min',
    intro: 'Every laptop at Sama starts with a conversation. The outreach team finds the companies with retired laptops and convinces them to give those laptops a second life.',
    blocks: [
      { type: 'video', id: 'v-outreach' },
      { type: 'list', title: 'Who we reach out to', items: [
        'Large corporates first: companies with very high employee counts, where one donation can mean hundreds of laptops.',
        'Mid-size corporates in Bengaluru and Pune: lower transport cost per laptop. Jaipur donors are also a focus.',
        'Second chances: companies contacted earlier that did not respond get a fresh approach.',
      ] },
      { type: 'list', title: 'How we reach them', items: [
        'Email from Sama work addresses, with the outreach team in copy.',
        'LinkedIn messages to CSR heads, IT and admin leaders.',
        'Warm introductions through existing partners.',
      ] },
      { type: 'steps', title: 'How the conversation goes', items: [
        'Introduce Sama and its impact in two lines.',
        'Share one story: a laptop that became a classroom or a business.',
        'The ask: retired laptops first. If laptops are not possible, CSR funding is the fallback.',
        'Agree next steps: number of laptops, location, timelines.',
      ] },
      { type: 'cards', eyebrow: 'What we promise a company', title: 'Retire your laptops responsibly. See exactly where they go.',
        lead: 'This is how our website pitches Sama to companies. Use these six points in your first message.',
        items: [
          ['Handled end to end', 'We collect retired laptops from your offices, refurbish them and deploy them through 60+ NGO partners. Your IT team hands over; we do the rest.'],
          ['Your data stays protected', 'Laptops are wiped as per your IT policy before handover, or the drives are removed before pickup.'],
          ['Full traceability', 'Every laptop is logged on our dashboard from pickup to the person who uses it.'],
          ['Impact you can report', 'Regular updates on laptops refurbished, people reached and where each batch went, ready for your CSR and ESG reporting.'],
          ['Measurable sustainability', 'Every laptop reused instead of replaced avoids about 274.5 kg CO₂e of lifecycle emissions.'],
          ['Employees who take part', 'Bring a Renew Desk to your office, where employees refurbish laptops alongside our team.'],
        ] },
      { type: 'video', id: 'v-meetings' },
      { type: 'task', kind: 'think', id: 't5', qs: [
        ['t5-1', 'If you were doing outreach for Sama, what would your steps be? Which kinds of companies would you reach out to first, and why? How would your first message start?'],
      ] },
    ],
    status: 'A company has said yes. Our laptop is about to change hands.',
  },
  {
    n: 6, day: 1, id: 'partners', title: 'Our Partners', stop: 'yes', time: '15 min',
    intro: 'Sama’s work is carried by two kinds of partners: corporates who give laptops, funding and volunteers, and implementation partners who help the laptops reach the right people.',
    blocks: [
      { type: 'partners',
        corporate: [
          ['Accenture', 'img/p-accenture.png'], ['Amazon', 'img/p-amazon.png'], ['Apexon', 'img/p-apexon.png'],
          ['Capgemini', 'img/p-capgemini.svg'], ['DXC Technology', 'img/p-dxc.png'], ['Eaton', 'img/p-eaton.png'],
          ['IBM', null], ['Macquarie', 'img/p-macquarie.png'], ['Microsoft', 'img/p-microsoft.png'],
          ['SG Analytics', 'img/p-sga.svg'], ['Tiger Analytics', 'img/p-tiger-analytics.png'], ['Zerodha', null],
        ],
        implementation: [
          'American India Foundation (AIF)', 'Bala Vikasa', 'ConveGenius.AI', 'Deaf Enabled Foundation', 'Deshpande Skilling',
          'Leadership for Equity', 'Medha', 'NavGurukul', 'Peepul', 'UNICEF', 'Waste Warriors', 'Youth4Jobs',
        ],
        foot: 'The implementation list is a selection. The full logo wall is in the Initiatives & Impact one-pager.',
        todo: 'Ops or partnerships team to confirm the final list for this slide.' },
      { type: 'wall', title: 'See the full partner wall from our homepage',
        trust: ['CSR-1 registered with the Ministry of Corporate Affairs', 'Working alongside 60+ institutional, corporate and grassroots partners across 22 states and 68 districts'] },
    ],
    status: 'A company has said yes. Our laptop is about to change hands.',
  },
  {
    n: 7, day: 1, id: 'mou', title: 'Inside the Company: CSR, MoU and Pickup', stop: 'wiped', time: '40 min',
    intro: 'A “yes” in a meeting is only the start. Before a laptop leaves the building, several people inside the company must agree, and an MoU must be signed.',
    blocks: [
      { type: 'callout', text: 'What is CSR? Under India’s Companies Act, larger companies must spend 2% of their average net profit on social causes. This is Corporate Social Responsibility. A laptop donation to Sama can count as part of that work.' },
      { type: 'table', title: 'Who decides inside a company', head: ['Person or team', 'What they care about'], rows: [
        ['CSR head', 'Impact, reporting, fit with the company’s CSR focus'],
        ['IT or asset management', 'Which laptops are retired, how many, when they are free'],
        ['Admin or facilities', 'Pickup dates, gate passes, logistics'],
        ['Legal and finance', 'MoU terms, asset write-off, compliance'],
        ['Leadership', 'Final approval for larger donations'],
      ] },
      { type: 'text', title: 'The MoU', text: 'Once everyone agrees, Sama and the company sign a Memorandum of Understanding. It records how many laptops are donated and what Sama commits to in return, such as data wiping and impact reporting.' },
      { type: 'callout', text: 'What we promise on data, in our website’s words: laptops are wiped as per the company’s IT policy before handover, or the drives are removed before pickup. Sama is CSR-1 registered with the Ministry of Corporate Affairs, so a donation can be counted in the company’s CSR.' },
      { type: 'video', id: 'v-pickup' },
      { type: 'video', id: 'v-wipe' },
    ],
    status: 'Our laptop has left the corporate office. Its data is wiped clean. Its first life is over.',
  },
  {
    n: 8, day: 1, id: 'ops', title: 'The Second Life of a Laptop: Ops Team', stop: 'ready', time: '90 min',
    intro: 'A laptop’s second life. Someone’s first. This is where that line comes true: the Ops team turns a retired machine into a ready-to-learn computer.',
    blocks: [
      { type: 'video', id: 'v-ops' },
      { type: 'process', title: 'The refurbishment process', items: ['Arrives', 'Inspection', 'Repair or part replacement', 'Cleaning', 'OS and software install', 'Testing', 'Entered in RMS'] },
      { type: 'video', id: 'v-refurb' },
      { type: 'pipeline', title: 'The whole pipeline, as our website explains it',
        lead: 'From a company’s storeroom to someone’s hands, every step is checked and recorded.',
        phases: [
          ['Digital resource recovery', [
            ['Collect', 'We collect end-of-life laptops from our corporate partners.', 'img/proc-collect.png'],
            ['Secure data', 'We ensure complete data erasure and privacy protection.', 'img/proc-secure.png'],
            ['Restore', 'We restore and upgrade each laptop for learning and work.', 'img/proc-restore.png'],
          ]],
          ['Digital inclusion pipeline', [
            ['Create opportunity', 'We create livelihood opportunities through our programmes.', 'img/proc-livelihood.png'],
            ['Load learning', 'We provide pre-installed online and offline learning resources.', 'img/proc-ecosystem.png'],
            ['Reach communities', 'We reach underserved communities through our network of NGO and government partners.', 'img/proc-connect.png'],
          ]],
          ['Digital tracking and reporting', [
            ['Capture data', 'We capture data on each laptop’s lifecycle and community impact.', 'img/proc-capture.png'],
            ['Report & improve', 'We share transparent reporting on ESG outcomes with our partners, and use what we learn to improve how we work.', 'img/proc-analytics.png'],
          ]],
        ],
        foot: 'Full chain of custody: every laptop is recorded on our dashboard from pickup to the person who uses it. Corporate laptops are refurbished by our operations team, 90% of whom are women and beneficiaries of Sama Digital Foundation themselves.' },
      { type: 'list', title: 'In their own words', lead: 'Each Ops team member records a short clip to share:', items: [
        'What they do every day', 'The hardest laptop or problem they have faced', 'One experience they will never forget',
      ] },
      { type: 'video', id: 'v-opsclips' },
      { type: 'text', title: 'How every laptop is tracked: the Remote Management System', text: 'Sama keeps track of every laptop even after it is delivered: where it went, when it was last logged in, and how its status moves from received to ready to delivered. This tracking is how Sama reports back to donors.' },
      { type: 'rms', items: ['Received', 'In refurbishment', 'Ready', 'Delivered', 'Last login tracked'] },
      { type: 'video', id: 'v-rms' },
      { type: 'task', kind: 'do', id: 't8', title: 'The Sama website quiz', lead: 'Open thesama.in and find the answers. It is not a test. It is a reason to explore.', link: ['Open thesama.in', 'https://thesama.in'], qs: [
        ['t8-1', 'What is Sama’s tagline on the homepage? What does it mean to you, in one line?'],
        ['t8-2', 'Across how many Indian states, and through how many grassroots NGO partners, does Sama deploy laptops?'],
        ['t8-3', 'Which data-wiping standard does Sama follow? Why would a company’s IT security head care about this?'],
        ['t8-4', 'What kind of organisation is Sama registered as, and in which city?'],
        ['t8-5', 'Open one page from the website menu that surprised you. Which one, and why?'],
      ] },
    ],
    status: 'Our laptop is refurbished, tested and logged in RMS. It is ready.',
  },

  /* ------------------------------ DAY 2 ------------------------------ */
  {
    n: 9, day: 2, id: 'distribution', title: 'Where Our Laptops Go', stop: 'road', time: '60 min',
    intro: 'A ready laptop can reach people through several channels. Each channel fits a different need: a school without a lab, a student chasing a job, or a family with no device at home.',
    blocks: [
      { type: 'channel', n: 1, title: 'The NGO model', text: 'Sama deploys laptops through grassroots NGO partners who already work with students and communities. The NGO knows the people; Sama provides the devices.', video: 'v-ngo' },
      { type: 'channel', n: 2, title: 'Amazon Future Engineer (AFE) and government schools', text: 'Sama’s Digital Labs turn retired laptops into working computer labs in government schools, colleges and skilling centres, wherever the curriculum exists but the hardware does not. The AFE programme is one of the channels through which this happens.',
        table: { head: ['Where', 'What the lab made possible'], rows: [
          ['Tamil Nadu schools', 'About 50% less lesson time'],
          ['Karnataka', '96 of 259 students placed in their first job'],
          ['Nagpur', '60% of 200+ learners are women'],
        ] },
        video: 'v-lab',
        next: 'Coming up: Project Dhamtari, 500 laptops for the AFE programme and digital inclusion in Dhamtari government schools.' },
      { type: 'channel', n: 3, title: 'Personal use', text: 'Sometimes a single person asks for a laptop: a student preparing for exams, a young person learning a skill, a parent supporting a child’s studies.',
        story: 'Shrutika’s journey began exactly like this. She asked Sama for one laptop, with a plan to support her family. That single request grew into Sama Saathi, where you will meet her, Naina, Janki and others next.' },
      { type: 'stories', title: 'Stories from the field', lead: 'Where laptops like ours have already gone. Swipe or use the arrows.', items: [
        ['Kavita, 21', 'Raigarh, Chhattisgarh', 'img/builder-1.jpg', 'Teaching 45 girls digital skills changed the mindset of our entire community.', 'Kavita received a refurbished laptop through Sama’s rural empowerment deployment. She now conducts daily batches teaching typing, office spreadsheets, and internet research to young women preparing for banking and civil examinations.'],
        ['Pooja, 22', 'Pune, Maharashtra', 'img/builder-2.jpg', 'Without a working machine, freelancing in graphic design was impossible.', 'Coming from an underserved background, purchasing high-specification hardware was out of reach. Through Build for Good, Pooja received a refurbished laptop and now supports her household with regular client design contracts.'],
        ['Sunita, 20', 'Bilaspur, Chhattisgarh', 'img/builder-3.jpg', 'Villagers no longer have to travel 25 kilometers for basic citizen services.', 'Sunita’s Kendra serves as the digital lifeline of her gram panchayat. With a refurbished laptop and biometric device, she assists more than 1,200 residents with DBT schemes, scholarship forms, and government certificates.'],
        ['Aarti, 18', 'Yavatmal, Maharashtra', 'img/builder-4.jpg', 'Having my own laptop means I no longer queue for an hour at a cyber café.', 'As the first girl in her family to enter higher education, Aarti uses her Sama laptop for online lectures, test preparation, and digital libraries. Her younger siblings share the machine in the evenings for school homework.'],
        ['Rani, 23', 'Gondia, Maharashtra', 'img/builder-5.jpg', 'One refurbished laptop unlocked hands-on computer learning for 80 children.', 'Rani partnered with her local village school to deliver computer classes after school hours. Students who had never touched a keyboard before are now learning digital literacy and creative computing.'],
      ] },
    ],
    status: 'Our laptop is on its way to a new home. And for one special group of women, it becomes something more: a business.',
  },
  {
    n: 10, day: 2, id: 'saathi', title: 'Milestone: Sama Saathi', stop: 'kendra', time: '60 min', milestone: true,
    intro: 'In Sama Saathi, a laptop is not just given; it becomes a livelihood. Women set up digital service centres, called Sama Digi Kendras, that earn them an income and bring services closer to their communities.',
    blocks: [
      { type: 'story', title: 'It started with one request: Shrutika’s story', img: 'img/shrutika.jpg',
        text: 'After her father, the family’s only earning member, passed away, Shrutika from Mitnapur in Yavatmal, Maharashtra, looked for a way to support her family while staying close to home. She came to Sama with a request for a laptop and a plan of her own. Her request raised a bigger question: could a refurbished laptop help a woman build a livelihood and bring digital services to her community? That question became Sama Saathi. Today she runs a centre from her home, reports average earnings of about ₹10,000 a month, and hopes to finish her BSc and pursue graphic design.' },
      { type: 'steps', title: 'How the model works', items: [
        'Identify: Sama works with local NGOs, self-help groups and referrals to find women who are ready to build something.',
        'Equip: the Saathi receives a refurbished laptop, setup support and training. The equipment stays Sama’s property under a written agreement.',
        'Operate: she runs the centre and builds relationships in her community.',
        'Support: local partners help at the start; Sama gives ongoing guidance and tracks progress.',
      ] },
      { type: 'chips', title: 'What a Sama Digi Kendra offers', items: [
        'Government forms and certificates', 'PAN and passport applications', 'Bill payments', 'Printing and scanning',
        'Scholarship and exam registrations', 'Job applications',
      ] },
      { type: 'saathis', title: 'Meet our Sama Saathis', items: [
        { name: 'Shrutika', place: 'Mitnapur, Yavatmal, Maharashtra', text: 'The first Saathi. Runs a home-based centre for documentation and digital work.', img: 'img/shrutika.jpg' },
        { name: 'Janki', place: 'Dhondha, Madhya Pradesh', text: 'Runs Pari Sama Online Centre, named after her daughter. Earned about ₹5,000 in her first ten days.' },
        { name: 'Manisha', place: 'Nandurbar, Maharashtra', text: 'President of a women’s savings group. Helped 70 Adivasi women register at the Tinsamal camp.' },
        { name: 'Naina', place: 'Neemuch, Madhya Pradesh', text: 'Building a digital service centre for her community.', img: 'img/naina.jpg' },
        { name: 'Sita Kurmi', place: 'Madhya Pradesh', text: 'ASHA worker with a Master of Social Work, expanding her printing and documentation services.', upcoming: true },
        { name: 'Ravina', place: null, text: 'Already offers digital services using only her mobile phone.', upcoming: true, todo: 'Location to be added' },
        { name: 'Kalyani SHG', place: 'Rehli, Madhya Pradesh', text: 'A 10-member self-help group exploring a spices business with laptop-based branding.', upcoming: true },
      ] },
      { type: 'goal', now: 5, target: 50, label: 'Sama Saathi so far: 5 centres across Maharashtra, Madhya Pradesh and Rajasthan, with a target of 50 Sama Digi Kendras by March 2027.' },
      { type: 'video', id: 'v-saathis' },
      { type: 'video', id: 'v-saathilead' },
      { type: 'task', kind: 'think', id: 't10', qs: [
        ['t10-1', 'In your eyes, what is Sama Saathi? Describe it in your own words.'],
        ['t10-2', 'Imagine you are a Sama Saathi in your own village or town. What business would you start with a laptop, and why would your community need it?'],
      ] },
      { type: 'source', text: 'Source: Sama Saathi Programme Impact Report 2026.' },
    ],
    status: 'Our laptop now sits on a table in a Sama Digi Kendra. It has become someone’s business.',
  },
  {
    n: 11, day: 2, id: 'beyond', title: 'Beyond the Laptop', stop: 'kendra', time: '40 min',
    intro: 'Sama’s work does not stop at handing over devices. Three activities bring students, companies and their employees closer to the cause.',
    blocks: [
      { type: 'feature', title: 'Build for Good Hackathon 2026', img: 'img/bfg-finalists.jpg',
        text: 'A national social-impact hackathon: a 45-day virtual cohort where students across India built real solutions on six themes (livelihoods, health, education, environment, civic voice, safety). It ended in a National Finale on 15 August 2026 at the Deshpande Foundation in Hubballi.',
        stats: [['100,000+', 'People reached'], ['230+', 'Institutions represented'], ['35', 'Finalist teams'], ['235', 'Students in 22 mentor groups']] },
      { type: 'feature', title: 'The Renew Desk', img: 'img/renew-desk.jpg',
        text: 'On 29 October 2026, during Microsoft’s Give Month, Sama set up a Renew Desk at Microsoft. Our Ops team showed employees how refurbishment works and let them explore the inside of laptops with their own hands. Microsoft employees were also invited to mentor beneficiaries who receive laptops, and Microsoft donated laptops for people in its wider community who need digital access. A Renew Desk can be set up at any workplace.',
        link: ['Renew Desk post on LinkedIn', 'https://www.linkedin.com/company/thesama/posts/'] },
      { type: 'pair', title: 'Employee volunteering and engagement', items: [
        ['Mentorship and Skills', 'Company teams run masterclasses, career conversations and digital-skills sessions with students. So far: 35+ hours volunteered, 20+ hours of mentoring, 8 masterclasses, 250+ students engaged.'],
        ['Joy of Repair and Repurposing (new)', 'Employees follow a device’s journey hands-on, sometimes refurbishing machines their own team once used, through refurbishment sessions and Repurposing Days in Pune and Bengaluru.'],
      ] },
      { type: 'task', kind: 'think', id: 't11', qs: [
        ['t11-1', 'If you had to design Sama’s next hackathon, what would the theme be? Who would take part, and what would a winning idea look like?'],
      ] },
    ],
    status: 'Our laptop is at work in a Sama Digi Kendra, and around it, students and companies are joining in.',
  },
  {
    n: 12, day: 2, id: 'comms', title: 'Telling the Story: Comms Team', stop: 'kendra', time: '60 min',
    intro: 'Every laptop’s journey is a story, and the Comms team makes sure the world hears it.',
    blocks: [
      { type: 'channels', title: 'Explore our channels', items: [
        ['Sama on LinkedIn', 'https://www.linkedin.com/company/thesama/'],
        ['Sama on Instagram', 'https://www.instagram.com/samadigitalfoundation/', 'Instagram link to be confirmed by Comms'],
        ['thesama.in', 'https://thesama.in'],
      ] },
      { type: 'faces', img: 'img/faces.jpg', title: 'Every one of them has a name.',
        text: 'Our homepage shows this collage: each face is a girl or young woman learning, studying or working on a laptop that a company once retired. This is the story every Sama post tells.' },
      { type: 'channels', title: 'Read our work, year by year', items: [
        ['Annual Report FY 2025–26', '/communications#reports'],
        ['Impact Report FY 2024–25', '/communications#reports'],
      ] },
      { type: 'video', id: 'v-comms' },
      { type: 'task', kind: 'think', id: 't12', qs: [
        ['t12-1', 'Scroll through Sama’s LinkedIn page. Which post is your favourite, and why did it stay with you?'],
        ['t12-2', 'In your understanding, what is “Brand Sama”? Describe it in three words, then in one sentence.'],
      ] },
      { type: 'hunt', id: 't12h', title: 'Treasure hunt and redesign',
        posts: [
          ['The Renew Desk at Microsoft', 'https://www.linkedin.com/company/thesama/posts/'],
          ['The Build for Good finale', 'https://www.linkedin.com/company/thesama/posts/'],
          ['A Sama Saathi story', 'https://www.linkedin.com/company/thesama/posts/'],
        ],
        todo: 'Onboarding team to pick the three posts and paste their direct links.',
        redesign: 'Pick one of them and redesign it in your own style: a new visual, a new caption, or both.',
        share: 'Share your redesign with the Comms team for feedback.' },
    ],
    status: 'Our laptop’s story is out in the world, for the next company and the next Saathi to hear.',
  },
  {
    n: 13, day: 2, id: 'role', title: 'Your Journey Begins', stop: 'home', time: '45 min',
    intro: 'Our laptop has found its home. Now it is your turn to find yours at Sama.',
    blocks: [
      { type: 'task', kind: 'think', id: 't13', title: 'Reflection', qs: [
        ['t13-1', 'Looking back at the last two days, what did you understand about Sama that you did not know before?'],
        ['t13-2', 'What is Sama for you?'],
        ['t13-3', 'What do you expect from your time here?'],
      ] },
      { type: 'role' },
      { type: 'vision2030' },
      { type: 'note', title: 'Founder’s closing note: Welcome to the team', who: 'Founder',
        todo: 'To be written by the founder. Suggested points: what your answers showed us, how your role moves laptops forward, and a warm welcome to the Sama family.' },
    ],
    status: 'Our laptop has begun its second life. So have you. Welcome to Sama.',
  },
];

/* Role card for Section 13: fill per joinee (or leave and the page shows "To be filled"). */
export const ROLE_FIELDS = [
  ['role', 'Your role'],
  ['team', 'Your team'],
  ['manager', 'You report to'],
  ['buddy', 'Your buddy'],
  ['tasks', 'Your first-week tasks'],
  ['support', 'How you will be supported'],
];

/* Video briefs, straight from the guide. Paste a link into `url` when recorded. */
export const VIDEOS = {
  'v-wishes': { title: 'Team well-wishes', section: 1, by: 'Whole team', url: null,
    brief: 'Each person: name, team, one thing they love about Sama, a one-line welcome.' },
  'v-glance': { title: 'Sama at a Glance', section: 2, by: 'Founder or Comms', url: null,
    brief: 'The problem (70 lakh laptops retired a year), what Sama does, the four initiatives, key numbers, the 1 million by 2030 goal, real footage from labs and Digi Kendras.' },
  'v-outreach': { title: 'Outreach team intro', section: 5, by: 'Outreach', url: null,
    brief: 'Who is in the team, how companies are chosen, a typical day, how the ask is made, one donation that worked.' },
  'v-meetings': { title: 'Meeting snapshots', section: 5, by: 'Outreach', url: null, photos: true,
    brief: 'Photos or short clips from corporate meetings and handovers, with permission.' },
  'v-pickup': { title: 'Corporate pickup', section: 7, by: 'Ops', url: null,
    brief: 'Arrival at the office, counting and tagging laptops, packing, loading.' },
  'v-wipe': { title: 'Data cleaning', section: 7, by: 'Ops', url: null,
    brief: 'How every drive is wiped to the NIST 800-88 standard, the erasure certificate given to the company, why companies trust this step.' },
  'v-ops': { title: 'Ops team intro', section: 8, by: 'Ops', url: null,
    brief: 'The whole team in the workspace, who does what.' },
  'v-refurb': { title: 'Refurbishment process', section: 8, by: 'Ops', url: null,
    brief: 'One laptop from arrival to ready: inspection, repair or part replacement, cleaning, OS and software install, testing, entry into RMS.' },
  'v-opsclips': { title: 'Ops member clips', section: 8, by: 'Each Ops member', url: null, series: true,
    brief: 'What they do daily, the hardest problem they faced, one experience they will never forget.' },
  'v-rms': { title: 'RMS walkthrough', section: 8, by: 'Ops', url: null,
    brief: 'Screen recording: how a laptop is entered, how its status changes, how its location and last login are tracked, how reports go to donors.' },
  'v-ngo': { title: 'Partner NGO', section: 9, by: 'Programs, with an NGO partner', url: null,
    brief: 'Who the NGO serves, how they use Sama laptops, one beneficiary moment.' },
  'v-lab': { title: 'Inside a Digital Lab', section: 9, by: 'Programs', url: null,
    brief: 'A school lab (AFE or government school): the lab, students using it, a teacher’s view.' },
  'v-saathis': { title: 'Sama Saathi stories', section: 10, by: 'Sama Saathi team', url: null,
    brief: 'Shrutika, Naina, Janki and Manisha at their centres: how they started, what services they offer, what changed for them.' },
  'v-saathilead': { title: 'Sama Saathi Program Lead', section: 10, by: 'Program Lead', url: null,
    brief: 'Their experience, achievements, milestones so far, and what is next (50 Digi Kendras by March 2027).' },
  'v-comms': { title: 'Comms Associate', section: 12, by: 'Comms Associate', url: null,
    brief: 'How Sama tells its story, the content pillars, one post they are proud of and why.' },
};

/* "For the onboarding owner: what to collect" */
export const OWNER_CHECKLIST = [
  ['founder-welcome', 'Founder’s welcome note', 1],
  ['founder-why', 'Founder’s note: Why laptops?', 4],
  ['founder-close', 'Founder’s closing note', 13],
  ['comms-pillars', 'Comms content pillars', 12],
  ['hunt-posts', 'Three LinkedIn posts for the treasure hunt', 12],
  ['insta-link', 'Instagram link', 12],
  ['role-details', 'Role details for each new joinee', 13],
  ['partner-list', 'Final partner list for the partners slide', 6],
  ['align-numbers', 'Align impact numbers: the one-pager says 20,000+ laptops; the website says 18,500+ devices deployed', 2],
];

export const SOURCES = 'Sources: Sama Initiatives & Impact one-pager (September 2026), Sama Saathi Programme Impact Report 2026, thesama.in, and Sama’s Renew Desk LinkedIn post.';
