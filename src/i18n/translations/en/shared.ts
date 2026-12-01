// ---------------------------------------------------------------------------
// ENGLISH
// ---------------------------------------------------------------------------
// Shared UI translations — navigation, layout, labels, 404
// ---------------------------------------------------------------------------

export const shared = {

  layout: {
    // Labels read by screen readers (and the mobile menu button text)
    a11y: {
      mainNav: 'Main navigation',
      mobileNav: 'Mobile navigation',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      menu: 'Menu',
      close: 'Close',
      chooseLanguage: 'Choose language',
      languages: 'Languages',
      footer: 'Footer',
      siteLinks: 'Site links',
      footerNav: 'Footer navigation',
      learningModules: 'Learning modules',
      legal: 'Legal information',
      euLogo: 'Co-funded by the European Union',
    },
    nav: {
      home: 'Home',
      about: 'About',
      learningHub: 'Learning Hub',
    },
    hero: {
      eyebrow: 'Cybersecurity lessons for upper elementary',
      subtitle:
        'Ready-to-teach lessons, challenges and games. No IT background needed. Be ready for your first lesson in about 15 minutes.',
      chipFree: 'Free',
      chipLanguages: '5 languages',
      chipOffline: 'Works offline',
      chipEU: 'EU co-funded',
      explore: 'Explore the Learning Hub',
      moreInfo: 'More Information',
    },
    footer: {
      navigation: 'Navigation',
      learningContent: 'Learning Content',
      madeWith: 'Made with support by',
    },
  },

  pages: {
    home: {
      title: 'Home',

      statModulesLabel: 'Learning\nModules',
      statChallengesLabel: 'Interactive\nChallenges',
      statGamesLabel: 'Cybersecurity\nGames',
      statPartsLabel: 'Lesson\nParts',
      statMaterialsLabel: 'Classroom\nMaterials',
      statVideosLabel: 'Videos',

      journeyEyebrow: 'The journey',
      journeyTitle: 'Seven modules, your learning path',
      journeySub: 'Teach according to your needs and schedule.',
      openHub: 'Open the full Learning Hub',
      readMore: 'Read more',
      readLess: 'Show less',
      insideEyebrow: 'What is inside',
      insideTitle: 'Everything a teacher needs, in one place',
      insideItem1: '<strong>Teaching guide</strong> and step-by-step activity plans',
      insideItem2: '<strong>Printable</strong> worksheets, cards and posters',
      insideItem3: '<strong>Videos</strong> with subtitles in 5 languages',
      insideItem4: '<strong>Clear aims</strong> and outcomes, aligned with DigComp',
      practiseEyebrow: 'Practise',
      practiseTitle: 'Learning that sticks',
      challengesShort: 'Scenario-based, in the browser, no install. Instant feedback shows why an answer is right.',
      gamesShort: 'Play-driven practice in Roblox for five modules. Good as a warm-up, reward or full lesson.',
      challengesPick: 'Open a challenge',
      gamesPick: 'Open a game',
      quickEyebrow: 'Quick start',
      quickTitle: 'Ready for your first lesson in 15 minutes',
      quickStep1: 'Open the Learning Hub and choose your language',
      quickStep2: 'Start with Digital Citizenship and read its aim',
      quickStep3: 'Download a part package and print the materials',
      quickStep4: 'Teach, then close with the interactive challenge',
      languagesEyebrow: 'Languages',
      languagesTitle: 'Teach in your language',
      languagesText: 'Download packages as a ZIP in one language. Save videos and subtitles to teach offline.',
      missionEyebrow: 'Our mission',
      missionTitle: 'Every classroom, every child',
      missionText: 'Built with European universities and practitioners, so teachers without specialist training can teach online safety with confidence.',

      learningModulesTitle: 'Learning\nModules',
      learningModulesText:
        'Empower your students with the digital literacy skills they need to navigate today\'s connected world safely and responsibly. Our seven structured learning modules guide learners step by step — from foundational concepts like digital citizenship and online privacy, to more advanced topics such as recognising phishing attempts and social engineering tactics. Each module blends clear explanations with hands-on activities, making complex cybersecurity concepts accessible and memorable regardless of prior tech experience. Designed with classroom flexibility in mind, modules can be taught sequentially as a full course or integrated individually into your existing curriculum.',

      challengesTitle: 'Interactive\nChallenges',
      challengesText:
        'Put knowledge into action with scenario-based challenges that place kids in the role of problem-solver. Each challenge presents a realistic situation — a suspicious email, an unsecured account, a deceptive link — and asks kids to think critically, make decisions, and see the consequences unfold. Immediate feedback helps learners understand not just what the right answer is, but why, reinforcing lasting understanding over rote memorization. As an educator, you get a clear window into each kid\'s reasoning, making these challenges as useful for formative assessment as they are for engagement.',

      gamesTitle: 'Cybersecurity\nGames',
      gamesText:
        'Learning sticks when it\'s fun — and our cybersecurity games are built with exactly that in mind. Covering everything from password security to identifying online threats, each game transforms key curriculum concepts into play-driven experiences that kids genuinely want to return to. Whether used as a warm-up, a reward, or a full lesson activity, the games keep learners motivated while quietly reinforcing the skills that matter most. Appropriate for a range of ages and ability levels, they\'re easy to launch in class, in a computer lab, or as an independent take-home activity.',

      aboutInitiative: 'About This Initiative',
    },

    // Privacy page (/privacy) — keep in step with what the site really stores, see e2e/privacy.spec.ts
    privacy: {
      title: "Privacy",
      footerLink: "Privacy",
      subtitle: "What this website knows about you: almost nothing. No accounts, no cookies, no tracking.",
      shortTitle: "In short",
      shortItems: [
        "You need no account, no login and no name.",
        "There are no cookies and no tracking or advertising tools.",
        "Nothing you do here is sent to us. Challenge answers and results stay on your device.",
        "Fonts, images and videos all come from this website, not from other companies.",
      ],
      storageTitle: "What is saved in your browser",
      storageIntro: "A few settings are kept in the local storage of your browser, on your device only. They are never sent anywhere.",
      storageName: "Name",
      storagePurpose: "What it holds",
      storageLocale: "The language you chose.",
      storageDark: "Light or dark mode, if you switched it yourself.",
      storageProgress: "Challenge results: best score, number of plays, and the dates of the first and last play.",
      storageSensitive: "Whether you switched on the stories about sensitive topics in Real Talk Stories.",
      storageDelete: "To delete this data, use “{button}” on the My progress page, or clear the site data in your browser settings.",
      certificate: "The name you type on the certificate is used only to print it. It is not saved.",
      hostingTitle: "Hosting",
      hostingText: "The website is hosted on GitHub Pages, a service of GitHub, Inc. Like every web server, GitHub processes technical data such as your IP address when you open a page. We do not receive these records.",
      hostingLink: "GitHub privacy statement",
      externalTitle: "Links to other websites",
      externalText: "The games run on Roblox, and some links lead to the websites of our partners. When you follow such a link you leave this website and the privacy rules of the other website apply. Nothing is loaded from those websites before you click.",
      contactTitle: "Questions",
      contactText: "If you have a question about this page, please contact one of the project partners.",
      contactLink: "Project partners",
    },

    about: {
      title: 'About',
      subtitle:
        'A free toolkit built by five European partners, so any teacher can bring cybersecurity into the classroom.',

      cofundEU: 'Supported by the EU',
      cofundEUDesc: 'This project is co-funded by the European Union’s Erasmus+ Programme.',

      missionStatement: 'Cybersecurity is an essential life skill, not a topic for specialists.',
      missionSummary: 'Children spend more time online every year, but many teachers have no ready-made, age-appropriate material. We close that gap.',
      benefitsEyebrow: 'Who benefits',
      benefitsTitle: 'Built for the people in education',
      benefitEducators: 'Educators',
      benefitEducatorsDesc: 'Ready-to-use, flexible cybersecurity teaching materials, no deep technical expertise needed.',
      benefitStudents: 'Students',
      benefitStudentsDesc: 'Practical digital safety skills through interactive, memorable learning experiences.',
      benefitSchools: 'Schools and partners',
      benefitSchoolsDesc: 'A scalable framework for raising cybersecurity literacy across diverse contexts.',
      coreValuesEyebrow: 'What guides us',
      partnersEyebrow: 'KidCy Project',
      partnersHeading: 'Five partners, five countries',
      visitWebsite: 'Visit website',
      countryLI: 'Liechtenstein',
      countryCZ: 'Czechia',
      countryNO: 'Norway',
      countryAT: 'Austria',
      countryLT: 'Lithuania',
      fundingEyebrow: 'Funding',
      involvedIssueTitle: 'Report an issue',
      involvedIssueDesc: 'Found an error or a translation problem? Open an issue on GitHub.',
      involvedIssueCta: 'Open an issue',
      involvedFeedbackTitle: 'Share classroom feedback',
      involvedFeedbackDesc: 'Tell us what worked and what did not in your class.',
      involvedFeedbackCta: 'Send feedback',
      involvedPartnerTitle: 'Partner with us',
      involvedPartnerDesc: 'Contact any project partner with ideas or proposals.',
      involvedPartnerCta: 'See partners',
      ctaTitle: 'Ready to teach?',
      ctaText: 'Free to use, adapt and share.',
      viewOnGithub: 'View on GitHub',

      missionTitle: 'Our Mission',
      missionP1:
        'The internet, smartphones, and social media are now a natural part of children\'s everyday lives — full of opportunity, but also real risks. As young people spend more time online, cybersecurity has become an essential life skill, not just a topic for specialists.',
      missionP2:
        'Yet many educators face a genuine challenge: without specialist training or ready-to-use materials, bringing these topics into the classroom in a clear, age-appropriate way can feel daunting. That\'s exactly why this platform exists.',
      missionP3:
        'We provide accessible, engaging resources designed specifically for teachers and kids, so that every classroom — regardless of technical background — can equip young people with the knowledge, confidence, and practical skills to explore the digital world safely and responsibly.',

      initiativeDesc: 'This toolkit is based on the KidCy Project – a collaborative effort between leading institutions in cybersecurity education and research across Europe, each bringing unique expertise and perspectives to create a comprehensive learning experience for young learners.',
      uniLiechtenstein: 'University of Liechtenstein',
      uniLiechtensteinDesc:
        'A research-driven institution with expertise in information systems and digital technologies, the University of Liechtenstein brings a strong foundation in applied tech research to the project, helping shape evidence-based approaches to cybersecurity education.',
      cyberSecurityHub: 'CyberSecurity Hub',
      cyberSecurityHubDesc:
        'A dedicated cybersecurity organisation focused on making digital safety knowledge accessible to everyone. CyberSecurity Hub drives the project\'s educational content and outreach, ensuring resources are practical, engaging, and relevant for real classroom use.',
      uniInlandNorway: 'University of Inland Norway',
      uniInlandNorwayDesc:
        'With a strong commitment to inclusive and future-ready education, the University of Inland Norway contributes pedagogical expertise and experience in developing learning materials that are effective across diverse school environments.',
      uniInnsbruck: 'University of Innsbruck',
      uniInnsbruckDesc:
        'One of Central Europe\'s leading research universities, the University of Innsbruck brings academic depth and technical expertise to the project, supporting the development of rigorous, curriculum-aligned cybersecurity content for young learners.',
      vilniusUni: 'Vilnius University',
      vilniusUniDesc:
        'As one of the oldest and most respected universities in the Baltic region, Vilnius University contributes both research capacity and a broad regional perspective, helping ensure the project\'s resources reflect the diverse needs of European classrooms.',

      coreValuesTitle: 'Our Core Values',
      scalableImpact: 'Scalable Impact',
      scalableImpactDesc:
        'Good cybersecurity education shouldn\'t depend on where a child goes to school. By equipping educators with ready-to-use materials and practical guidance, our resources are designed to reach kids across diverse schools and classrooms — growing in reach without growing in complexity.',
      internationalCollab: 'International Collaboration',
      internationalCollabDesc:
        'Cyber threats don\'t stop at borders, and neither does our approach. By connecting educators, researchers, and institutions across countries, we build a richer, more diverse pool of knowledge — so that every resource we create benefits from real classroom experience across Europe.',
      practicalAdaptable: 'Practical &\u00a0Adaptable',
      practicalAdaptableDesc:
        'We know that no two classrooms are the same. That\'s why every module, challenge, and game is built to be flexible — easy to integrate into existing lessons, adaptable to different teaching styles, and accessible to educators regardless of their technical background.',
      europeanCohesion: 'European Digital Cohesion',
      europeanCohesionDesc:
        'Based on the European Digital Competence Framework (DigComp), we\'re working towards a shared standard of cybersecurity literacy for young learners across Europe. By encouraging the exchange of best practices between countries, we help ensure that every child — wherever they are — has access to consistent, high-quality digital safety education.',

      getInvolvedTitle: 'How to Get Involved',
      getInvolvedP1:
        'This project is an open, evolving initiative, and we believe the best cybersecurity education grows through collaboration.',
      getInvolvedP2:
        'Whether you\'re an educator with classroom experience, a researcher, a practitioner, or an organisation working with young learners, your perspective matters — and we\'d love to hear from you. If you have feedback on our materials, ideas for new learning activities, or proposals for partnership, your input directly shapes how these resources develop and improve.',
      getInvolvedP3:
        'Getting involved is simple: reach out to any of the project partners listed on this website, and let\'s work together to make quality cybersecurity education accessible to every child.',
    },
    

    hub: {
      title: 'Learning Hub',
      subtitle:
        'This is the central space for all project modules, training materials, and educational resources. Here you will find ready-to-use lessons, practical activities, and guidance designed to support cybersecurity education in diverse classroom settings. All materials are structured, adaptable, and created to help educators confidently introduce digital safety topics to children. Whether you are looking for complete modules or individual teaching resources, the Learning Hub provides everything you need in one place.',

      labels: {
        showDetails: 'Show parts & activities',
        hideDetails: 'Hide parts & activities',
        goal: 'Goal',
        challenge: 'Challenge',
        challenges: 'Challenges',
        part: 'Part',
        parts: 'Parts',
        step: 'Step',
        steps: 'Steps',
        material: 'Material',
        materials: 'Materials',
        video: 'Video',
        videos: 'Videos',
        subtitles: 'Subtitles',
        game: 'Game',
        games: 'Games',
        activityPlan: 'Activity Plan',
        guide: 'Guide',
        interactiveChallenge: 'Interactive Challenge',
        cybersecurityGame: 'Cybersecurity Game',
      },

      contentPage: {

        download: 'Download',
        downloadGuide: 'Download Teaching Guide',
        downloadIntro: 'Download Introductory Materials',
        introPackage: 'Introductory Materials',
        downloadTeachersBook: "Download Teacher's Guide Book",
        teachersBookPackage: "Teacher's Guide Book",
        downloadAll: 'Download All Materials',
        downloadPackage: 'Download Package',

        aimTitle: 'Aim of the Module',
        objectivesTitle: 'Learning Objectives',
        outcomesTitle: 'Learning Outcomes',

        guideTitle: 'Teaching Guide',
        guideDescription: 'This teaching guide offers essential context for each source and provides clear descriptions to help you effectively use the provided materials in your classroom.',

        materialPackage: 'Material Package',
        materialPackageSub: 'Everything for this part, zipped and ready.',

        dividerContent: 'What\'s Inside',
        dividerMore: 'More Resources',
        dividerActivities: 'Additional Activities',

        moduleContent: 'Module Content',
        moduleContentSubtitle: 'Explore each part of this module — activities, materials, and videos to teach with.',
          
        relatedModules: 'Other Modules',
        relatedModulesSubtitle: 'Continue building your students\' cybersecurity knowledge with these connected topics.',
      },

      aria: {
        learningModulesAriaLabel: 'Learning modules',
        moduleSummaryAriaSuffix: 'module summary',
        partListAriaSuffix: 'part list',
        expandDetailsAriaPrefix: 'Expand',
        collapseDetailsAriaPrefix: 'Collapse',
        expandDetailsAriaSuffix: 'details',
        playAriaLabel: 'Play game in Roblox app',
      },

      modules: {
        dc: {
          title: 'Digital Citizenship',
          description:
            'Digital citizenship helps students navigate online spaces with confidence, empathy, and responsibility. This module supports educators in teaching safe habits, respectful communication, and thoughtful decision-making in digital environments.',
          parts: {
            p1: {
              title: 'What is a Digital Environment?',
            },
            p2: {
              title: 'What Does it Mean to be a Digital Citizen?',
            },
            p3: {
              title: 'How to Stay Safe in Digital Environments - Privacy Settings',
            },
            p4: {
              title: 'How to Act Savvy in Digital Environments - Being Wise and Resilient',
            },
            p5: {
              title: 'How to Act Responsibly in Digital Environments - Respecting Ourselves and Others in Digital Environments',
            },
          },
        },
        ap: {
          title: 'Attacker Perspective',
          description:
            'This module helps children understand how attackers might try to gain their trust and how to make safer choices. The attacker perspective module supports educators in teaching children about the tactics that adversaries use to gain trust and how to recognise and respond to these tactics.',
          parts: {
            p1: {
              title: 'Let us Define the Circle of Trusted People',
            },
            p2: {
              title: 'What is an Attacker?',
            },
            p3: {
              title: 'What are the Attacker Techniques?',
            },
          },
        },
        at: {
          title: 'Authentication',
          description:
            'Authentication helps students understand how we prove who we are online. This module supports educators in teaching strong sign-in habits, why extra verification matters, and how to keep accounts protected.',
          parts: {
            p1: {
              title: 'What is Identity and What are Digital Assets?',
            },
            p2: {
              title: 'What is Authentication and Why is it Important?',
            },
            p3: {
              title: 'How to Create Strong Usernames and Passwords',
            },
            p4: {
              title: 'How to Manage Passwords Securely - Using a Password Manager',
            },
            p5: {
              title: 'How to Protect Our Digital Identity - Making Safe and Responsible Choices',
            },
          },
        },
        dp: {
          title: 'Data Privacy',
          description:
            'Data privacy helps students understand what information is personal, why it matters, and how to make careful choices when sharing online. This module supports educators in building safe, confident decision-making around private data.',
          parts: {
            p1: {
              title: 'What is Private Data?',
            },
            p2: {
              title: 'Data Sharing',
            },
            p3: {
              title: 'Data Detectives - Digital Footprints',
            },
            p4: {
              title: 'Clean Up Your Digital Footprint',
            },
          },
        },
        se: {
          title: 'Social Engineering',
          description:
            'Social engineering is when someone uses pressure, tricks, or false trust to get information or access. This module helps educators teach students how to spot manipulation and respond safely.',
          parts: {
            p1: {
              title: 'What is Social Engineering?',
            },
            p2: {
              title: 'Why is Social Engineering Used by Attackers?',
            },
            p3: {
              title: 'Recognising Social Engineering in Everyday Contexts',
            },
            p4: {
              title: 'Protecting Yourself and Others from Social Engineering',
            },
          },
        },
        mw: {
          title: 'Malware',
          description:
            'Malware is harmful software that can slow devices, steal information, or cause damage. This module helps educators teach students how malware spreads and how to keep devices safe.',
          parts: {
            p1: {
              title: 'What is Malware?',
            },
            p2: {
              title: 'Malware Types',
            },
            p3: {
              title: 'Recognising Malware',
            },
            p4: {
              title: 'Protection Measures Against Malware',
            },
          },
        },
        dm: {
          title: 'Digital Misuse',
          description:
            'Digital misuse includes harmful behaviour online such as threats, harassment, or unwanted contact. This module helps educators teach students to recognise unsafe behaviour, set boundaries, and find support.',
          parts: {
            p1: {
              title: 'Misinformation',
            },
            p2: {
              title: 'Disinformation',
            },
            p3: {
              title: 'Cyberbullying',
            },
            p4: {
              title: 'Stranger Danger',
            },
            p5: {
              title: 'Influencers',
            },
            p6: {
              title: 'Dealing with Digital Misusers',
            },
          },
        },
      },

      challenges: {
        openChallengeCta: 'Open Challenge',
        challengeFallbackDescription: 'Open the module challenge and explore the activity.',

        dc: {
          description:
            'Decide what\'s safe and responsible to share online by reviewing different types of content and making thoughtful choices about what to post.',
        },
        ap: {
          description:
            'Examine this social media profile as if you were a hacker looking for weak spots. What information would you target?',
        },
        at: {
          description:
            'Build a stronger password one round at a time. Each level adds a new ingredient to your password recipe!',
        },
        dp: {
          description:
            'Decide what information is safe to share and what to keep private. Sort different types of data into the right categories to protect your digital footprint.',
        },
        se: {
          description:
            'Become a Message Detective and spot which messages are safe and which are phishing attempts. Use clues to make the right call.',
        },
        mw: {
          description: 'Make smart choices to keep devices healthy and fast.',
        },
        dm: {
          description:
            'Make choices. See consequences. Learn how to handle cyberbullying, online pressure, and digital misuse.',
        },
      },

      games: {
        playGameCta: 'Play Game',
        noGame: 'No Game Available',
        noGameDescription: 'No game is currently available for this module.',

        howItWorks: 'How it Works',
        tipLabel: 'Tip',
        gameInstructions:
          'To play the game, you need to have the Roblox app installed on your device. After clicking the Play button, the game will open in the Roblox application. If you don\'t have Roblox installed yet, you will be prompted to download and install it first.',
        tip: 'For the best experience, make sure you have the Roblox app installed on your device before clicking the Play button.',
        playGame: 'Play',

        download: {
          heading: 'Download the game files',
          description:
            'Want to adapt the game for your class or keep improving it? Download the Roblox place file and open it in Roblox Studio. Each game is a standalone file, and the Games Hub lets players join the other games.',
          button: 'Download this game',
          hubButton: 'Download the Games Hub',
          stepsTitle: 'How to open the file',
          steps: [
            'Install Roblox Studio (free) and sign in with your Roblox account.',
            'Double-click the downloaded .rbxl file, or choose File > Open from File in Studio.',
            'Edit the game, then use File > Publish to Roblox to save your own copy.',
          ],
          moreInfoText: 'More information can be found',
          moreInfoLinkText: 'here',
          installGuideLabel: 'Roblox Studio Installation Guide (opens in a new tab)',
          publishGuideLabel: 'Roblox Publishing Guide (opens in a new tab)',
          noteLabel: 'Good to know:',
          note:
            'Your published copy gets a new place ID. The Games Hub teleports players using the IDs of the original games, so after publishing, replace those IDs in the hub with the IDs of your own copies.',
        },

        resources: {
          heading: 'Guides and video walkthroughs',
          description:
            'Guides for developers, teachers and students, plus video walkthroughs of this game that you can download and show offline.',
          guidesTitle: 'Guides',
          guides: {
            developer: { title: 'Developer Guide', description: 'For people who want to edit and extend the games.' },
            teacher: { title: 'Teacher Guide', description: 'For teachers who run the games in class.' },
            student: { title: 'Student Guide', description: 'For students who play the games.' },
          },
          comingSoon: 'Coming soon',
          download: 'Download',
          videosTitle: 'Video walkthroughs',
          videosDescription: 'Watch how the game works before you play, or show it to the class.',
          videoKinds: {
            intro: 'Intro',
            minigame: 'Minigame',
            hints: 'Hints',
            finale: 'Finale',
            hub: 'Games Hub walkthrough',
          },
        },

        at: {
          title: 'Master Spell: Unlock the Vault',
          description: 'Step into a fantasy world where your knowledge of authentication becomes the key to progress.',
          subtitle: 'Step into a fantasy world where your knowledge of authentication becomes the key to progress. Begin by choosing the stronger of two passwords to build a bridge, then face a castle challenge where you\'ll test your understanding of two-factor authentication by tracking the correct knight. As you continue, identify which items are digital and secure them by creating strong passwords, storing each one in a magical book. After repeating this process, craft a powerful Master Spell and use it to unlock hidden chests—proving you\'ve mastered the principles of strong passwords and authentication before returning to your home room.',
          altText: 'Game thumbnail',
        },
        dp: {
          title: 'Secrets of the Pearl & Shell',
          description: 'Step into a whimsical world where your choices shape how well you protect your personal information.',
          subtitle: 'Step into a whimsical world where your choices shape how well you protect your personal information. Begin by sorting information as public or private, using seashells and pearls to decide what should be shared and what should stay hidden. Then move to a social media challenge, where you\'ll review posts on a phone-like interface and decide whether they are safe to share or reveal sensitive data. As you continue, follow a mysterious gnome to uncover your digital traces, answering questions about topics like cookies and VPNs. In the final stage, respond to phone alerts about managing and cleaning up your digital footprint, proving your understanding of data privacy before completing your journey.',
          altText: 'Game thumbnail',
        },
        se: {
          title: 'Scam or Safe? Don\'t Fall for It!',
          description: 'Step into a high-stakes challenge where your ability to spot deception is the key to survival.',
          subtitle: 'Step into a high-stakes challenge where your ability to spot deception is the key to survival. Begin by jumping between platforms and identifying whether examples like websites, messages, or emails are legitimate or phishing attempts—choose correctly to move forward, but make a mistake and risk losing your shield and falling. As the challenge intensifies, continue across a more demanding path where each step presents a new scenario, requiring you to decide whether it is phishing, safe, or uncertain. Prove your awareness of social engineering tactics and sharpen your instincts as you navigate this dangerous path.',
          altText: 'Game thumbnail',
        },
        mw: {
          title: 'Malware Madness Race',
          description: 'Step into a fast-paced race where understanding malware gives you the edge.',
          subtitle: 'Step into a fast-paced race where understanding malware gives you the edge. Begin by exploring different items on the track—such as viruses, worms, ransomware, and protective tools like antivirus software, firewalls, and updates—each with its own effect and real-world meaning. Then speed through three laps, collecting items that can either boost your performance or slow you down, depending on whether they represent threats or protections. At the finish line, review what you\'ve gathered and learn how each element connects to real-world cybersecurity, along with practical tips on how to stay protected.',
          altText: 'Game thumbnail',
        },
        dm: {
          title: 'Kindness Quest: Save the City',
          description: 'Step into a lively city where digital conflicts have caused tension among its inhabitants.',
          subtitle: 'Step into a lively city where digital conflicts have caused tension among its inhabitants. Take on the role of a problem-solver as you help people navigate issues like cyberbullying, deepfakes, and online misuse, making thoughtful choices to resolve their disputes. With each conflict you successfully address, relationships improve and the city grows more welcoming. Watch as your actions transform the atmosphere—leading to a joyful celebration where the community comes together and the once-distant mascot becomes increasingly friendly.',
          altText: 'Game thumbnail',
        },
      },
    },
  
    notFound: {
      title: '404 - Page Not Found',
      code: '404',
      heading: 'You\'ve Wandered Off the Digital Path!',
      message:
        'The page you are looking for might have been removed, had its name changed, or is temporarily unavailable. Let\'s get you back to safe shores.',
      backHome: 'Navigate Back Home',
    }
  },
}
