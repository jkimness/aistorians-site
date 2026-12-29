import type { Lang } from './index';

export const COPY = {
  en: {
    meta: {
      home: { title: 'Jae Kim, AI speaker and writer of ai storians', description: 'Know where the AI world is heading. Build your solution based on the future. AI business integration, advertising and marketing, and talks by Jae Kim.' }, // description approved 2026-10-28
      services: { title: 'Services, Jae Kim', description: 'AI business integration, advertising and marketing, and speaking. Three ways to work with Jae Kim.' }, // approved 2026-10-28
      speaking: { title: 'Speaking, Jae Kim', description: 'Talks on AI, records, trust, and judgment for teams, leaders, and client events. In Korean or English.' },
      contact: { title: 'Contact Jae Kim', description: 'AI business integration, advertising and marketing, speaking and lectures. Tell me what you have in mind.' }, // approved 2026-10-28
      about: { title: 'About Jae Kim', description: 'Writer of ai storians, former PR strategist at Edelman, co-host of FIRE사이드챗.' },
      writing: { title: 'Writing, ai storians', description: "Essays on what AI means for the people who don't build it. Newest first." }, // approved 2026-12-29
      podcast: { title: 'FIRE사이드챗, the podcast', description: 'A Korean tech news show, co-hosted with a semiconductor engineer.' }, // approved 2026-12-29
    },
    home: {
      kicker: 'Jae Kim',
      headline: ['Know where the AI world is heading.', 'Build your solution based on the future.'],
      primary: 'Get in touch', // approved 2026-10-28 (was 'Start a conversation')
      // approved 2026-10-27: links only
      links: [
        { key: 'youtube', label: 'YouTube', name: '@firesidechathq' },
        { key: 'morganLetter', label: 'Substack', name: 'Morgan Letter' },
        { key: 'threads', label: 'Threads', name: '@jkimmorgan' },
      ],
      servicesTitle: 'Services', // approved 2026-10-27 (was 'What I do')
      services: [
        // approved 2026-10-28: plain English, matched to the three things the service does
        { key: 'ai', title: 'AI Business Integration', text: 'Put AI to work in your business. I help leadership teams define their story for the AI era, build AI content systems a small team can run, and research new markets.', link: 'See how it works' },
        { key: 'marketing', title: 'Advertising & Marketing', text: 'Advertising, sponsorship, and partnership inquiries. Plus marketing consulting for your brand.', link: 'See the options' },
        { key: 'speaking', title: 'Speaker & Lectures', text: "Keynotes, lectures, and workshops on what AI changes and what it never will. For teams, leaders, and clients who don't build AI but have to work with it.", link: 'See the talks' },
      ],
      podcastTitle: 'FIRE사이드챗',
      podcastText: 'A Korean tech news show, co-hosted with a semiconductor engineer.', // approved 2026-12-29
      // approved 2026-10-28: the general call, now that services are more than speaking
      finalTitle: 'Have a project or an event in mind?',
      finalText: "Tell me what you need. I'll reply within two business days.",
      finalButton: 'Get in touch',
    },
    newsletter: {
      lines: ['Information is cheap. Access is nearly free.', 'Interpretation is expensive. Trust is the most expensive.'],
      sub: 'Get new essays by email. Free.', // approved 2026-12-29
      button: 'Subscribe free',
    },
    services: {
      kicker: 'Jae Kim',
      title: 'Services',
      lede: 'Three ways to work with me. Each starts with the same question: where is the AI world heading, and what should you build for it?', // approved 2026-10-28
      ai: {
        id: 'ai-business-integration',
        title: 'AI Business Integration',
        // from the approved Advisory page (2026-10-20), reworded in the copy review: approved 2026-10-28
        lede: 'AI is changing how customers find, trust, and remember a company. I help leadership teams put AI to work: define the story, build the content system, and research new markets.',
        helpTitle: 'What I help with',
        help: [
          { title: 'Story strategy for the AI era', text: 'Positioning and leadership messaging for a market where anyone can generate content, so who says it matters more than ever.' },
          { title: 'AI content systems', text: 'Explainer videos, short-form channels, and a production process a small team can run every week.' },
          { title: 'Research for going global', text: 'Market, competitor, and channel research for brands going abroad, written so your team can make a decision, not just read a report.' },
        ],
        howTitle: 'How we work',
        how: [
          { title: 'First conversation', text: 'What you sell, who buys it, and what is in the way.' },
          { title: 'Research', text: 'Your market, your competitors, and how AI already describes you.' },
          { title: 'Build', text: 'The story, the content, and a system that keeps it going.' },
          { title: 'Review', text: "What moved, what didn't, and what to change next." },
        ],
        whoTitle: "Who it's for",
        who: "CEOs, founders, and marketing leads who don't build AI but already compete in the AI era.",
        note: 'Delivered with nesscre8tive × AI Storians. Examples of past work on request.',
        cta: 'Get in touch',
      },
      marketing: {
        id: 'advertising-marketing',
        title: 'Advertising & Marketing',
        // approved 2026-10-28
        lede: 'Advertising, sponsorship, and partnership inquiries. Plus marketing consulting for brands that want to be found and trusted in the AI era.',
        asksTitle: 'What you can ask about',
        asks: [
          { title: 'Advertising and sponsorship', text: 'Ads and sponsored content. Tell me your brand, your audience, and your timing.' },
          { title: 'Brand partnerships', text: 'Collaborations, co-produced content, and events with brands that fit.' },
          { title: 'Marketing consulting', text: 'Positioning, campaigns, and content strategy for your brand.' },
        ],
        cta: 'Send a business inquiry',
      },
      speaking: {
        id: 'speaking',
        title: 'Speaker & Lectures',
        lede: "Keynotes, lectures, and workshops on what AI changes and what it never will. For teams, leaders, and clients who don't build AI but have to work with it.",
        talksTitle: 'Talks',
        more: 'See talks and formats',
        cta: 'Book Jae to speak',
      },
    },
    speaking: {
      kicker: 'Jae Kim',
      title: 'Speaking',
      lede: 'Most AI talks are too technical or too vague. Mine start from one idea: AI learned everything it knows from human records, so the people who keep good records win. Your team leaves knowing what to do on Monday.',
      talksTitle: 'Talks',
      talks: [
        { n: 1, title: 'We Are All Historians of the AI Era', text: 'Why your records are now an asset, and how to start keeping better ones.', who: 'All staff, general audiences' },
        { n: 2, title: 'What AI Cannot Replace', text: 'The messenger, the host, the tradition, the storyteller. Four roles AI cannot fill, and the brands already winning with them.', who: 'Brand, marketing, and sales teams' },
        { n: 3, title: 'The One Who Can Say Stop', text: 'Judgment in the age of automation. What leaders still have to decide themselves.', who: 'Executives and leadership programs' },
        { n: 4, title: 'Money Arrives First', text: 'How money moves in every technology revolution, and what that tells us about this one. No stock picks.', who: 'Client events at financial firms' },
      ],
      forLabel: 'For',
      formatsTitle: 'Formats',
      formats: ['Keynote, 40 to 60 minutes', 'Workshop, 2 to 3 hours', 'Fireside chat, on stage with your host', 'In Korean or English'],
      bioTitle: 'Speaker bio',
      bio: 'Jae Kim writes ai storians, essays on what AI means for the people who don\'t build it. A former PR strategist at Edelman, where Jae led communication strategy for luxury brands such as Chanel and Ananti, and a communications strategist at Jackson Dawson, Jae spent a decade shaping stories for brands. Today Jae is an AI strategy consultant, lecturer, and speaker on the future of AI and branding in the AI era, and co-hosts FIRE사이드챗, a Korean tech news show.', // approved 2026-12-29
      faqTitle: 'Questions',
      faq: [
        { q: 'Where do you speak?', a: 'In person in Korea and the US, or online.' },
        { q: 'How far ahead should we book?', a: "Four weeks is ideal. If it's sooner, ask anyway." },
        { q: 'Can we record the talk?', a: 'Yes. Just let me know in advance.' },
        { q: 'What does it cost?', a: 'Share your budget range in your message.' },
      ],
      finalTitle: 'Planning an event?',
      finalText: "Tell me about your audience. I'll reply within two business days.",
      cta: 'Book Jae to speak',
    },
    contact: {
      kicker: 'Jae Kim',
      title: 'Contact', // approved 2026-10-28 (was 'Book Jae')
      lede: 'Tell me what you have in mind. I read every message myself.', // approved 2026-10-28
      typeLabel: 'What is this about?', // approved 2026-10-28
      types: { ai: 'AI Business Integration', marketing: 'Advertising & Marketing', speaking: 'Speaker & Lectures', other: 'Something else' },
      speakingTitle: 'For speaking requests', // approved 2026-10-28
      fields: {
        org: 'Organization', event: 'Event name', date: 'Date', location: 'Location or online', audience: 'Audience size and who they are',
        language: 'Language', ko: 'Korean', en: 'English', name: 'Name', email: 'Email', phone: 'Phone',
        message: 'Message', // approved 2026-10-28
      },
      optional: 'optional',
      button: 'Send message',
      delivery: 'Web3Forms delivers your message to Jae. Please leave out sensitive information.',
      privacy: 'Privacy policy',
      mailButton: 'Open email app', // approved 2026-12-29
      mailNote: 'Send the draft in your email app. If you use webmail, write directly to', // approved 2026-12-29
      gmail: 'Write in Gmail', // approved 2026-12-29
      done: "Thank you. Your message is in. You'll hear back within two business days.",
      direct: 'Prefer email?',
    },
    about: {
      kicker: 'ai storians',
      title: 'About Jae Kim',
      photoAlt: 'Jae Kim',
      paras: [
        'Jae Kim writes about AI and investing, and about a harder question underneath both: not just how people survive the AI shift, but how they win it.',
        'Jae writes ai storians, essays built on one idea: AI learned everything it knows from human records, so we are all historians of the AI era now.', // approved 2026-12-29
        'Jae spent a decade shaping stories for brands. As a PR strategist at Edelman, Jae led communication strategy and PR for high-end luxury brands such as Chanel and Ananti, then went on to Jackson Dawson as a communications strategist.',
        'Today Jae works as an AI strategy consultant, helping companies and brands find their footing in the AI era, and as a lecturer and speaker on the future of AI and what branding means when machines read everything.',
        'Jae also writes Morgan Letter, an investing letter in Korean, and co-hosts FIRE사이드챗, a Korean tech news show.',
      ],
      believeTitle: 'What I believe',
      beliefs: [
        { title: 'Human story', text: 'Perfection has no audience. Stories are born from flaws.' },
        { title: 'Trust', text: 'Anything can be generated now. So "who said it" is the last signature left on content.' },
        { title: 'Tradition', text: 'AI can make anything new. The one thing it cannot make is something old.' },
      ],
      whyTitle: 'Why "storians"?',
      why: [
        'Story plus historian. History was never everyone\'s story. It was the story of whoever kept the records.',
        'Then AI arrived, and it changed one thing forever: the machines read everything. Every post, every review, every line of code. For the first time in history, ordinary records became the raw material of the most powerful technology on Earth.',
        'The pen is back in everyone\'s hands. The question is who will write.',
      ],
      findTitle: 'Where to find my work',
      ctaTitle: 'Want Jae at your event?',
      cta: 'Book Jae to speak',
    },
    writing: {
      kicker: 'ai storians',
      title: 'Writing',
      lede: "Essays on what AI means for the people who don't build it. Newest first.", // approved 2026-12-29
    },
    podcast: {
      kicker: 'Podcast',
      title: 'FIRE사이드챗',
      lede: 'A Korean tech news show, co-hosted with a semiconductor engineer.', // approved 2026-12-29
      // approved 2026-10-27 (translated from strategy v1 3.5)
      about: 'A writer who reached financial independence and a semiconductor engineer talk about tech. Not a stock picking show. A tech news show.',
      hostsTitle: 'Hosts',
      hosts: [
        { name: 'Jae Kim', text: 'Writer of ai storians.' },
        { name: 'LK', text: 'KAIST BS, MS, and PhD. Semiconductor engineer at a big tech company.' },
      ],
      listen: 'Listen and watch',
      watchLatest: 'Watch the latest episode',
      live: 'Live', // approved 2026-10-27 ('라이브')
      liveNote: 'Live on YouTube', // approved 2026-10-28
      kvAlt: 'FIRE사이드챗 illustration: the two hosts in armchairs by a fireplace',
      inKorean: 'The show is in Korean.',
    },
  },
  ko: {
    meta: {
      home: { title: '제이킴모건의 AI 강연과 에세이 | ai storians', description: '제이킴모건의 AI 전략과 브랜딩 에세이, 기업 자문, 한국어와 영어 강연 안내입니다.' },
      services: { title: '서비스, 제이킴모건', description: 'AI 비즈니스 전략, 광고와 마케팅, 강연과 강의. 제이킴모건과 함께 일하는 세 가지 방법.' },
      speaking: { title: '강연, 제이킴모건', description: '임직원, 리더, 고객 행사를 위한 AI 강연. 기록, 신뢰, 판단. 한국어와 영어.' },
      contact: { title: '문의, 제이킴모건', description: 'AI 비즈니스 전략, 광고와 마케팅, 강연과 강의 문의. 어떤 일인지 알려 주세요.' },
      about: { title: '제이킴모건 소개', description: 'ai storians 작가, 전 에델만 PR 전략가, FIRE사이드챗 공동 진행.' },
      writing: { title: '글, ai storians', description: 'AI가 일과 사업, 사람 사이의 신뢰를 어떻게 바꾸는지 제이킴모건이 씁니다.' },
      podcast: { title: 'FIRE사이드챗', description: '반도체 엔지니어와 함께하는 테크 뉴스 토크쇼.' },
    },
    home: {
      kicker: '제이킴모건',
      headline: ['AI가 바꿀 세상을 먼저 읽으세요.', '그 미래에 맞춰 사업을 설계하세요.'],
      primary: '문의하기',
      links: [
        { key: 'youtube', label: 'YouTube', name: '@firesidechathq' },
        { key: 'morganLetter', label: 'Substack', name: '모건 레터' },
        { key: 'threads', label: 'Threads', name: '@jkimmorgan' },
      ],
      servicesTitle: '서비스',
      services: [
        { key: 'ai', title: 'AI 비즈니스 전략', text: '고객이 AI에 우리 회사를 물어보면 어떤 답이 나올까요? 그 답을 살피고, 우리 회사의 강점이 드러나는 콘텐츠를 꾸준히 만드는 방법을 함께 설계합니다.', link: '진행 방식 보기' },
        { key: 'marketing', title: '광고와 마케팅', text: '브랜드에 맞는 광고와 협업을 기획합니다. 누구에게 어떤 이야기를 전할지 고민이라면 마케팅 전략부터 함께 세웁니다.', link: '자세히 보기' },
        { key: 'speaking', title: '강연과 강의', text: 'AI가 바꾸는 것과 끝내 바꾸지 못하는 것에 대한 키노트, 강의, 워크숍. AI를 만들지는 않지만 AI와 살아야 하는 임직원, 리더, 고객을 위한 강연입니다.', link: '강연 보기' },
      ],
      podcastTitle: 'FIRE사이드챗',
      podcastText: '반도체 엔지니어와 함께하는 테크 뉴스 토크쇼.',
      finalTitle: '준비 중인 프로젝트나 행사가 있으신가요?',
      finalText: '필요한 것을 알려 주세요. 영업일 기준 이틀 안에 답변드립니다.',
      finalButton: '문의하기',
    },
    newsletter: {
      lines: ['정보는 쌉니다. 구하는 데는 돈이 거의 들지 않습니다.', '해석은 비쌉니다. 신뢰는 가장 비쌉니다.'],
      sub: '영문 에세이를 이메일로 받아 보세요.',
      button: '무료 구독',
    },
    services: {
      kicker: '제이킴모건',
      title: '서비스',
      lede: 'AI를 사업에 적용하려는 팀, 새로운 고객을 만나려는 브랜드, 강연을 준비하는 분과 함께 일합니다.',
      ai: {
        id: 'ai-business-integration',
        title: 'AI 비즈니스 전략',
        lede: '고객이 AI에 우리 회사를 물어보면 어떤 답이 나올까요? 그 답을 살피고, 우리 회사의 강점이 드러나는 콘텐츠를 꾸준히 만드는 방법을 함께 설계합니다.',
        helpTitle: '함께 하는 일',
        help: [
          { title: '브랜드 메시지', text: '경쟁사와 비교해 우리만 할 수 있는 이야기를 찾고, 대표가 직접 전할 메시지를 만듭니다.' },
          { title: 'AI 콘텐츠 시스템', text: '작은 팀이 설명 영상과 짧은 콘텐츠를 기획하고 제작해 배포하는 과정을 만듭니다.' },
          { title: '해외 진출 리서치', text: '해외로 나가는 브랜드를 위한 시장, 경쟁사, 채널 리서치. 읽고 끝나는 보고서가 아니라 팀이 결정할 수 있게 만듭니다.' },
        ],
        howTitle: '진행 방식',
        how: [
          { title: '첫 대화', text: '무엇을 팔고, 누가 사고, 무엇이 가로막고 있는지.' },
          { title: '리서치', text: '시장, 경쟁사, 그리고 AI가 지금 우리 회사를 어떻게 설명하는지.' },
          { title: '구축', text: '이야기, 콘텐츠, 그리고 그것을 계속 내보내는 시스템.' },
          { title: '리뷰', text: '무엇이 움직였고 무엇이 그대로인지, 다음에 무엇을 바꿀지.' },
        ],
        whoTitle: '이런 분께',
        who: 'AI를 만들지는 않지만, 이미 AI 시대에 사업을 하고 있는 대표, 창업자, 마케팅 리더.',
        note: 'nesscre8tive × AI Storians와 함께 진행합니다. 사례는 요청하시면 보내 드립니다.',
        cta: '문의하기',
      },
      marketing: {
        id: 'advertising-marketing',
        title: '광고와 마케팅',
        lede: '광고부터 브랜드 협업까지, 비즈니스 문의를 받습니다. 그리고 AI 시대에 발견되고 신뢰받아야 하는 브랜드를 위해 마케팅 컨설팅을 합니다.',
        asksTitle: '문의할 수 있는 것',
        asks: [
          { title: '광고와 협찬', text: '광고, 협찬 콘텐츠 문의. 브랜드, 타깃, 시기를 알려 주세요.' },
          { title: '브랜드 협업', text: '결이 맞는 브랜드와의 협업, 공동 제작 콘텐츠, 행사.' },
          { title: '마케팅 컨설팅', text: '고객이 브랜드를 어떻게 기억할지 정하고 캠페인과 콘텐츠를 설계합니다.' },
        ],
        cta: '비즈니스 문의하기',
      },
      speaking: {
        id: 'speaking',
        title: '강연과 강의',
        lede: 'AI가 바꾸는 것과 끝내 바꾸지 못하는 것에 대한 키노트, 강의, 워크숍. AI를 만들지는 않지만 AI와 살아야 하는 임직원, 리더, 고객을 위한 강연입니다.',
        talksTitle: '강연 주제',
        more: '강연과 형식 보기',
        cta: '강연 섭외 문의',
      },
    },
    speaking: {
      kicker: '제이킴모건',
      title: '강연',
      lede: 'AI가 우리 팀의 일을 배운다면 어떤 기록을 보여 주시겠어요? 실제 기업 사례를 통해 무엇을 기록하고, 어디까지 자동화하고, 누가 최종 판단을 맡을지 짚어 봅니다.',
      talksTitle: '강연 주제',
      talks: [
        { n: 1, title: '우리 모두가 AI 시대의 역사학자다', text: '당신의 기록이 왜 자산이 되었는지, 그리고 더 좋은 기록을 어떻게 남기기 시작하는지.', who: '임직원 전체, 일반 청중' },
        { n: 2, title: 'AI가 대체할 수 없는 것', text: '메신저, 호스트, 전통, 스토리텔러. AI가 채우지 못하는 네 자리와, 그 자리로 이미 이기고 있는 브랜드들.', who: '브랜드, 마케팅, 영업 조직' },
        { n: 3, title: '자동화를 멈출 수 있는 사람', text: '자동화 시대의 판단. 리더가 여전히 스스로 정해야 하는 것.', who: '경영진, 리더십 과정' },
        { n: 4, title: '돈은 먼저 도착한다', text: '기술 혁명마다 돈이 어떻게 먼저 움직였는지, 그리고 이번에는 무엇을 말해 주는지. 종목 추천은 하지 않습니다.', who: '금융사 고객 행사, 자산가 모임' },
      ],
      forLabel: '청중',
      formatsTitle: '형식',
      formats: ['키노트 40~60분', '워크숍 2~3시간', '진행자와의 대담', '한국어 또는 영어'],
      bioTitle: '연사 소개',
      bio: '제이킴모건은 AI가 사람들의 일과 사업을 어떻게 바꾸는지 다루는 에세이 ai storians의 작가입니다. 에델만에서 샤넬, 아난티 같은 럭셔리 브랜드의 커뮤니케이션 전략과 PR 을 맡았고, 잭슨 도슨을 거치며 10년 동안 브랜드의 이야기를 만들었습니다. 지금은 AI 전략 컨설턴트이자 AI의 미래와 AI 시대의 브랜딩을 이야기하는 강사, 연사로 일하며, 테크 뉴스 토크쇼 FIRE사이드챗을 함께 진행합니다.',
      faqTitle: '자주 묻는 질문',
      faq: [
        { q: '어디에서 강연하시나요?', a: '한국과 미국에서 현장 강연을 합니다. 온라인으로도 가능합니다.' },
        { q: '얼마나 일찍 문의해야 하나요?', a: '행사 4주 전이면 좋습니다. 일정이 촉박해도 문의해 주세요.' },
        { q: '녹화해도 되나요?', a: '미리 말씀해 주시면 됩니다.' },
        { q: '강연료는 어떻게 정하나요?', a: '문의 내용에 예산 범위와 강연 형식을 적어 주시면 확인 후 답변드리겠습니다.' },
      ],
      finalTitle: '행사를 준비하고 계신가요?',
      finalText: '청중에 대해 알려 주세요. 영업일 기준 이틀 안에 답변드립니다.',
      cta: '강연 섭외 문의',
    },
    contact: {
      kicker: '제이킴모건',
      title: '문의',
      lede: '어떤 일인지 알려 주세요. 문의는 제가 직접 읽습니다.',
      typeLabel: '어떤 문의인가요?',
      types: { ai: 'AI 비즈니스 전략', marketing: '광고와 마케팅', speaking: '강연과 강의', other: '기타' },
      speakingTitle: '행사 정보',
      fields: {
        org: '회사 또는 기관', event: '행사 이름', date: '날짜', location: '장소 또는 온라인', audience: '예상 인원과 참석 대상',
        language: '언어', ko: '한국어', en: '영어', name: '이름', email: '이메일', phone: '전화',
        message: '문의 내용',
      },
      optional: '선택',
      button: '문의 보내기',
      delivery: 'Web3Forms를 통해 제이킴모건에게 전달됩니다. 민감한 정보는 적지 마세요.',
      privacy: '개인정보 처리방침',
      mailButton: '메일 앱 열기',
      mailNote: '메일 앱에서 전송을 마쳐 주세요. 웹메일을 쓰시면 다음 주소로 직접 보내셔도 됩니다.',
      gmail: 'Gmail에서 작성하기',
      done: '감사합니다. 문의가 잘 도착했습니다. 영업일 기준 이틀 안에 답변드리겠습니다.',
      direct: '메일이 편하신가요?',
    },
    about: {
      kicker: 'ai storians',
      title: '제이킴모건',
      photoAlt: '제이킴모건',
      paras: [
        'AI와 투자에 대해 씁니다. 제가 붙잡고 있는 질문은 하나입니다. AI 시대에 사람은 어떻게 이길 수 있을까요?',
        '한국어와 영어로 에세이 ai storians를 씁니다. 연재는 한 가지 생각에서 시작했습니다. AI는 아는 모든 것을 사람의 기록에서 배웠다. 그러니 이제 우리 모두가 AI 시대의 역사학자다.',
        '10년 동안 브랜드의 이야기를 만들었습니다. 에델만에서는 PR 전략가로 샤넬, 아난티 같은 하이엔드 럭셔리 브랜드의 커뮤니케이션 전략과 PR 을 이끌었고, 이후 잭슨 도슨에서 커뮤니케이션 전략가로 일했습니다.',
        '지금은 AI 전략 컨설턴트로 기업과 브랜드가 AI 시대에 자리를 잡도록 돕고, 강사이자 연사로서 AI의 미래와 AI 시대의 브랜딩을 이야기합니다.',
        '한국어 투자 레터 모건 레터를 쓰고, 테크 뉴스 토크쇼 FIRE사이드챗을 함께 진행합니다.',
      ],
      believeTitle: 'AI가 대체할 수 없는 것들',
      beliefs: [
        { title: '인간 서사', text: '완벽함에는 관객이 없다. 이야기는 결함에서 나온다.' },
        { title: '신뢰', text: '무엇이든 생성되는 시대. "누가 말했는가"는 콘텐츠에 남은 마지막 서명이다.' },
        { title: '전통', text: "AI는 무엇이든 새로 만들 수 있다. 하지만 '오래된 것'만은 만들지 못한다." },
      ],
      whyTitle: "왜 '스토리언즈'인가?",
      why: [
        'Story + Historian. 역사는 한 번도 모두의 이야기였던 적이 없다. 기록을 가진 자의 이야기였다.',
        '그리고 AI가 등장했고, 한 가지가 영원히 바뀌었다. 기계가 모든 것을 읽는다. 모든 포스트, 모든 리뷰, 모든 코드 한 줄까지. 역사상 처음으로, 보통 사람의 기록이 지구에서 가장 강력한 기술의 원재료가 됐다.',
        '펜은 다시 모두의 손에 돌아왔다. 문제는, 누가 쓸 것인가다.',
      ],
      findTitle: '다른 곳에서',
      ctaTitle: '행사에 제이킴모건을 모시고 싶으신가요?',
      cta: '강연 섭외 문의',
    },
    writing: {
      kicker: 'ai storians',
      title: '글',
      lede: 'AI를 만드는 사람보다 AI와 함께 일하는 사람이 훨씬 많습니다. 그 사람들에게 쓰는 글입니다.',
    },
    podcast: {
      kicker: '파사챗',
      title: 'FIRE사이드챗',
      lede: '반도체 엔지니어와 함께하는 테크 뉴스 토크쇼.',
      about: '같은 뉴스를 읽고도 작가와 반도체 엔지니어는 서로 다른 질문을 던집니다. 한 사람은 기업이 고른 단어를, 다른 사람은 그 말을 가능하게 하는 기술을 들여다봅니다.',
      hostsTitle: '호스트',
      hosts: [
        { name: '제이킴모건', text: 'ai storians 작가.' },
        { name: 'LK', text: '카이스트 학사, 석사, 박사. 빅테크 반도체 엔지니어.' },
      ],
      listen: '듣고 보기',
      watchLatest: '최신 회차 보기',
      live: '라이브',
      liveNote: '유튜브 라이브',
      kvAlt: 'FIRE사이드챗 키 비주얼. 벽난로 앞 안락의자에 앉은 두 호스트를 캐릭터로 그린 그림',
      inKorean: '',
    },
  },
} satisfies Record<Lang, unknown>;
export const copy = (lang: Lang) => COPY[lang];
