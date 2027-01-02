// The chart uses illustrative metrics. Social links identify examples of the format.
const establishedRows = [
  {
    id: "kongkong-cat", region: "kr", name: "Frozen Han River Cat",
    subtitle: "꽁냥이 챌린지 · Kongkong Cat",
    description: "A Korean news report about a cat crossing the frozen Han River became a remixed dance. Choreography, caption parodies and character edits share the sound.",
    tags: ["꽁냥이 챌린지","꽁냥이","한강 고양이","꽁꽁 얼어붙은 한강","Kongkong Cat"],
    palette: "lemon", mark: "🐈", posts: 12480, likes: 38620, commentRatio: 0.031, shareRatio: 0.021, motion: 2,
    sources: [
      { platform: "instagram", url: "https://www.instagram.com/reel/C570OGyhxTc/", label: "Lee Know dance" },
      { platform: "tiktok", url: "https://www.tiktok.com/@aespa_official/video/7355835372020059399", label: "aespa challenge" },
      { platform: "tiktok", url: "https://www.tiktok.com/@riize_official/video/7356547043541732609", label: "RIIZE Wonbin dance" },
    ],
  },
  {
    id: "ppikki", region: "kr", name: "Ppikki Ppikki Dance",
    subtitle: "삐끼삐끼 · KIA Tigers cheer",
    description: "A clip of KIA Tigers cheerleader Lee Joo-eun fixing her makeup and jumping up to dance to the team’s out song inspired the challenge.",
    tags: ["삐끼삐끼 챌린지","삐끼삐끼","기아 아웃송","이주은","Pikki Pikki"],
    palette: "lavender", mark: "⚾", posts: 10620, likes: 31780, commentRatio: 0.034, shareRatio: 0.019, motion: 1,
    sources: [
      { platform: "instagram", url: "https://www.instagram.com/reel/C8g1VM1pIcg/", label: "Lee Joo-eun cheer cam" },
    ],
  },
  {
    id: "tiramisu-cake", region: "kr", name: "Tiramisu Cake",
    subtitle: "티라미수 케이크 · T라 미숙해",
    description: "A song performed by Kim Sung-cheol in To. Jenny became a short dance challenge. The group includes covers and wordplay variants.",
    tags: ["티라미수 케이크","티라미수 케익","티라미수 케이크 챌린지","T라 미숙해","Tiramisu Cake"],
    palette: "peach", mark: "🍰", posts: 8720, likes: 33820, commentRatio: 0.024, shareRatio: 0.018, motion: -1,
    sources: [
      { platform: "tiktok", url: "https://www.tiktok.com/@ive.official/video/7381765665360760071", label: "IVE Rei version" },
      { platform: "tiktok", url: "https://www.tiktok.com/@nsiwyiwyi/video/7374038070246591752", label: "Gon avatar version" },
    ],
  },
  {
    id: "good-night", region: "kr", name: "Good Night, Miss",
    subtitle: "잘자요 아가씨 · ASMRZ",
    description: "ASMRZ’s song became a two-person butler routine. Sound-alike remakes and neatly dressed role-play clips are grouped here.",
    tags: ["잘자요 아가씨","못 말리는 아가씨","야레야레","ASMRZ"],
    palette: "blue", mark: "🌙", posts: 7510, likes: 29040, commentRatio: 0.027, shareRatio: 0.014, motion: 3,
    sources: [
      { platform: "instagram", url: "https://www.instagram.com/reel/C8y_uP3SWHS/", label: "Kirari dance" },
      { platform: "instagram", url: "https://www.instagram.com/p/C9KR5XNymsw/", label: "Kim Bum-soo and ASMRZ cover" },
    ],
  },
  {
    id: "apt", region: "kr", name: "APT. Challenge",
    subtitle: "아파트 챌린지 · ROSÉ & Bruno Mars",
    description: "The song’s hook, inspired by a Korean drinking game, is the basis for hand choreography, remixes and animated versions.",
    tags: ["아파트 챌린지","APT.","아파트 게임","로제"],
    palette: "pink", mark: "🎙", posts: 6720, likes: 24350, commentRatio: 0.029, shareRatio: 0.024, motion: 0,
    sources: [
      { platform: "instagram", url: "https://www.instagram.com/reel/DHBNlgeNQar/", label: "3D dance version" },
    ],
  },
  {
    id: "malatanghulu", region: "kr", name: "Malatanghulu",
    subtitle: "마라탕후루 · Seo Eve",
    description: "Creators lip-sync Seo Eve’s song and mimic the hand gestures from its chorus. Covers and malatang-themed skits use the same sound.",
    tags: ["마라탕후루","탕후루 챌린지","서이브","Malatanghulu"],
    palette: "lime", mark: "🍓", posts: 5880, likes: 22340, commentRatio: 0.029, shareRatio: 0.014, motion: 4,
    sources: [
      { platform: "instagram", url: "https://www.instagram.com/p/C8gr6FLyqAZ/", label: "Kim Bum-soo cover" },
      { platform: "tiktok", url: "https://www.tiktok.com/@1217eve/video/7359840467694914833", label: "Seo Eve challenge" },
    ],
  },
  {
    id: "lucky-vicky", region: "kr", name: "Lucky Vicky",
    subtitle: "럭키비키 · Wonyoung thinking",
    description: "A Jang Wonyoung catchphrase for reinterpreting an inconvenient situation as a lucky one. The same logic drives everyday caption parodies.",
    tags: ["럭키비키","원영적 사고","Lucky Vicky"],
    palette: "peach", mark: "🍀", posts: 4910, likes: 26410, commentRatio: 0.039, shareRatio: 0.017, motion: -2,
    sources: [],
  },
  {
    id: "chill-guy", region: "us", name: "Just a Chill Guy",
    subtitle: "My New Character · 칠 가이",
    description: "Philip Banks’s laid-back dog character is captioned as staying calm through awkward and exhausting situations.",
    tags: ["칠 가이","Chill Guy","Just a Chill Guy","My New Character"],
    palette: "blue", mark: "🐶", posts: 28650, likes: 76100, commentRatio: 0.029, shareRatio: 0.034, motion: 1,
    sources: [
      { platform: "instagram", url: "https://www.instagram.com/reel/DCzF9N3pOiG/", label: "Live-action-style parody" },
    ],
  },
  {
    id: "very-demure", region: "us", name: "Very Demure",
    subtitle: "Very mindful · Jools Lebron",
    description: "Jools Lebron’s advice on wearing makeup to work became an exaggerated way of describing restrained, thoughtful behavior.",
    tags: ["베리 디뮤어","Very Demure","Very Mindful","Demure"],
    palette: "lavender", mark: "🎀", posts: 24100, likes: 70340, commentRatio: 0.037, shareRatio: 0.032, motion: -1,
    sources: [
      { platform: "tiktok", url: "https://www.tiktok.com/@joolieannie/video/7399736793119247662", label: "Jools Lebron original" },
    ],
  },
  {
    id: "six-seven", region: "us", name: "Six Seven",
    subtitle: "6–7 · Basketball edits",
    description: "A phrase from a Skrilla track made its way into basketball edits. Hand gestures that alternate raised palms use the same reference.",
    tags: ["식스 세븐","67","6–7","6-7","Six Seven"],
    palette: "lime", mark: "67", posts: 22140, likes: 59230, commentRatio: 0.052, shareRatio: 0.023, motion: 4,
    sources: [],
  },
  {
    id: "girl-dinner", region: "us", name: "Girl Dinner",
    subtitle: "Snack plate · Olivia Maher",
    description: "Olivia Maher showed a quick plate of bread, cheese and grapes. Variants share their own small collections of snacks as a meal.",
    tags: ["걸 디너","Girl Dinner"],
    palette: "peach", mark: "🧀", posts: 18420, likes: 48340, commentRatio: 0.036, shareRatio: 0.024, motion: 0,
    sources: [
      { platform: "tiktok", url: "https://www.tiktok.com/@liviemaher/video/7232130214506057003", label: "Olivia Maher original" },
    ],
  },
  {
    id: "listen-dont-judge", region: "us", name: "We Listen and We Don’t Judge",
    subtitle: "Confession challenge · We listen",
    description: "Participants promise to listen without judgment and take turns confessing small habits or secrets.",
    tags: ["위 리슨 앤 위 돈트 저지","We Listen and We Don’t Judge","We Listen and We Don't Judge","고백 챌린지"],
    palette: "blue", mark: "🤫", posts: 12720, likes: 42130, commentRatio: 0.058, shareRatio: 0.019, motion: -2,
    sources: [
      { platform: "tiktok", url: "https://www.tiktok.com/@cecilybauchmann/video/7444370453600390446", label: "Cecily Bauchmann couple version" },
    ],
  },
];

// Public-link examples and synthetic metric baselines are managed independently.
const social = (platform, path, label) => ({
  platform,
  url: `https://www.${platform}.com/${path}`,
  label,
});

const extraRows = {
  kr: [
    ['hype-boy', 'Hype Boy, Please', '하입보이요', 'An answer naming NewJeans’ Hype Boy turns a dry question into a dance or comeback skit.', '💿'],
    ['merry-plli', 'Merry PLLIstmas Dance', '메리 플리스마스 · PLAVE', 'Short fan edits and dance covers follow the chorus and winter-themed choreography of PLAVE’s song.', '❄️'],
    ['baby-shark', 'Baby Shark', '아기상어 · Pinkfong', 'The repeated shark hand gestures turn the Pinkfong sing-along into family dance clips and parody edits.', '🦈'],
    ['gonggi', 'Gonggi Speed Run', '공기놀이 · Squid Game', 'Creators film increasingly fast attempts at tossing and catching the pieces in the Korean game.', '🪨'],
    ['ddakji', 'Ddakji Flip Test', '딱지치기 · Paper tile flip', 'Two folded paper tiles become a challenge to flip one with a timed strike.', '🔶'],
    ['any-song', 'Any Song Challenge', '아무노래 챌린지 · ZICO', 'Duos follow the hand gestures of ZICO’s choreography in short takes, including celebrity and fan versions.', '🎵'],
    ['russian-roulette', 'Russian Roulette Dance', '러시안 룰렛 · Red Velvet', 'Short dance covers pick up the synchronized arm choreography from Red Velvet’s chorus.', '💗'],
    ['haechan', 'NCT Sticker Intro', '스티커 · NCT 127', 'Creators use the unusual flute intro as the punch line or sudden backing track for a short clip.', '🎶'],
  ],
  cn: [
    ['xue-hua', 'Snowflakes Drift', '雪花飘飘 · Xue Hua Piao Piao', 'A snowy clip of the singer known as Chinese Eggman helped turn the refrain of Yi Jian Mei into a global audio meme.', '❄️', [
      social('instagram', 'p/B-VAvNblk6V/', 'Early edited clip'),
      social('tiktok', '@spalding_/video/6831312316567506181', 'Trap-remix version'),
    ]],
    ['subject-three', 'Subject Three Dance', '科目三 · Ke Mu San', 'A heel-and-toe routine paired with quick wrist movements. Restaurant performances and group covers use the same sequence.', '💃'],
    ['little-apple', 'Little Apple Dance', '小苹果 · Xiao Ping Guo', 'Simple group choreography set to the Chopstick Brothers’ song, including class, stage and family dance covers.', '🍎'],
    ['hai-di-lao-noodles', 'Noodle Dance', '海底捞甩面 · Haidilao', 'Clips turn a tableside noodle-stretching performance into timing jokes and dance imitations.', '🍜'],
    ['panda-fall', 'Panda Tumble', '熊猫翻滚 · Panda clips', 'When a panda slides, tumbles or rolls, short edits caption its awkward timing as a familiar human mishap.', '🐼'],
    ['guofeng-fashion', 'Chinese Streetwear Transitions', '国风变装 · Guofeng', 'A hand motion or beat changes the outfit into a modern look built around traditional Chinese silhouettes.', '🧥'],
    ['hanfu-turn', 'Hanfu Spin', '汉服转圈 · Hanfu transition', 'Flowing sleeves and skirts emphasize a camera spin or beat-matched clothing reveal.', '🪭'],
    ['jade-bangle', 'Jade Bangle ASMR', '翡翠手镯 · Bangle sounds', 'Close-up edits use tapping, clinking and lighting reveals to show the color and texture of a jade bangle.', '💎'],
    ['hot-pot-hack', 'Hot Pot Sauce Formula', '火锅蘸料 · Dipping sauce', 'Creators assemble a dipping sauce one spoonful at a time and react to the result.', '🥣'],
    ['xi-an-wrap', 'Roujiamo Reveal', '肉夹馍 · Xi’an street-food clips', 'Food edits build to the close-up of a split flatbread being packed with the chopped filling.', '🥙'],
    ['clay-teapot', 'Tiny Teapot Pour', '紫砂壶 · Gongfu tea', 'A smooth, tiny tea pour becomes a satisfying loop in Gongfu tea and teapot craft videos.', '🫖'],
    ['lanzhou-stretch', 'Lanzhou Noodle Stretch', '兰州拉面 · Hand-pulled noodles', 'The growing strands are the visual cue in quick edits of the hand-pulling process.', '🍥'],
    ['mask-flip', 'Sichuan Face Change', '川剧变脸 · Bian Lian', 'A fast mask reveal from Sichuan opera provides the beat for short stage clips and transition remakes.', '🎭'],
    ['tap-tea', 'Two-Finger Tea Tap', '叩指礼 · Tea etiquette', 'Videos explain or reenact the tapping gesture used as a thank-you when someone pours tea.', '🍵'],
    ['folded-fan', 'Fan-Snap Transition', '折扇转场 · Folding fan', 'A folding fan snaps open to hide a cut, revealing a different outfit or location.', '🪭'],
  ],
  us: [
    ['corn-kid', 'The Corn Kid', 'It’s Corn · Songify', 'The enthusiasm of a child describing corn became a musical remix and an audio cue for favorite things.', '🌽'],
    ['mojo-dojo', 'Mojo Dojo Casa House', 'Barbie · Ken edits', 'Interiors and costumes are captioned as Ken’s over-the-top dream house from Barbie.', '🏠'],
    ['grimace-shake', 'Grimace Shake', 'Purple shake · Horror skit', 'A sip of a purple milkshake cuts abruptly to an exaggerated horror-movie aftermath.', '🥤'],
    ['roman-empire', 'My Roman Empire', 'How often do you think about it?', 'The term became a label for a memory or topic a person thinks about surprisingly often.', '🏛️'],
    ['dupe', 'Dupe!', 'Dupe hunting · Shopping skits', 'Friends declare unlikely lookalikes for expensive products, often as a deliberately absurd comparison.', '🛒'],
    ['rizz', 'Unspoken Rizz', 'Charisma · Reaction edits', 'Reaction clips use a look, head tilt or timed cut as a wordless display of charm.', '😎'],
    ['nobody-knows', 'Nobody’s Gonna Know', 'How would they know?', 'Two contrasting lines of audio turn a minor shortcut or risky decision into a confession gag.', '🤫'],
    ['side-eye', 'Bombastic Side Eye', 'Side-eye reaction · Audio meme', 'A dramatic spoken reaction is timed to a side-eye from a person, pet or character.', '👀'],
    ['hear-me-out', 'Hear Me Out Cake', 'Cake confessions · Fictional crushes', 'Participants put character pictures on a cake and explain their increasingly unexpected choices.', '🎂'],
    ['office-look', 'Look to Camera', 'The Office · Reaction cut', 'A deadpan glance at the lens supplies the punch line to an awkward conversation or minor frustration.', '📹'],
  ],
  mx: [
    ['dame-paleta', 'Dame Paleta', 'Dame paleta · Doña Kiri skits', 'Lip-sync and comic sketches use the repeated paleta hook as a cue for a dance or reaction.', '🍭', [
      social('tiktok', '@kiri_oficial7/video/7605376397703433486', 'Doña Kiri skit'),
    ]],
    ['ella-baila-sola', 'Ella Baila Sola', 'Peso Pluma · Corridos tumbados', 'The recognizable opening is used in song covers, dance edits and reaction clips.', '🎸'],
    ['gatita', 'Gatita Dance', 'Bellakath · Perreo', 'A dance format built around the hook of Bellakath’s song, with mirrored and group choreography variants.', '🐱'],
    ['feria-nun', 'The Fairground Nun', 'La Monja de la Feria · Funfair dance', 'A performer in a nun costume dances at the center of a spinning fairground ride. Remakes copy the costume and quick steps.', '🎡', [
      social('instagram', 'reel/DYPMIcQAP8D/', 'Fairground Nun dances with Anna Faris'),
      social('tiktok', '@espectaculares_garcia/video/7241093655069461766', 'Fairground dance'),
      social('tiktok', '@davidanayamx/video/7277454054614256901', 'Interview with the performer'),
    ]],
    ['resulta-y-resalta', 'Resulta y Resalta', 'Wendy Guevara · Story-time', 'Wendy Guevara’s storytelling catchphrase frames short explainers and dramatic recaps.', '🎤'],
    ['la-vistima', 'La Vístima', 'Las Perdidas · Victim reaction', 'The word is used in captioned responses to someone acting theatrically wronged.', '🎭'],
    ['no-me-quemes', 'No Me Quemes', 'Don’t put me on blast', 'The line is used in reaction edits when someone accidentally exposes an embarrassing detail.', '🙈'],
    ['a-la-mexicana', 'A la Mexicana', 'Local version · Food and everyday humor', 'Videos reveal the Mexican version of a widely recognized food, object or social-media format.', '🌶️'],
    ['quince-valse', 'Quinceañera Surprise Dance', 'Baile sorpresa · XV años', 'The music switches from a formal entrance into a practiced surprise performance.', '👑'],
    ['mexican-mom', 'Mexican Mom POV', 'Mamá mexicana · La chancla', 'Skits dramatize familiar family situations through an exaggerated parent-child exchange.', '🩴'],
    ['se-tenia-que-decir', 'Se Tenía Que Decir', 'Y se dijo · Unpopular opinion', 'A caption format for presenting something bluntly as a truth that had to be said.', '💬'],
    ['yo-no-se', 'No Lo Sé, Rick', 'Parece falso · Reaction edit', 'The Spanish-dubbed expression is used for an overly suspicious response to a dubious claim.', '🔍'],
    ['taco-verdict', 'Taco Verdict', 'Con todo · Taquería reactions', 'A first-bite reaction ends a quick taco review, often with a cut to a friend’s verdict.', '🌮'],
    ['tianguis-haul', 'Tianguis Haul', 'Mercado · Thrift finds', 'Short clips show a surprising find from a market stall and then reveal its price.', '🛍️'],
    ['no-sabo', 'No Sabo Kid', 'Heritage Spanish · Bilingual skits', 'Mexican diaspora comedy turns a bilingual misunderstanding into a short exchange or correction gag.', '🗣️'],
  ],
  jp: [
    ['shikairo-days', 'Shikairo Days', 'しかのこのこのここしたんたん · Deer dance', 'The repeating phrase and opening riff from My Deer Friend Nokotan anchor hand choreography and character edits.', '🦌', [
      social('tiktok', '@shikanoko_pr/video/7374005408416943361', 'Official Shikanoko dance'),
    ]],
    ['bling-bang-bang', 'Bling-Bang-Bang-Born', 'Creepy Nuts · Mashle dance', 'Clips imitate the side-to-side movement from the Mashle opening while using the chorus as a timing cue.', '🕺', [
      social('instagram', 'reel/DMhLcNRTT-T/', 'Travis Japan at World of Dance'),
    ]],
    ['pikotaros-ppap', 'Pen-Pineapple-Apple-Pen', 'PPAP · ピコ太郎', 'Pikotaro’s combination of pens and fruit becomes a prop joke in lip-syncs and dance remakes.', '🍍'],
    ['omae-wa', 'Omae wa Mou Shindeiru', '北斗の拳 · You are already dead', 'The Fist of the North Star line cuts into a sudden realization or unexpected object reveal.', '💥'],
    ['yamete-kudasai', 'Yamete Kudasai', 'やめてください · Stop, please', 'Short parody clips exaggerate the spoken request through a dramatic sound or a sudden edit.', '✋'],
    ['godzilla-stomp', 'Kaiju Stomp', '怪獣 · Godzilla-style edit', 'A low camera angle and timed stomp transform a pet or miniature into a comic giant-monster scene.', '🦖'],
    ['japanese-salaryman', 'Salaryman After Work', 'サラリーマン · Office-to-night edit', 'A short cut shifts a formal office look into karaoke, dancing or an unexpectedly relaxed hobby.', '👔'],
    ['city-pop', 'City Pop Night Drive', 'シティポップ · Plastic Love', 'Night scenes and retro illustrations sync with city pop, often in a short nostalgic loop.', '🌃'],
    ['pokemon-theme', 'Pokémon Evolution Edit', '進化 · Pokémon transformation', 'A familiar evolution sound or cut turns a before-and-after change into a game-style reveal.', '⚡'],
    ['cat-dance', 'Japanese Cat Dance', '猫ミーム · Neko meme', 'Cat overlays act out a narrated everyday scenario, switching poses whenever the speaker changes roles.', '🐾'],
    ['don-don-donki', 'Don Don Donki', 'ドン・キホーテ · Store jingle', 'Travel and shopping clips use the chain’s repeating jingle to accompany a haul or a chaotic shelf reveal.', '🐧'],
    ['japanese-conbini', 'Konbini Food Ranking', 'コンビニ · Convenience store', 'A convenience-store haul is edited as a mini ranking, with each snack revealed and rated in succession.', '🍙'],
    ['purikura-face', 'Purikura Face Reveal', 'プリクラ · Photo booth', 'Clips cut from a pose to a heavily stylized photo-booth result, often timed to a beat.', '📸'],
    ['gashapon', 'Gashapon Reveal', 'ガシャポン · Capsule toys', 'A capsule-machine turn builds suspense before a toy reveal and a reaction shot.', '🧸'],
    ['gyaru-peace', 'Gyaru Peace', 'ギャルピース · Inverted V-sign', 'Creators repeat an outward-facing peace sign in pose tutorials, dance clips or quick camera cuts.', '✌️'],
  ],
  br: [
    ['vai-matar-papai', 'Vai Matar Papai', 'Diovane Severo · Igor Ferrari', 'The hook of a Brazilian piseiro track is used in vehicle edits, animated dances and sing-along clips.', '🚚', [
      social('tiktok', '@diovaneseverooficial/video/7701729778918837524', 'Official music-video clip'),
      social('tiktok', '@kaiqedits12/video/7693736251605765394', 'Truck edit'),
    ]],
    ['caneta-azul', 'Caneta Azul', 'Manoel Gomes · Blue pen', 'The song about a blue pen anchors sing-along covers and playful rewrites of the lyrics.', '🖊️', [
      social('instagram', 'reel/Cv0ey_kg9Zr/', 'Blue Beetle parody with Manoel Gomes'),
    ]],
    ['passinho-jamal', 'Passinho do Jamal', 'Recife · Synchronized footwork', 'A short, rhythmically precise dance built around a repeating footwork pattern.', '👟'],
    ['bora-bill', 'Bora Bill', 'Vamos, Bill! · Football reaction', 'A sports commentator’s cheer became an all-purpose cue to get someone moving.', '⚽'],
    ['pao-de-queijo', 'Pão de Queijo Test', 'Cheese bread · First-bite reactions', 'A stretchy center or crunchy crust gets a close-up before a taste-test reaction.', '🧀'],
    ['carreta-furacao', 'Carreta Furacão Dance', 'Fofão · Party truck dance', 'Costumed dancers perform acrobatic routines alongside a Brazilian party truck. The group’s dancing is remixed as a short reaction clip.', '🚛', [
      social('tiktok', '@megacarretas/video/7215274581907541254', 'Carreta dance clip'),
      social('instagram', 'reel/C1ridqLOJJR/', 'Mini Fofão with the troupe'),
    ]],
    ['gretchen', 'Gretchen Reactions', 'Rainha dos memes · Reaction GIFs', 'Short clips reuse Gretchen’s distinctive expressions as reactions to awkward or dramatic news.', '💅'],
    ['nazaré', 'Confused Nazaré', 'Nazaré Confusa · Math Lady', 'Equations layered over Renata Sorrah’s expression dramatize trying to work out a confusing situation.', '🧮'],
    ['tulla-luana', 'Tulla Luana Reactions', 'Tulla · Reaction cuts', 'The creator’s emphatic expressions and pauses are reused as a quick response to a surprising claim.', '😲'],
    ['e-verdade', 'É Verdade Esse Bilete', 'A handwritten excuse', 'A deliberately unconvincing note is shown as evidence, echoing a child’s handwritten school excuse.', '📝'],
    ['taca-le-pau', 'Taca-lhe Pau, Marcos', 'Go-kart commentary · Audio remix', 'An excited commentary on a downhill ride becomes a backing track for unexpectedly fast movement.', '🏎️'],
    ['acorda-pedrinho', 'Acorda, Pedrinho', 'Jovem Dionísio · Wake up', 'The chorus inspires wake-up skits, lip-syncs and edits timed to a character suddenly getting moving.', '⏰'],
    ['calma-calabreso', 'Calma, Calabreso', 'Davi Brito · Relax, calabreso', 'A playful phrase is cut into captions and reaction clips as a way of telling someone to calm down.', '🧊'],
    ['fut-parodia', 'Football Song Parody', 'FutParódias · Match-day edits', 'A familiar melody with rewritten football lyrics scores highlights or a recap of a match.', '🏟️'],
    ['passinho-do-romano', 'Passinho do Romano', 'Funk paulista · Footwork', 'Fast heel-and-toe steps paired with upper-body gestures appear in solo and group dance clips.', '🎶'],
  ],
};

const palettes = ['lemon', 'lavender', 'peach', 'blue', 'pink', 'lime'];
const baselinePosts = { kr: 5200, cn: 10900, us: 13300, mx: 12500, jp: 14600, br: 14900 };
const baselineLikes = { kr: 23600, cn: 49300, us: 43700, mx: 56800, jp: 58200, br: 63900 };

// YouTube examples provide related footage without contributing to chart metrics.
const shortsByMeme = {
  'kongkong-cat': ['_jKpx0qUqXw', 'Original MBN news clip'],
  ppikki: ['bCkxwC39uNU', 'Ppikki Ppikki dance challenge'],
  'tiramisu-cake': ['MDXdKRvKBGk', 'Nam Woo-hyun dance challenge'],
  'good-night': ['ACNa_FwaMvk', 'ASMRZ on THE SHOW', 'pV9NCh203fE'],
  apt: ['m7AD2GKqI10', 'ROSÉ’s official APT. Short'],
  malatanghulu: ['O7xaCi3nJdM', 'Seo Eve and Son Dong-pyo challenge'],
  'lucky-vicky': ['EoH-GebGDYE', 'Lucky Vicky catchphrase explainer'],
  'subject-three': ['NWDI9EOrNZY', 'Subject Three Lunar New Year dance', 'zL1STjPfdfg'],
  'hai-di-lao-noodles': ['k1NkGX2JSRY', 'Haidilao noodle-stretching performance'],
  'panda-fall': ['70V8YKPPtKY', 'Playful panda cub tumble', 'QP2zPgvTCkM'],
  'chill-guy': ['Xl_rrrfyaK4', 'Animated Chill Guy parody'],
  'very-demure': ['CyCG9cCeJJw', 'Jools Lebron’s catchphrases explained'],
  'six-seven': ['0ZzMS-PNKIs', 'Six Seven meme explainer'],
  'corn-kid': ['DbATIRv934g', 'Original It’s Corn remix'],
  'grimace-shake': ['0plfQWX4KHc', 'Grimace Shake animated parody'],
  'ella-baila-sola': ['-SHOEuzp00o', 'Jonathan SA guitar cover', '_LaeHaDLyvs'],
  'feria-nun': ['FHInX4EnpRM', 'The Fairground Nun unmasks'],
  'shikairo-days': ['9k39oTxtm9Q', 'MONAMISA dance cover', 'mejcVXD76uI'],
  'bling-bang-bang': ['bKGd_T7GIwc', 'Bling-Bang-Bang-Born dance cover', '5gUglbrZm6U'],
  'cat-dance': ['y8TzPdvj1_g', 'Japanese cat meme skit', 'JwTLk8DBYg8'],
  'vai-matar-papai': ['yHXOJojB4ig', 'Vai Matar Papai dance', '4XfdFK1ZxG8'],
  'acorda-pedrinho': ['vWxhTrxLth8', 'Daniel Saboya choreography', 'cK_xe9W5350'],
};

// Upload dates for checked clips. TikTok candidates still need live provider confirmation.
const datedClipsByMeme = {
  ppikki: [
    { ...social('youtube', 'shorts/OxT3MnkUWtA', 'Ppikki Ppikki dance clip'), publishedOn: '2026-12-06', indexed: true },
  ],
  'baby-shark': [
    { ...social('youtube', 'shorts/LUSV5yf8ZD4', 'Seasonal Baby Shark clip'), publishedOn: '2026-12-04', indexed: true },
  ],
  'cat-dance': [
    { ...social('youtube', 'shorts/VhIV9iwi4Qk', 'Vivi’s cat meme recreation'), publishedOn: '2026-12-06', indexed: true },
    { ...social('youtube', 'shorts/TnyW4Ypk4A0', 'Honobono cat meme skit'), publishedOn: '2026-12-05', indexed: true },
    { ...social('tiktok', '@koimiao22/video/7714962333205826836', 'Koimiao cat meme skit'), publishedOn: '2026-12-04' },
  ],
  gashapon: [
    { ...social('youtube', 'shorts/Vk8zT2pEl1Q', '7-Eleven capsule-toy reveal'), publishedOn: '2026-12-01', indexed: true },
  ],
  'japanese-conbini': [
    { ...social('youtube', 'shorts/4b_paYmyTZk', 'Convenience-store pizza bun taste test'), publishedOn: '2026-12-02', indexed: true },
  ],
  'girl-dinner': [
    { ...social('tiktok', '@restnowwithgrace/video/7715548930863385887', 'Girl Dinner snack plate'), publishedOn: '2026-12-05' },
  ],
  'guofeng-fashion': [
    { ...social('tiktok', '@shmily1001/video/7712757601053740309', 'Hanfu outfit transition'), publishedOn: '2026-11-27' },
  ],
  'hai-di-lao-noodles': [
    { ...social('tiktok', '@califoodventure/video/7713253015922232607', 'Haidilao dancing noodle performance'), publishedOn: '2026-11-28' },
  ],
  'vai-matar-papai': [
    { ...social('tiktok', '@katherinehay36/video/7714895580631239943', 'Vai Matar Papai dance'), publishedOn: '2026-12-03' },
  ],
};

function fixture(region, [id, name, subtitle, description, mark, sources = []], index) {
  const scale = 0.43 + 8.5 / (13 + index * 2);
  const variation = ((id.charCodeAt(0) + id.length) % 11) - 5;
  return {
    id,
    region,
    name,
    subtitle,
    description,
    tags: subtitle.split(' · '),
    palette: palettes[index % palettes.length],
    mark,
    posts: Math.round(baselinePosts[region] * scale + 85 * variation),
    likes: Math.round(baselineLikes[region] * scale + 310 * variation),
    commentRatio: 0.023 + index % 6 * 0.004,
    shareRatio: 0.013 + index % 5 * 0.003,
    motion: (index * 7 + variation + 20) % 9 - 4,
    sources,
  };
}

export const catalog = [
  ...establishedRows,
  ...Object.entries(extraRows).flatMap(([region, rows]) =>
    rows.map((row, index) => fixture(region, row, index))),
].map(row => {
  const short = shortsByMeme[row.id];
  const datedClips = datedClipsByMeme[row.id] ?? [];
  if (!short) return datedClips.length ? { ...row, sources: [...datedClips, ...row.sources] } : row;
  const [videoId, label, previousId] = short;
  const sources = [...datedClips, ...row.sources, { ...social('youtube', `shorts/${videoId}`, label), indexed: true }];
  if (previousId) {
    sources.push({ ...social('youtube', `shorts/${previousId}`, 'Previous video'), archived: true });
  }
  return { ...row, sources };
});
