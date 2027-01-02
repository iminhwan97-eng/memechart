import { indiaChannelReports } from './youtube-india-channels.js';
import { mexicoChannelReports } from './youtube-mexico-channels.js';
import { additionalUsCandidates, usChannelEvidence } from './youtube-us-channels.js';

// Verified Shorts statistics from a single ChartsList reporting cutoff.
const sampledAt = '2026-12-09T09:15:00Z';
const sevenDays = 7 * 24 * 60 * 60 * 1000;
const weekStart = Date.parse(sampledAt) - sevenDays;

const candidates = {
  ...additionalUsCandidates,
  "3N7fsdRfhik": { title: "전설의 손 떠는 팬을 다시 만난 태연", channel: "이거 어떻노", publishedAt: "2026-12-07", viewsAtCutoff: 7237868, dailyGain: null, sourceSlug: "jeonseol-ui-son-tteoneun-paen-eul-dasi-mannan-taeyeon" },
  "79NtzrYHmdQ": { title: "퍼레이드에 나타난 꼬마 신사", channel: "우가차카", publishedAt: "2026-12-04", viewsAtCutoff: 7059246, dailyGain: null, sourceSlug: "peoleideue-natanan-kkoma-sinsa" },
  "03qFIKPl5UE": { title: "다섯 낳겠다는 아내 그 말뜻을 몰랐던 정성호ㅋㅋ", channel: "후딱한톨", publishedAt: "2026-12-06", viewsAtCutoff: 5269232, dailyGain: null, sourceSlug: "daseos-nahgessdaneun-anae-geu-maltteus-eul-mollassdeon" },
  "yELBIkjVKZc": { title: "모르면 절대 못 들어가는 체코의 통유리 카페", channel: "세상은요지경", publishedAt: "2026-12-03", viewsAtCutoff: 5180666, dailyGain: 311652, sourceSlug: "moleumyeon-jeoldae-mos-deul-eoganeun-chekoui-tong-yuli-kape" },
  "3xZ3ZWWY0y4": { title: "첫 AAA 무대를 찢은 리센느 인트로부터 레전드 찍은 러브어택", channel: "아이돌zip", publishedAt: "2026-12-05", viewsAtCutoff: 5034637, dailyGain: 479230, sourceSlug: "cheos-aaa-mudaeleul-jjij-eun-lisenneu-inteulobuteo" },
  "jaJ1W-fcv74": { title: "다리 잃은 참전 용사가 근위병을 만났을때", channel: "하오문", publishedAt: "2026-12-05", viewsAtCutoff: 5027413, dailyGain: null, sourceSlug: "dali-ilh-eun-chamjeon-yongsaga-geun-wibyeong-eul-mannass" },
  "_-YS3Gh_YQg": { title: "골 넣고 쓰러진 선수가 복귀하자 벌어진 일", channel: "말해뭐해", publishedAt: "2026-12-06", viewsAtCutoff: 5883181, dailyGain: null, sourceSlug: "gol-neohgo-sseuleojin-seonsuga-boggwihaja-beol-eojin-il" },
  "-nhD659PeWA": { title: "스스로 예언이 되어버린 아역 배우의 한마디", channel: "영화보다", publishedAt: "2026-12-03", viewsAtCutoff: 5434602, dailyGain: 555503, sourceSlug: "seuseulo-yeeon-i-doeeobeolin-ayeog-baeuui-hanmadi" },
  "05ySoflaSjk": { title: "Otros haciendo este reto pero Bangchan...", channel: "Funny Kpop", publishedAt: "2026-12-07", viewsAtCutoff: 6741706, dailyGain: null, sourceSlug: "otros-haciendo-este-reto-pero-bangchan" },
  "0iSRVdhIdFU": { title: "Why Helicopter Gunners Sat on Their Helmets", channel: "Ranked In Arms", publishedAt: "2026-12-02", viewsAtCutoff: 6925059, dailyGain: 357254, sourceSlug: "why-helicopter-gunners-sat-on-their-helmets" },
  "0qrWbckLyHg": { title: "Em muốn chơi bóng và đây là cách ba làm 🫧🥰🫶 #shortvideo", channel: "DÂU TÂY TV", publishedAt: "2026-12-04", viewsAtCutoff: 20051703, dailyGain: 109643, sourceSlug: "em-muon-choi-bong-va-day-la-cach-ba-lam-shortvideo" },
  "0YpfjQ98MPs": { title: "Clean Hands, Happy Kids! | Learning Healthy Habits", channel: "PipPop Kids", publishedAt: "2026-12-03", viewsAtCutoff: 12751268, dailyGain: 0, sourceSlug: "clean-hands-happy-kids-learning-healthy-habits" },
  "1NwOOawYZHY": { title: "김장훈이 호텔에서 숙박비 1억 쓰는 이유", channel: "픽더스토리", publishedAt: "2026-12-06", viewsAtCutoff: 10159709, dailyGain: 1125642, sourceSlug: "gimjanghun-i-hotel-eseo-sugbagbi-1eog-sseuneun-iyu" },
  "2NqHuF2TQc4": { title: "I had no idea, I just drew 😅 #tattoo #henna #hennatattoo #art #drawing #backtattoo #backpiece #art", channel: "Hatice", publishedAt: "2026-12-02", viewsAtCutoff: 5618012, dailyGain: 214005, sourceSlug: "i-had-no-idea-i-just-drew-tattoo-henna-hennatattoo-art" },
  "34zsuyQn_W0": { title: "Angry Birds in Real Life", channel: "MrBeast", publishedAt: "2026-12-04", viewsAtCutoff: 8212125, dailyGain: 1258625, sourceSlug: "angry-birds-in-real-life" },
  "44Phxey-t20": { title: "Playing Piano While It Gets Taken Apart (@JordanRudessKeys)", channel: "Talpochi", publishedAt: "2026-12-03", viewsAtCutoff: 9897114, dailyGain: 1456186, sourceSlug: "playing-piano-while-it-gets-taken-apart-jordanrudesskeys" },
  "45Woc0kKJ4M": { title: "결단을 내린 대한항공", channel: "숏또루", publishedAt: "2026-12-03", viewsAtCutoff: 5562180, dailyGain: 98193, sourceSlug: "gyeoldan-eul-naelin-daehanhang-gong" },
  "4X1UDjaGlM0": { title: "गहरी नदी के ५० फुट बहते पानी के बीच Bridge का पिलर कैसे बनाते हैं? 😱 #shorts #shortsfeed", channel: "FACT RADAR", publishedAt: "2026-12-05", viewsAtCutoff: 30063444, dailyGain: 6428395, sourceSlug: "gahari-nadi-ke-50-phuta-bahate-pani-ke-bica-bridge-ka" },
  "6N258XmUqDo": { title: "He Didn't Think This Through 😂❤️", channel: "Mindova", publishedAt: "2026-12-04", viewsAtCutoff: 17188180, dailyGain: 164662, sourceSlug: "he-didnt-think-this-through" },
  "7j65qGNCnZs": { title: "Quer um presente desse de natal? 🎅 🎄", channel: "CHRYS & DEBORA", publishedAt: "2026-12-02", viewsAtCutoff: 10786910, dailyGain: 697799, sourceSlug: "quer-um-presente-desse-de-natal" },
  "7xFiswvSRyI": { title: "When Death Meets the Baba Yaga. 💀😂 | John Wick #Shorts", channel: "DedeBaykuş", publishedAt: "2026-12-03", viewsAtCutoff: 15693149, dailyGain: null, sourceSlug: "when-death-meets-the-baba-yaga-john-wick-shorts" },
  "8a5vIjnGLFk": { title: "Armamos el arbolito de navidad", channel: "Adolfo", publishedAt: "2026-12-04", viewsAtCutoff: 6360992, dailyGain: 571529, sourceSlug: "armamos-el-arbolito-de-navidad" },
  "8qGjU5OswbI": { title: "A is for Apple 🍎 | Letter A Song | Learn ABC Alphabet for Kids | Boogie Birds", channel: "Boogie Birds", publishedAt: "2026-12-02", viewsAtCutoff: 5997552, dailyGain: 967958, sourceSlug: "a-is-for-apple-letter-a-song-learn-abc-alphabet-for-kids" },
  "94f6wQqRuN8": { title: "Kids Learn Why We Don’t Share Toothbrushes 🪥🌈", channel: "Aidenya Kids", publishedAt: "2026-12-05", viewsAtCutoff: 14523031, dailyGain: 6950316, sourceSlug: "kids-learn-why-we-dont-share-toothbrushes" },
  "9hDED-48DqM": { title: "esse caderno é INDESTRUTÍVEL???", channel: "Giuliana Mafra", publishedAt: "2026-12-02", viewsAtCutoff: 7854249, dailyGain: 518676, sourceSlug: "esse-caderno-e-indestrutivel" },
  "9w0wyT3S59w": { title: "Cut a tortilla and make this delicious lazy burger! 😍", channel: "Cook It Please", publishedAt: "2026-12-04", viewsAtCutoff: 10685209, dailyGain: 1420507, sourceSlug: "cut-a-tortilla-and-make-this-delicious-lazy-burger" },
  "A7du8AlF2ws": { title: "How to replace a slab door. #construction #diy #carpentry #remodeling #homeimprovement", channel: "CR Carpentry & Remodeling", publishedAt: "2026-12-05", viewsAtCutoff: 10322396, dailyGain: 1273229, sourceSlug: "how-to-replace-a-slab-door-construction-diy-carpentry" },
  "ABK87epD4KQ": { title: "This Console Table Plays Music When You Open the Drawer 🎶🪵", channel: "History Seeker", publishedAt: "2026-12-02", viewsAtCutoff: 25878473, dailyGain: 984998, sourceSlug: "this-console-table-plays-music-when-you-open-the-drawer" },
  "AxFCxLuRB7U": { title: "DIY Fire Starter That Survives Water and Wind #survival#skills #camping", channel: "Sergio Outdoors", publishedAt: "2026-12-05", viewsAtCutoff: 11251413, dailyGain: 1132652, sourceSlug: "diy-fire-starter-that-survives-water-and-wind-survival" },
  "azFb5Ll2e5U": { title: "Making authentic potato noodles with hand-washed starch sun-dried for two days 🥔☀️", channel: "Rural Craft & Cuisine", publishedAt: "2026-12-02", viewsAtCutoff: 11420644, dailyGain: 3002916, sourceSlug: "making-authentic-potato-noodles-with-hand-washed-starch-sun" },
  "b4ErlmAZMTQ": { title: "My girlfriend made me guess what she wants to eat", channel: "Chef Tyler", publishedAt: "2026-12-02", viewsAtCutoff: 6704459, dailyGain: 328895, sourceSlug: "my-girlfriend-made-me-guess-what-she-wants-to-eat" },
  "bGkJOK5NKUo": { title: "A Small Guest Sings Ylva's Part In The Valkyrja Duet 🤍 #komheim #valkyrja #oldnorse #ulvar", channel: "Ulvar", publishedAt: "2026-12-04", viewsAtCutoff: 16308377, dailyGain: 1994137, sourceSlug: "her-first-daddy-daughter-date-so-ulvar-sang-a-duet-with-her" },
  "BZeIsMPihT0": { title: "3D Printed Christmas Advent Calendar with Mini Gifts #shorts #3dprinting #christmas", channel: "3dinsidegr", publishedAt: "2026-12-03", viewsAtCutoff: 10332476, dailyGain: 261434, sourceSlug: "3d-printed-christmas-advent-calendar-with-mini-gifts-shorts" },
  "BZPZNeIaaWk": { title: "How Many Squishmallows Does it Take to Stop a Bullet?", channel: "Yee Yee Life", publishedAt: "2026-12-02", viewsAtCutoff: 12783140, dailyGain: 852192, sourceSlug: "how-many-squishmallows-does-it-take-to-stop-a-bullet" },
  "c5PP5OU7a14": { title: "Không ngờ tới phải không? 😂❤️ | Please Subscribe Thank You #trending #babywarriors", channel: "BABY WARRIORS", publishedAt: "2026-12-03", viewsAtCutoff: 23591555, dailyGain: 2942771, sourceSlug: "khong-ngo-toi-phai-khong-please-subscribe-thank-you" },
  "Cfp9JUkWuig": { title: "Every gamer deserves this experience🕹️🔥 #gaming #bestarcadegames #nostalgia #arcade #retrogaming", channel: "pixeldeckzone", publishedAt: "2026-12-05", viewsAtCutoff: 9160402, dailyGain: null, sourceSlug: "every-gamer-deserves-this-experience-gaming-bestarcadegames" },
  "D2DBQju4uuQ": { title: "Why Every Bullet in the P90 Points Sideways", channel: "Backroom Armory", publishedAt: "2026-12-05", viewsAtCutoff: 6172339, dailyGain: null, sourceSlug: "why-every-bullet-in-the-p90-points-sideways" },
  "d4ZAhBDOfRc": { title: "존박 동공 지진 오게 만든 딘딘의 실전 뒷골목 생존 힙합 강의 ㅋㅋㅋ", channel: "세상의 모든것", publishedAt: "2026-12-03", viewsAtCutoff: 6734604, dailyGain: null, sourceSlug: "jonbag-dong-gong-jijin-oge-mandeun-dindin-ui-siljeon" },
  "E-DFQOfr7lk": { title: "Quando você só quer cinco minutos de paz e precisa se esconder dos próprios filhos 😂", channel: "Junior Brito Casamento sem Crise", publishedAt: "2026-12-05", viewsAtCutoff: 7593321, dailyGain: null, sourceSlug: "quando-voce-so-quer-cinco-minutos-de-paz-e-precisa-se" },
  "EAAVqmc5gLo": { title: "the perfect gift for httyd lovers 🐉🤍 #httyd #car #pet", channel: "dragonbunks", publishedAt: "2026-12-02", viewsAtCutoff: 20943173, dailyGain: 2466304, sourceSlug: "the-perfect-gift-for-httyd-lovers-httyd-car-pet" },
  "efbjziMuUi8": { title: "NEVER touch your corn snake when its eyes go blue", channel: "Blueprintoon", publishedAt: "2026-12-04", viewsAtCutoff: 9532604, dailyGain: 179966, sourceSlug: "never-touch-your-corn-snake-when-its-eyes-go-blue" },
  "eTJXywtvvGM": { title: "This Kid’s Fan Animation Got Him Hired For The Movie 🤯", channel: "Mappelz", publishedAt: "2026-12-03", viewsAtCutoff: 8709121, dailyGain: 459131, sourceSlug: "this-kids-fan-animation-got-him-hired-for-the-movie" },
  "FVroXYRjrqQ": { title: "I made MANLY Lego hair", channel: "Austin Bradley", publishedAt: "2026-12-04", viewsAtCutoff: 10229219, dailyGain: 1277989, sourceSlug: "i-made-manly-lego-hair" },
  "H22Abw4qcIQ": { title: "Denia thought you only wanted her shoes. #denia #wutheringwaves #wuwa", channel: "EchoMischief", publishedAt: "2026-12-06", viewsAtCutoff: 11284730, dailyGain: 1337420, sourceSlug: "denia-thought-you-only-wanted-her-shoes-denia" },
  "hPg-ADNoEMQ": { title: "그 시절 번뜩이는 재치, 시간 순삭 풋풋한 제동의 입담 #김제동", channel: "미디어 파도", publishedAt: "2026-12-03", viewsAtCutoff: 5452034, dailyGain: 916155, sourceSlug: "geu-sijeol-beontteug-ineun-jaechi-sigan-sunsag-puspushan" },
  "iibt6IGUsHI": { title: "Let's Make a Bus Driver Puppet from a Rubber Glove! 🧤🚍✨", channel: "Buildy Wildy", publishedAt: "2026-12-03", viewsAtCutoff: 9312995, dailyGain: 2252062, sourceSlug: "lets-make-a-bus-driver-puppet-from-a-rubber-glove" },
  "ijYobXAvn_Q": { title: "If we don't see bro again, we know why 💔🙏", channel: "Sir Gronk", publishedAt: "2026-12-03", viewsAtCutoff: 15519214, dailyGain: 1443772, sourceSlug: "if-we-dont-see-bro-again-we-know-why" },
  "iO9ay4Py_yI": { title: "grandpa drank all the juice 🧃🍊 let's make some more!", channel: "Bizzibits", publishedAt: "2026-12-07", viewsAtCutoff: 6912819, dailyGain: null, sourceSlug: "grandpa-drank-all-the-juice-lets-make-some-more" },
  "IRUCVNxtADQ": { title: "Had to recreate it🥰 #sister #sisters #sistergoals #funny #funnyvideo #comedy #family #love #fun", channel: "Nancy Wu", publishedAt: "2026-12-05", viewsAtCutoff: 15151342, dailyGain: 211466, sourceSlug: "had-to-recreate-it-sister-sisters-sistergoals-funny" },
  "j3s4B5mFnyU": { title: "Ajudar a Flor a Beber Água | Infantis Divertidas e Educativas Para os Pequenos", channel: "Cats Family em Português Brasil", publishedAt: "2026-12-04", viewsAtCutoff: 42453659, dailyGain: 9320, sourceSlug: "ajudar-a-flor-a-beber-agua-infantis-divertidas-e-educativas" },
  "J7RBRTVUNkw": { title: "O Bebê Vestiu a Roupa do Papai!😍 #Shorts", channel: "BebeBana Português", publishedAt: "2026-12-02", viewsAtCutoff: 7223699, dailyGain: null, sourceSlug: "o-bebe-vestiu-a-roupa-do-papai-shorts" },
  "J8FGZiqad3o": { title: "베스티 랩퍼 라이브수준인데, 쌩마이크 뚫고 나온 무대 ㄷㄷ", channel: "오감만족", publishedAt: "2026-12-02", viewsAtCutoff: 7120263, dailyGain: 77268, sourceSlug: "beseuti-laebpeo-laibeusujun-inde-ssaengmaikeu-ttulhgo-naon" },
  "j9lW63fvkeM": { title: "Roller Coaster Through 3 Surprise Rooms #rollercoaster #themepark", channel: "Ocean Drift", publishedAt: "2026-12-07", viewsAtCutoff: 16076470, dailyGain: null, sourceSlug: "roller-coaster-through-3-surprise-rooms-rollercoaster" },
  "JTuMGOeWN94": { title: "How did a pilot's illegal maneuver save this 747 from a fatal crash?", channel: "Global Secrets", publishedAt: "2026-12-02", viewsAtCutoff: 23484400, dailyGain: 485585, sourceSlug: "how-did-a-pilots-illegal-maneuver-save-this-747-from-a" },
  "k2gg7yeMxRk": { title: "Last Meals of the Titanic", channel: "Big Nibbles", publishedAt: "2026-12-03", viewsAtCutoff: 7097295, dailyGain: 828652, sourceSlug: "last-meals-of-the-titanic" },
  "K5p0gTiuxLw": { title: "He Made 6,050 Chips From One Sack of Potatoes!", channel: "RASEED", publishedAt: "2026-12-04", viewsAtCutoff: 9161065, dailyGain: 1220462, sourceSlug: "he-made-6-050-chips-from-one-sack-of-potatoes" },
  "KKVBjDtiABc": { title: "Time to Learn School Supplies!✂️ #learn #kids #shorts", channel: "DarDar - SuperHero", publishedAt: "2026-12-04", viewsAtCutoff: 34177275, dailyGain: 10176681, sourceSlug: "time-to-learn-school-supplies-learn-kids-shorts" },
  "KToQ-cqaHNA": { title: "엄마 까투리 | Shorts | 까투리 버스가 집을 탐험해요! #엄마까투리 #katuri", channel: "엄마 까투리", publishedAt: "2026-12-04", viewsAtCutoff: 27214618, dailyGain: 12045811, sourceSlug: "eomma-kkatuli-shorts-kkatuli-beoseuga-jib-eul-tamheomhaeyo" },
  "LtRGwYwazDc": { title: "Getting this shot was quite the ordeal! 😭 #bts #insta360 #insta360x5", channel: "Zihan_POV", publishedAt: "2026-12-04", viewsAtCutoff: 20508703, dailyGain: 2753308, sourceSlug: "getting-this-shot-was-quite-the-ordeal-bts-insta360" },
  "njqfdJh7R5A": { title: "Why He Bent A Pipeline Into 1,000 Loops", channel: "Haze's Clips", publishedAt: "2026-12-03", viewsAtCutoff: 17107604, dailyGain: 319302, sourceSlug: "why-he-bent-a-pipeline-into-1-000-loops" },
  "NN8359kBjyQ": { title: "Watch 1-year-old Baby Ellie handle her own futuristic morning routine like a little boss!🥺✨ #shorts", channel: "Ellie family", publishedAt: "2026-12-06", viewsAtCutoff: 18453133, dailyGain: null, sourceSlug: "watch-1-year-old-baby-ellie-handle-her-own-futuristic" },
  "NZ9yTj661kQ": { title: "일본 예능에서 4글자로 웃겨버리는 한국인 #아일릿 #윤아 #이로하", channel: "PpP", publishedAt: "2026-12-05", viewsAtCutoff: 10159418, dailyGain: 1208507, sourceSlug: "ilbon-yeneung-eseo-4geuljalo-usgyeobeolineun-hangug-in" },
  "oH_hNEb0CEQ": { title: "POV: you’re a young dad helping your daughter get ready for the day", channel: "Jesse Moncur", publishedAt: "2026-12-07", viewsAtCutoff: 5242264, dailyGain: null, sourceSlug: "pov-youre-a-young-dad-helping-your-daughter-get-ready-for" },
  "oH6nJGGxs1U": { title: "엄마가 식사 기도하는 사이 아들의 기막힌 꼼수 ㅋㅋㅋ", channel: "까르르가족", publishedAt: "2026-12-04", viewsAtCutoff: 8084268, dailyGain: 2910227, sourceSlug: "eommaga-sigsa-gidohaneun-sai-adeul-ui-gimaghin-kkomsu-kkk" },
  "OJt4JxzbkZU": { title: "Nitin Nabin Welcomes Women’s Reservation, Says A Long-Awaited Dream Has Come True | N18S", channel: "CNN-News18", publishedAt: "2026-12-04", viewsAtCutoff: 13128717, dailyGain: 4052, sourceSlug: "nitin-nabin-welcomes-womens-reservation-says-a-long-awaited" },
  "ornOJjseU-M": { title: "الشرطية الصغيرة في مهمة إنقاذ السلحفاة 🐢🚔 مغامرة ممتعة وتعليمية للأطفال! #Kids #Learning #shorts", channel: "Bodi بودي", publishedAt: "2026-12-03", viewsAtCutoff: 66722631, dailyGain: 16322405, sourceSlug: "alshrtyt-alsghyrt-fy-mhmt-anqadh-alslhfat-mghamrt-mmt-t-wt" },
  "P_UxxE24A7k": { title: "I Made an Invincible Pipette", channel: "MrGreenGuy", publishedAt: "2026-12-06", viewsAtCutoff: 5606294, dailyGain: null, sourceSlug: "i-made-an-invincible-pipette" },
  "p0nt9q_J5CY": { title: "Ayrton Senna's Insane Overtaking Move at Suzuka #f1 #racing #motorsport #formula1 #cars", channel: "Speed Shots", publishedAt: "2026-12-04", viewsAtCutoff: 6755037, dailyGain: 885358, sourceSlug: "ayrton-sennas-insane-overtaking-move-at-suzuka-f1-racing" },
  "P1LwrH8W998": { title: "This is actually genius 💚DIY EASY Christmas Gift Box Idea #diy #christmas #giftbox #papercraft", channel: "JustYana", publishedAt: "2026-12-03", viewsAtCutoff: 30000374, dailyGain: 1236444, sourceSlug: "this-is-actually-genius-diy-easy-christmas-gift-box-idea" },
  "PBNaDVsJzbI": { title: "Hornbill Gets A Custom 3D-Printed Casque 😮", channel: "Zack D. Films", publishedAt: "2026-12-04", viewsAtCutoff: 11845743, dailyGain: 920701, sourceSlug: "hornbill-gets-a-custom-3d-printed-casque" },
  "ppZZIr1H3bY": { title: "밥 한 끼 못 먹고 휴가 복귀하던 이등병", channel: "슬기로운 사연", publishedAt: "2026-12-02", viewsAtCutoff: 5598982, dailyGain: 152988, sourceSlug: "bab-han-kki-mos-meoggo-hyuga-boggwihadeon-ideungbyeong" },
  "QCuiigxzF3Y": { title: "Surprising my wife with dinner in bed..😘🤤", channel: "BullyJuice", publishedAt: "2026-12-05", viewsAtCutoff: 7988300, dailyGain: 1553628, sourceSlug: "surprising-my-wife-with-dinner-in-bed" },
  "QHvExT0dcmg": { title: "O Papai Também Queria Ganhar Uma Flor! 😂", channel: "Little Luan", publishedAt: "2026-12-03", viewsAtCutoff: 11141679, dailyGain: 1124526, sourceSlug: "o-papai-tambem-queria-ganhar-uma-flor" },
  "qr1r5SiVw3w": { title: "POV me and bro playing world chess championship #chess", channel: "chessbrah", publishedAt: "2026-12-03", viewsAtCutoff: 11997401, dailyGain: 68550, sourceSlug: "pov-me-and-bro-playing-world-chess-championship-chess" },
  "R0i_QL128U4": { title: "Rusty Hungry Skeleton Coin Bank Restoration – Incredible Mechanical Revival", channel: "WeldX", publishedAt: "2026-12-05", viewsAtCutoff: 13069235, dailyGain: 2213568, sourceSlug: "rusty-hungry-skeleton-coin-bank-restoration-incredible" },
  "RHBKZAGpzcc": { title: "بكت لأنها لم تحصل على فراولة 🥹 #shorts", channel: "Safana", publishedAt: "2026-12-03", viewsAtCutoff: 19262257, dailyGain: 4333201, sourceSlug: "bkt-lanha-lm-thsl-ly-frawlt-shorts" },
  "RMGT71Ezw0E": { title: "um perfil de IA tava ROUBANDO TODOS os vídeos dessa menina", channel: "Giuliana Mafra", publishedAt: "2026-12-04", viewsAtCutoff: 7314055, dailyGain: 508243, sourceSlug: "um-perfil-de-ia-tava-roubando-todos-os-videos-dessa-menina" },
  "S1O1C7V-6Xw": { title: "Chunkz Shocks Pro Footballer!", channel: "Chunkz Ripz", publishedAt: "2026-12-04", viewsAtCutoff: 19827319, dailyGain: 1630085, sourceSlug: "chunkz-shocks-pro-footballer" },
  "S702LN6TqqY": { title: "The funniest way to wake up Dad! 😂🥁 #shorts #familyfun", channel: "Tenderwick", publishedAt: "2026-12-03", viewsAtCutoff: 19071652, dailyGain: null, sourceSlug: "the-funniest-way-to-wake-up-dad-shorts-familyfun" },
  "sAPU4pqGCEs": { title: "Garlic Butter Hasselback Potatoes", channel: "Ana Negoita", publishedAt: "2026-12-03", viewsAtCutoff: 6871466, dailyGain: 518556, sourceSlug: "garlic-butter-hasselback-potatoes" },
  "sbdSFuVV-vA": { title: "Matteo’s 2-month celebration with Mommy and both sets of twins 🍁🧸🥧🧡", channel: "AnnaTwinsies", publishedAt: "2026-12-03", viewsAtCutoff: 15600760, dailyGain: 1762509, sourceSlug: "matteos-2-month-celebration-with-mommy-and-both-sets-of" },
  "sYVM5YwBU7Y": { title: "Carol of the Bells, Insane performance at Atlantis Nantes 🤯", channel: "Violin Phonix", publishedAt: "2026-12-04", viewsAtCutoff: 14213100, dailyGain: 3179508, sourceSlug: "carol-of-the-bells-insane-performance-at-atlantis-nantes" },
  "TQPDSKH5YGM": { title: "Never give pizza to your Human", channel: "codebruh", publishedAt: "2026-12-04", viewsAtCutoff: 8971564, dailyGain: 410781, sourceSlug: "never-give-pizza-to-your-human" },
  "UnIFtiW52Ls": { title: "Two Small Vikings, One Microphone, One Old Norse Line 🤍 #komheim #valkyrja #oldnorse #ulvar", channel: "Ulvar", publishedAt: "2026-12-03", viewsAtCutoff: 7199498, dailyGain: 401373, sourceSlug: "twin-sisters-came-in-viking-helmets-so-ylva-shared-her-mic" },
  "veODl37XcmY": { title: "The Loud Friend 🥀", channel: "1RBLXray", publishedAt: "2026-12-06", viewsAtCutoff: 17141788, dailyGain: 1393030, sourceSlug: "the-loud-friend" },
  "vh4lG9qOzmQ": { title: "Malampuzha: 2,000 Feet Upar Phansa. Army Ne Kaise Nikala?", channel: "Moment Zero", publishedAt: "2026-12-04", viewsAtCutoff: 11901382, dailyGain: 1729405, sourceSlug: "malampuzha-2-000-feet-upar-phansa-army-ne-kaise-nikala" },
  "vRbYPSjL44I": { title: "Grandpa can finally sit while the grandkids play 🏀🥹", channel: "SitAnytime", publishedAt: "2026-12-03", viewsAtCutoff: 23376634, dailyGain: 60026, sourceSlug: "the-perfect-gift-for-grandparents" },
  "W7zyyaB673A": { title: "Ok, No Hot Toys Again.. #asmr #satisfying #inart", channel: "Atsugang The Toy Collector", publishedAt: "2026-12-04", viewsAtCutoff: 8422446, dailyGain: 733274, sourceSlug: "ok-no-hot-toys-again-asmr-satisfying-inart" },
  "WBMVuwuYoO0": { title: "Balões estouram, fantasias entram em cena! 🎈🍎 Diversão com frutas e legumes para crianças!", channel: "BoomZy Doo Portuguese", publishedAt: "2026-12-03", viewsAtCutoff: 19942326, dailyGain: 11100, sourceSlug: "baloes-estouram-fantasias-entram-em-cena-diversao-com" },
  "WIJwPqxBnCc": { title: "How Handshakes Transfer Bacteria 😨", channel: "Zack D. Films", publishedAt: "2026-12-04", viewsAtCutoff: 9752981, dailyGain: 954643, sourceSlug: "how-handshakes-transfer-bacteria" },
  "WRb8AY0wd0Y": { title: "Rescuing Wild Bees, Harvesting Golden Honey & Making Beeswax Candles 🍯🕯️ | Ghibli Style #Shorts", channel: "Cozy Village Vibes", publishedAt: "2026-12-03", viewsAtCutoff: 11103694, dailyGain: 1108653, sourceSlug: "rescuing-wild-bees-harvesting-golden-honey-making-beeswax" },
  "WrOzWuUHlYo": { title: "Future Takis", channel: "Bayashi TV", publishedAt: "2026-12-05", viewsAtCutoff: 15683540, dailyGain: 1108846, sourceSlug: "future-takis" },
  "wY7fqOC4qRw": { title: "How a Well Hides You From a Whole Army #shorts", channel: "You Build and Fix", publishedAt: "2026-12-02", viewsAtCutoff: 9627235, dailyGain: 725379, sourceSlug: "how-a-well-hides-you-from-a-whole-army-shorts" },
  "wycmDTTdZCg": { title: "Sus mamis también piensan los mismo? 🤭😅 #shorts #humor #tiktokvideo #comedia #funny #fyp", channel: "Gabriela Flores Villar", publishedAt: "2026-12-08", viewsAtCutoff: 12707447, dailyGain: null, sourceSlug: "sus-mamis-tambien-piensan-los-mismo-shorts-humor" },
  "X2h0MgtizZg": { title: "Apakah di sekolah kalian ada yang begitu juga ato gimana😱⁉️ #shorts #roblox #robloxshorts", channel: "Momokuy", publishedAt: "2026-12-03", viewsAtCutoff: 20347136, dailyGain: 1142882, sourceSlug: "apakah-di-sekolah-kalian-ada-yang-begitu-juga-ato-gimana" },
  "xTFp9iSqM2Y": { title: "월클 박지성도 장 볼 땐 현실 남편", channel: "여보쇼", publishedAt: "2026-12-05", viewsAtCutoff: 6851825, dailyGain: 169188, sourceSlug: "wolkeul-bagjiseongdo-jang-bol-ttaen-hyeonsil-nampyeon" },
  "Y38_ysMS3rQ": { title: "Forging the Ultimate Lord of the Rings Warrior Helmet!", channel: "Master Work", publishedAt: "2026-12-04", viewsAtCutoff: 7780682, dailyGain: 703959, sourceSlug: "forging-the-ultimate-lord-of-the-rings-warrior-helmet" },
  "zmQ88EdHdQw": { title: "How To Make A Cardboard Jerboa 🤔", channel: "Zack D. Films", publishedAt: "2026-12-02", viewsAtCutoff: 7641232, dailyGain: 497944, sourceSlug: "how-to-make-a-cardboard-jerboa" },
};

// These charts verify the uploading channel through its country setting or operator.
const koreanChannelSources = {
  'KToQ-cqaHNA': 'https://gapjigi.com/youtuber/c/UChW2I5w3bUDi8rgLfjosVrg',
  '1NwOOawYZHY': 'https://kurve.gg/youtube/UCMHlr4tu1roSFmjquqHL9kg',
  'NZ9yTj661kQ': 'https://vling.net/channel/UChdu05LwABiuJsGEjAV90VQ/channel-info',
  'oH6nJGGxs1U': 'https://tenb.io/tube/channel/@%EA%B9%8C%EB%A5%B4%EB%A5%B4%EA%B0%80%EC%A1%B1',
  'hPg-ADNoEMQ': 'https://kurve.gg/youtube/UC_bHa83Nk4UjKkc-AY0HPfg',
  '-nhD659PeWA': 'https://kurve.gg/youtube/UCL4BeHxRWW3d9f8vXepHmAw',
  'ppZZIr1H3bY': 'https://kurve.gg/zh/youtube/UCHPfOEkOQXbC_n55g_57lpg',
  'J8FGZiqad3o': 'https://kurve.gg/youtube/UC5RB7awL-_RIOvtrdeE7ouA',
  '3N7fsdRfhik': 'https://kurve.gg/youtube/UCsPdcMGcSjcagQ17OW404VQ',
  '79NtzrYHmdQ': 'https://vling.net/channel/UCsoUw9mHhiPTNPfVG47wBIQ/channel-info',
  '03qFIKPl5UE': 'https://vling.net/channel/UCZAy0CyhKmhchuC_B8IwfCA/channel-info',
  'yELBIkjVKZc': 'https://vling.net/channel/UCVQkYrgu8JZdQKLfvhP_luQ/channel-info',
  '3xZ3ZWWY0y4': 'https://vling.net/channel/UCIlib6Pw8ewV80lB3T7XxuA/channel-info',
  'jaJ1W-fcv74': 'https://vling.net/channel/UCxhifX9-p58qGyXMyu6hC8w/channel-info',
};

export const youtubeChannelScopes = {
  kr: { country: 'KR', label: 'Korean channels', location: 'South Korea' },
  in: { country: 'IN', label: 'Indian channels', location: 'India' },
  us: { country: 'US', label: 'US channels', location: 'the United States' },
  mx: { country: 'MX', label: 'Mexican channels', location: 'Mexico' },
  jp: { country: 'JP', label: 'Japanese channels', location: 'Japan' },
  th: { country: 'TH', label: 'Thai channels', location: 'Thailand' },
  ca: { country: 'CA', label: 'Canadian channels', location: 'Canada' },
};

const channelSources = { kr: koreanChannelSources, us: usChannelEvidence };
const marketNames = { global: 'Global sample', jp: 'Japan market', br: 'Brazil market' };

const marketVideos = {
  global: [
    "ornOJjseU-M", "j3s4B5mFnyU", "KKVBjDtiABc", "4X1UDjaGlM0", "P1LwrH8W998", "KToQ-cqaHNA",
    "ABK87epD4KQ", "c5PP5OU7a14", "JTuMGOeWN94", "vRbYPSjL44I", "EAAVqmc5gLo", "LtRGwYwazDc",
    "X2h0MgtizZg", "0qrWbckLyHg", "WBMVuwuYoO0", "S1O1C7V-6Xw", "RHBKZAGpzcc", "S702LN6TqqY",
    "NN8359kBjyQ", "6N258XmUqDo", "veODl37XcmY", "njqfdJh7R5A", "bGkJOK5NKUo", "j9lW63fvkeM",
    "7xFiswvSRyI", "WrOzWuUHlYo", "sbdSFuVV-vA", "ijYobXAvn_Q", "IRUCVNxtADQ",
  ],
  us: Object.keys(usChannelEvidence),
  kr: Object.keys(koreanChannelSources),
  jp: [
    "P1LwrH8W998", "JTuMGOeWN94", "bGkJOK5NKUo", "WrOzWuUHlYo", "sYVM5YwBU7Y", "BZPZNeIaaWk",
    "AxFCxLuRB7U", "iibt6IGUsHI", "K5p0gTiuxLw", "34zsuyQn_W0", "QCuiigxzF3Y", "zmQ88EdHdQw",
    "UnIFtiW52Ls", "k2gg7yeMxRk", "iO9ay4Py_yI", "sAPU4pqGCEs", "p0nt9q_J5CY", "05ySoflaSjk",
    "8a5vIjnGLFk", "D2DBQju4uuQ", "8qGjU5OswbI", "2NqHuF2TQc4", "P_UxxE24A7k", "oH_hNEb0CEQ",
  ],
  br: [
    "j3s4B5mFnyU", "P1LwrH8W998", "JTuMGOeWN94", "WBMVuwuYoO0", "njqfdJh7R5A", "bGkJOK5NKUo",
    "94f6wQqRuN8", "sYVM5YwBU7Y", "OJt4JxzbkZU", "BZPZNeIaaWk", "PBNaDVsJzbI", "AxFCxLuRB7U",
    "QHvExT0dcmg", "WRb8AY0wd0Y", "7j65qGNCnZs", "wY7fqOC4qRw", "iibt6IGUsHI", "K5p0gTiuxLw",
    "W7zyyaB673A", "34zsuyQn_W0", "QCuiigxzF3Y", "9hDED-48DqM", "Y38_ysMS3rQ", "E-DFQOfr7lk",
    "RMGT71Ezw0E", "J7RBRTVUNkw", "UnIFtiW52Ls", "k2gg7yeMxRk", "0iSRVdhIdFU", "iO9ay4Py_yI",
    "sAPU4pqGCEs", "b4ErlmAZMTQ", "8a5vIjnGLFk",
  ],
};

function intervalReport(period, market, ids) {
  const daily = period === 'day';
  const scope = channelSources[market] && youtubeChannelScopes[market];
  const rows = ids.flatMap(id => {
    const video = candidates[id];
    // For date-only uploads, use a zero baseline only if the entire source
    // date follows the start of the seven-day window.
    const views = daily ? video.dailyGain : Date.parse(video.publishedAt) >= weekStart ? video.viewsAtCutoff : null;
    if (views === null) return [];
    return [{
      id,
      title: video.title,
      channel: video.channel,
      publishedAt: video.publishedAt,
      views,
      sourceUrl: `https://chartslist.com/youtube/video/${id}/${video.sourceSlug}/`,
      ...(scope ? { channelCountry: scope.country, channelCountrySource: channelSources[market][id] } : {}),
    }];
  });
  rows.sort((first, second) => second.views - first.views || first.id.localeCompare(second.id));

  return {
    source: 'ChartsList',
    sourceUrl: `https://chartslist.com/youtube/shorts/${market === 'global' ? '' : `${market}/`}`,
    asOf: sampledAt,
    scope: scope?.label ?? marketNames[market],
    description: [
      scope ? `Channels with a verified channel setting or operator in ${scope.location}.`
        : market === 'global' ? 'Candidates from the source’s worldwide Shorts chart.'
          : 'Candidates from the source’s regional Shorts chart. The same Short can appear in several markets.',
      daily ? '24-hour view gains include all audiences.'
        : 'Seven-day view gains include all audiences for the Shorts first published in the period.',
    ].join(' '),
    rows,
  };
}

export const youtubeViewGrowth = Object.fromEntries(['day', 'week'].map(period => [
  period, {
    ...Object.fromEntries(Object.entries(marketVideos).map(([market, ids]) => [market, intervalReport(period, market, ids)])),
    in: indiaChannelReports[period],
    mx: mexicoChannelReports[period],
  },
]));
