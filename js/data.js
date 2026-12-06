/* CEFR Mock Test — task bank. All texts are original.
   To add a task: copy an object inside the right level and section. */
window.LEVELS = [
  { id: "a1", color: "#0f9d6b",
    name: { en: "Beginner", ru: "Начальный", uz: "Boshlang'ich" },
    desc: { en: "Simple phrases about yourself, family and daily life.",
            ru: "Простые фразы о себе, семье и повседневной жизни.",
            uz: "O'zingiz, oilangiz va kundalik hayot haqida oddiy iboralar." } },
  { id: "a2", color: "#0b8fc4",
    name: { en: "Elementary", ru: "Элементарный", uz: "Elementar" },
    desc: { en: "Short messages, shopping, travel and routine tasks.",
            ru: "Короткие сообщения, покупки, поездки и бытовые ситуации.",
            uz: "Qisqa xabarlar, xarid, sayohat va kundalik vaziyatlar." } },
  { id: "b1", color: "#1d56d6",
    name: { en: "Intermediate", ru: "Средний", uz: "O'rta" },
    desc: { en: "Main ideas of clear texts, experiences and opinions.",
            ru: "Основная мысль понятных текстов, опыт и мнения.",
            uz: "Aniq matnlarning asosiy g'oyasi, tajriba va fikrlar." } },
  { id: "b2", color: "#5b3fd4",
    name: { en: "Upper-Intermediate", ru: "Выше среднего", uz: "O'rtadan yuqori" },
    desc: { en: "Complex texts, arguments and fluent discussion.",
            ru: "Сложные тексты, аргументы и свободное обсуждение.",
            uz: "Murakkab matnlar, dalillar va erkin muhokama." } },
  { id: "c1", color: "#d8432b",
    name: { en: "Advanced", ru: "Продвинутый", uz: "Ilg'or" },
    desc: { en: "Long demanding texts, implicit meaning, academic style.",
            ru: "Длинные сложные тексты, скрытый смысл, академический стиль.",
            uz: "Uzun murakkab matnlar, yashirin ma'no, akademik uslub." } },
  { id: "c2", color: "#1a1d3a",
    name: { en: "Proficiency", ru: "Свободное владение", uz: "Mukammal" },
    desc: { en: "Near-native precision, nuance and style.",
            ru: "Точность, нюансы и стиль почти как у носителя.",
            uz: "Ona tiliga yaqin aniqlik, nozik ma'no va uslub." } }
];

/* Question types: mc = choose one option (a = index of correct option),
   tf = True / False / Not given (a = "T" | "F" | "NG"),
   gap = type a word (a = list of accepted answers). */
window.BANK = {
  a1: {
    reading: { time: 10, title: "Lola's day",
      text: "Hi! My name is Lola. I am twelve years old and I live in Samarkand with my parents and my little brother, Timur. Our flat is small but very nice. It has two bedrooms and a big kitchen.\n\nEvery morning I get up at seven o'clock. I eat bread, cheese and eggs for breakfast and I drink tea. School starts at eight. My favourite subject is English. After school I play football with my friends in the park.\n\nTimur is five. He doesn't go to school. He likes cats, but we don't have a pet. On Sundays we visit my grandmother. She makes very good plov!",
      q: [
        { t: "mc", q: "How old is Lola?", o: ["Five", "Twelve", "Seven"], a: 1 },
        { t: "tf", q: "Lola's flat has three bedrooms.", a: "F" },
        { t: "mc", q: "What does Lola drink for breakfast?", o: ["Coffee", "Milk", "Tea"], a: 2 },
        { t: "gap", q: "Lola's favourite subject is ______.", a: ["english"] },
        { t: "tf", q: "The family has a cat.", a: "F" },
        { t: "mc", q: "When does the family visit grandmother?", o: ["On Saturdays", "On Sundays", "On Fridays"], a: 1 }
      ] },
    listening: { time: 10, parts: [
      { title: "Part 1. A new student", lines: [
        ["A", "Hello! I'm Tom. I'm a new student in this class."],
        ["B", "Hi Tom! Where are you from?"],
        ["A", "I'm from Canada. I have one sister. Her name is Anna, and she is nine."],
        ["B", "Nice! Do you like sport?"],
        ["A", "Yes, I love swimming."] ],
        q: [
          { t: "mc", q: "Where is Tom from?", o: ["Canada", "England", "Australia"], a: 0 },
          { t: "gap", q: "Tom's sister is ______ years old. (number)", a: ["9", "nine"] },
          { t: "mc", q: "What sport does Tom love?", o: ["Football", "Tennis", "Swimming"], a: 2 } ] },
      { title: "Part 2. In a shop", lines: [
        ["A", "Good morning, shoppers! Today apples are only one dollar a kilo. Bananas are two dollars a kilo. Our shop closes at eight p.m. Thank you!"] ],
        q: [
          { t: "mc", q: "How much are apples today?", o: ["One dollar a kilo", "Two dollars a kilo", "Eight dollars a kilo"], a: 0 },
          { t: "gap", q: "The shop closes at ______ p.m. (number)", a: ["8", "eight"] } ] } ] },
    writing: { time: 15, min: 25, max: 50,
      prompt: "You have a new pen friend. Write a short message about yourself.",
      points: ["your name and age", "your city", "your family", "your hobby"],
      checks: [ { k: "greeting" }, { k: "age" }, { k: "closing" } ],
      model: "Hi Sam!\nMy name is Dilnoza. I am fourteen years old and I live in Tashkent. I have a mother, a father and two brothers. I like drawing and reading books. What is your hobby?\nWrite soon,\nDilnoza" },
    speaking: { tasks: [
      { prep: 15, speak: 30, prompt: "Introduce yourself. Say your name, age, where you live and who is in your family." },
      { prep: 15, speak: 30, prompt: "Describe your room. What is in it? What colour is it?" },
      { prep: 15, speak: 30, prompt: "What do you usually do at the weekend?" } ] }
  },

  a2: {
    reading: { time: 12, title: "Summer job advert",
      text: "GREEN PARK CAFÉ – SUMMER STAFF WANTED\n\nWe are looking for friendly young people (16 or older) to work in our busy café from 1 July to 31 August. You will serve customers, make simple drinks and keep the café clean. No experience is necessary – we will train you in your first week.\n\nWork: Tuesday to Saturday, 9 am – 3 pm. We are closed on Mondays.\nPay: 9 euros an hour, plus a free lunch every day.\n\nYou must speak English well. A second language is a plus because we have many tourists. To apply, send a short email to Maria Lopez and tell us about yourself and why you want the job. Please apply before 15 June. We will invite people for a short interview in the third week of June.",
      q: [
        { t: "mc", q: "Who can apply for the job?", o: ["Anyone over 14", "People aged 16 or older", "Only students with experience"], a: 1 },
        { t: "tf", q: "You need café experience to get the job.", a: "F" },
        { t: "mc", q: "How many days a week will staff work?", o: ["Four", "Five", "Six"], a: 1 },
        { t: "gap", q: "Workers get a free ______ every day.", a: ["lunch"] },
        { t: "tf", q: "Speaking another language is useful for this job.", a: "T" },
        { t: "mc", q: "When are the interviews?", o: ["Before 15 June", "In the third week of June", "On 1 July"], a: 1 }
      ] },
    listening: { time: 12, parts: [
      { title: "Part 1. A phone message", lines: [
        ["A", "Hi Kate, it's Ben. Listen, the film on Friday starts at seven thirty, not seven. Let's meet outside the cinema at seven fifteen. I've already bought the tickets, so you don't need to pay. Oh, and bring a jacket, because it's cold in there. See you!"] ],
        q: [
          { t: "mc", q: "What time does the film start?", o: ["7:00", "7:15", "7:30"], a: 2 },
          { t: "mc", q: "Where will they meet?", o: ["At Ben's house", "Outside the cinema", "At the bus stop"], a: 1 },
          { t: "gap", q: "Kate should bring a ______.", a: ["jacket"] } ] },
      { title: "Part 2. At the train station", lines: [
        ["B", "Attention please. The ten forty train to Bukhara will leave from platform four, not platform two. The train is about fifteen minutes late today. We are sorry for the delay."] ],
        q: [
          { t: "mc", q: "Which platform does the train leave from now?", o: ["Platform two", "Platform four", "Platform ten"], a: 1 },
          { t: "gap", q: "The train is ______ minutes late. (number)", a: ["15", "fifteen"] } ] } ] },
    writing: { time: 20, min: 50, max: 80,
      prompt: "Write an email to a friend and invite them to your birthday party.",
      points: ["when the party is", "where it is", "what you will do", "what your friend should bring"],
      checks: [ { k: "greeting" }, { k: "datetime" }, { k: "question" }, { k: "closing" } ],
      model: "Hi Aziza,\nHow are you? My birthday is next Saturday, and I'm having a party at my house on Navoi Street. It starts at 5 pm. We are going to eat pizza, play games and dance in the garden. Can you bring some music? Please tell me if you can come.\nSee you soon,\nMalika" },
    speaking: { tasks: [
      { prep: 20, speak: 45, prompt: "Describe your best friend. What do they look like? What do you do together?" },
      { prep: 20, speak: 45, prompt: "Tell me about your last holiday. Where did you go and what did you do?" },
      { prep: 20, speak: 45, prompt: "Do you prefer living in a city or in a village? Why?" } ] }
  },

  b1: {
    reading: { time: 15, title: "A month without a smartphone",
      text: "Last spring, I decided to put my smartphone in a drawer for a whole month. I wasn't trying to make a statement; I simply noticed that I was checking it more than a hundred times a day, often without any reason.\n\nThe first week was surprisingly difficult. I kept reaching for my pocket, and I felt nervous when I couldn't check messages immediately. I bought a cheap old phone that could only make calls and send texts, so my family could still contact me in an emergency.\n\nBy the second week, things started to change. I read two novels, something I hadn't done for years, and I began to notice small details on my way to work – a new bakery, a mural on a wall. My sleep also improved, probably because I stopped looking at a screen before bed.\n\nIt wasn't all positive, though. I got lost twice without a map app, and I missed a friend's party because the invitation was sent in a group chat. Now that the experiment is over, I use my smartphone again, but I've moved social media apps off my home screen and I leave the phone in the kitchen at night.",
      q: [
        { t: "mc", q: "Why did the writer stop using the smartphone?", o: ["To protest against technology", "Because they used it too often without reason", "Because the phone was broken"], a: 1 },
        { t: "tf", q: "The writer had no phone at all during the month.", a: "F" },
        { t: "tf", q: "The writer found the first week easy.", a: "F" },
        { t: "mc", q: "What happened in the second week?", o: ["The writer started reading more", "The writer moved to a new job", "The writer opened a bakery"], a: 0 },
        { t: "tf", q: "The writer's friend was angry about the missed party.", a: "NG" },
        { t: "gap", q: "Now the writer leaves the phone in the ______ at night.", a: ["kitchen"] }
      ] },
    listening: { time: 14, parts: [
      { title: "Part 1. Weather forecast", lines: [
        ["A", "And now the weather for the weekend. Saturday will start sunny, but clouds will arrive in the afternoon, with a chance of light rain in the evening. Temperatures will reach around eighteen degrees. On Sunday, expect strong winds in the north, so if you're planning a hike in the mountains, it might be better to wait until Monday, when the weather will be calm and warm again."] ],
        q: [
          { t: "mc", q: "What will the weather be like on Saturday evening?", o: ["Sunny", "Possibly rainy", "Very windy"], a: 1 },
          { t: "gap", q: "The temperature on Saturday will be about ______ degrees. (number)", a: ["18", "eighteen"] },
          { t: "mc", q: "When is the best day for a mountain hike?", o: ["Saturday", "Sunday", "Monday"], a: 2 } ] },
      { title: "Part 2. Interview with a volunteer", lines: [
        ["A", "Today I'm talking to Jamila, who volunteers at an animal shelter. Jamila, why did you start?"],
        ["B", "Well, I always wanted a dog, but my flat is too small. So two years ago I started helping at the shelter on Saturdays instead. I walk the dogs and help clean the cages."],
        ["A", "What's the hardest part?"],
        ["B", "Honestly, saying goodbye. When an animal finds a new family I'm happy, of course, but I miss them too."] ],
        q: [
          { t: "mc", q: "Why doesn't Jamila have a dog?", o: ["She is allergic", "Her flat is too small", "She works too much"], a: 1 },
          { t: "tf", q: "Jamila volunteers every weekday.", a: "F" },
          { t: "mc", q: "What does Jamila find most difficult?", o: ["Cleaning the cages", "Saying goodbye to animals", "Walking big dogs"], a: 1 } ] } ] },
    writing: { time: 30, min: 100, max: 150,
      prompt: "You missed your English class yesterday. Write an email to your teacher.",
      points: ["apologise and explain why you missed the class", "ask what the class covered", "ask about the homework"],
      checks: [ { k: "greeting" }, { k: "apology" }, { k: "question" }, { k: "closing" }, { k: "paragraphs", n: 3 } ],
      model: "Dear Ms Karimova,\n\nI am sorry that I missed the English class yesterday. Unfortunately, I had a high temperature in the morning, so my mother took me to the doctor. I feel much better today and I will definitely be at the next lesson.\n\nCould you please tell me what topic you covered? I know we were going to start the unit about travel, and I would like to read the new pages before Thursday so that I don't fall behind.\n\nAlso, was there any homework? If there was, could you send me the exercise numbers? I will do them as soon as possible.\n\nThank you for your help.\n\nBest regards,\nTimur" },
    speaking: { tasks: [
      { prep: 30, speak: 60, prompt: "Describe a memorable day in your life. What happened and why do you remember it?" },
      { prep: 30, speak: 60, prompt: "Is social media good or bad for young people? Give your opinion with examples." },
      { prep: 30, speak: 60, prompt: "Talk about a skill you would like to learn. Why, and how would you learn it?" } ] }
  },

  b2: {
    reading: { time: 20, title: "Farms on the rooftops",
      text: "In many fast-growing cities, the idea of producing food where people actually live is gaining ground – or rather, gaining roofs. Rooftop farms, once a curiosity, now appear on supermarkets, schools and even car parks. Supporters argue that they cut transport emissions, make use of wasted space and reconnect city dwellers with the origins of their food.\n\nThe reality is more complicated. Building a rooftop farm is expensive: roofs often need to be strengthened to carry the weight of soil and water, and irrigation systems must be installed. As a result, many projects depend on grants or partnerships with businesses that see them partly as marketing.\n\nYield is another issue. A rooftop farm can grow impressive quantities of salad leaves, herbs and tomatoes, but staple crops such as wheat or rice, which need large areas, are simply not practical. Critics therefore warn against presenting urban agriculture as a solution to food security; at best, they say, it supplements traditional farming.\n\nYet focusing only on numbers may miss the point. Studies of community rooftop gardens suggest that participants eat more vegetables, feel less isolated and develop a stronger sense of belonging to their neighbourhood. Some buildings also benefit from cooler interiors in summer, since plants absorb heat that would otherwise reach the floors below. For city planners, then, the value of rooftop farming may lie less in the food it produces than in the communities and climates it helps create.",
      q: [
        { t: "mc", q: "According to supporters, rooftop farms…", o: ["make food cheaper than in supermarkets", "reduce the need to transport food", "replace traditional farming"], a: 1 },
        { t: "tf", q: "Most roofs can carry a farm without any changes.", a: "F" },
        { t: "mc", q: "Why do some businesses support rooftop farms?", o: ["Partly for marketing purposes", "To grow wheat for their staff", "Because the law requires it"], a: 0 },
        { t: "tf", q: "Critics believe urban farming can fully solve food security problems.", a: "F" },
        { t: "tf", q: "Rooftop farms are more popular in Asia than in Europe.", a: "NG" },
        { t: "mc", q: "What is the writer's main conclusion?", o: ["Rooftop farms should be banned", "Their social and climate benefits may matter most", "They are too expensive to be useful"], a: 1 }
      ] },
    listening: { time: 16, parts: [
      { title: "Part 1. A podcast about remote work", lines: [
        ["A", "So, three years into working from home, what's changed for you?"],
        ["B", "The biggest surprise was that I'm not actually more productive at home. I expected to be, without the commute, but I get distracted much more easily. What I do appreciate is the flexibility: I can take my son to school and still start work at nine."],
        ["A", "Do you miss the office?"],
        ["B", "I miss the informal conversations, the ones by the coffee machine. That's where a lot of good ideas came from. So now our team meets in person every Wednesday, and honestly, that's become my favourite day of the week."] ],
        q: [
          { t: "mc", q: "What surprised the speaker about working from home?", o: ["She became more productive", "She was not more productive", "She worked fewer hours"], a: 1 },
          { t: "mc", q: "What does she value most about remote work?", o: ["Flexibility", "A quieter environment", "Saving money"], a: 0 },
          { t: "gap", q: "Her team meets in person every ______.", a: ["wednesday"] } ] },
      { title: "Part 2. A short lecture on sleep", lines: [
        ["A", "Many people believe they can catch up on lost sleep at the weekend. Research suggests this works only partly. Sleeping longer on Saturday may reduce tiredness, but it doesn't fully reverse the effects of a week of short nights on concentration and memory. What's more, a very late Sunday morning makes it harder to fall asleep on Sunday evening, which is why so many of us feel terrible on Monday. The most effective strategy is surprisingly boring: go to bed and wake up at roughly the same time every day."] ],
        q: [
          { t: "tf", q: "Weekend sleep completely repairs the effects of short nights.", a: "F" },
          { t: "mc", q: "Why do people often feel bad on Mondays, according to the speaker?", o: ["They work harder on Mondays", "Sleeping late on Sunday disrupts Sunday night's sleep", "They drink more coffee"], a: 1 } ] } ] },
    writing: { time: 40, min: 180, max: 250,
      prompt: "Write an essay: “Should university education be free for everyone?” Discuss both sides and give your own opinion.",
      points: ["introduction", "arguments for", "arguments against", "conclusion with your opinion"],
      checks: [ { k: "paragraphs", n: 4 }, { k: "linkers", n: 4 }, { k: "opinion" }, { k: "conclusion" } ],
      model: "Higher education is often described as the key to a better future, yet in many countries it remains expensive. This raises the question of whether universities should be free for every student.\n\nOn the one hand, free tuition would give talented young people from poorer families the same opportunities as wealthier students. Moreover, a better-educated population benefits the whole society, as graduates tend to earn more, pay more taxes and contribute new ideas to the economy. Free tuition would also help to reduce inequality between regions, since students from rural areas could afford to study in the capital.\n\nOn the other hand, free education is not really free: someone has to pay, usually taxpayers. Critics argue that it is unfair for people who never attend university to fund degrees for others. In addition, when places cost nothing, some students may choose courses without much thought and drop out, which wastes public money.\n\nIn conclusion, I believe that university should be free, or at least very affordable, for students who cannot pay, while those from richer families could contribute part of the cost. In my opinion, this balanced approach would protect equal opportunity without placing an unreasonable burden on taxpayers." },
    speaking: { tasks: [
      { prep: 45, speak: 90, prompt: "What are the advantages and disadvantages of working from home? Would you like to do it?" },
      { prep: 45, speak: 90, prompt: "Some people say tourism damages local cultures. To what extent do you agree?" },
      { prep: 45, speak: 90, prompt: "Describe a decision that changed your life. What would have happened if you had chosen differently?" } ] }
  },

  c1: {
    reading: { time: 25, title: "The paradox of choice",
      text: "For decades, economic theory rested on a reassuring assumption: more options make consumers better off. If one jam is good, twenty-four must be better, since each shopper can find the flavour that matches their taste precisely. It took a now-famous field experiment in a supermarket to unsettle this view. When shoppers were offered a large display of jams, more of them stopped to look, but far fewer actually bought anything compared with those who saw a modest selection.\n\nPsychologists have since proposed several explanations. Choosing among many alternatives demands effort, and that effort can feel like a cost in itself. Large assortments also raise expectations: having seen so much, we assume the perfect option must exist, and any choice we make seems to fall short. Finally, abundant choice shifts responsibility onto the chooser. If there were only two jams, a disappointing purchase is the shop's fault; if there were twenty-four, it is ours.\n\nIt would be tempting to conclude that fewer options are always preferable, but the evidence does not support such a sweeping claim. Later attempts to replicate the original finding produced mixed results, and the effect appears to depend heavily on context. Experts who know exactly what they want are rarely troubled by variety, while people facing unfamiliar or high-stakes decisions – a pension plan, say – are far more vulnerable to overload.\n\nThe practical lesson, then, is not to eliminate choice but to design it. Sensible default options, clear categories and the possibility of comparing a handful of items side by side can preserve the benefits of variety while sparing people the paralysis it may provoke.",
      q: [
        { t: "mc", q: "What did the supermarket experiment show?", o: ["A large display attracted more buyers", "A large display attracted attention but led to fewer purchases", "Shoppers preferred cheaper jam"], a: 1 },
        { t: "mc", q: "Which explanation is NOT mentioned by the writer?", o: ["Choosing requires effort", "Many options raise expectations", "Large displays make products more expensive"], a: 2 },
        { t: "tf", q: "With many options, people tend to blame themselves for a bad choice.", a: "T" },
        { t: "tf", q: "All later studies confirmed the original jam experiment.", a: "F" },
        { t: "mc", q: "Who is most likely to suffer from choice overload?", o: ["Experts with clear preferences", "People making unfamiliar, important decisions", "Shoppers buying everyday food"], a: 1 },
        { t: "gap", q: "The writer recommends good “______ options” to help people choose. (one word)", a: ["default"] }
      ] },
    listening: { time: 18, parts: [
      { title: "Part 1. Discussion on city planning", lines: [
        ["A", "The council's plan to close the city centre to private cars has been controversial. Professor Reed, is the opposition justified?"],
        ["B", "Partly. Shop owners fear losing customers, and that fear isn't irrational. But evidence from cities that have done this suggests footfall usually rises after an initial dip, because pedestrians linger and spend more than drivers who park and leave."],
        ["A", "So the critics are wrong?"],
        ["B", "Not entirely. The real risk is for people with limited mobility. Unless public transport is genuinely accessible and frequent, a car-free centre can exclude exactly those who most depend on it. That's the part of the plan I'd want to see strengthened."] ],
        q: [
          { t: "mc", q: "What does the professor say happens to shop visitors in car-free centres?", o: ["They fall permanently", "They fall at first, then usually increase", "They stay the same"], a: 1 },
          { t: "mc", q: "What is the professor's main concern?", o: ["Pollution from buses", "Access for people with limited mobility", "The cost of the project"], a: 1 },
          { t: "tf", q: "The professor rejects the plan completely.", a: "F" } ] },
      { title: "Part 2. Lecture extract on memory", lines: [
        ["A", "We tend to imagine memory as a recording that we simply play back. In fact, every time we recall an event, we reconstruct it, and in doing so we may subtly alter it. This is why eyewitness testimony, however confident, can be unreliable. Interestingly, the act of retrieval also strengthens memories, which is why testing yourself is a far more effective study technique than rereading your notes."] ],
        q: [
          { t: "mc", q: "According to the lecturer, remembering an event involves…", o: ["replaying an exact recording", "rebuilding it, possibly with changes", "forgetting it gradually"], a: 1 },
          { t: "gap", q: "The lecturer recommends ______ yourself rather than rereading notes.", a: ["testing", "test"] } ] } ] },
    writing: { time: 45, min: 220, max: 280,
      prompt: "Your city council wants to reduce traffic in the city centre. Write a proposal recommending the best measures.",
      points: ["describe the current problem", "suggest two or three measures", "explain expected benefits", "make a clear recommendation"],
      checks: [ { k: "paragraphs", n: 4 }, { k: "recommend" }, { k: "formal" }, { k: "linkers", n: 4 } ],
      model: "Introduction\nThe aim of this proposal is to recommend practical measures to reduce traffic congestion in the city centre, which has become a serious concern for residents and businesses alike.\n\nCurrent situation\nAt peak hours, journeys of just three kilometres can take over forty minutes. Furthermore, air quality on the main streets regularly exceeds safe limits, and many pedestrians report feeling unsafe when crossing roads. Local businesses also complain that deliveries are frequently delayed, which increases their costs and frustrates customers.\n\nProposed measures\nFirstly, the council should introduce a low-emission zone in which older, more polluting vehicles pay a daily charge. Secondly, bus frequency on the main routes ought to be increased, particularly in the morning and evening. Finally, a network of protected cycle lanes would encourage short journeys to be made by bicycle rather than by car.\n\nExpected benefits\nThese measures would not only shorten journey times but also improve public health. In addition, the revenue from the charge could be invested directly in public transport, which would make the scheme easier for residents to accept. Cleaner air would reduce respiratory illnesses, particularly among children and elderly residents, and quieter streets would make the centre a more pleasant place to shop, work and spend leisure time.\n\nRecommendation\nI would therefore recommend that the council introduce the measures gradually, beginning with improved bus services, so that residents have a genuine alternative before restrictions on cars take effect. Progress should be reviewed after twelve months, and the results published, so that the scheme can be adjusted where necessary." },
    speaking: { tasks: [
      { prep: 60, speak: 120, prompt: "To what extent should governments regulate social media companies? Justify your view." },
      { prep: 60, speak: 120, prompt: "Some argue that university should focus on employable skills rather than knowledge for its own sake. Discuss." },
      { prep: 60, speak: 120, prompt: "How might cities change over the next thirty years? Speculate on two or three developments." } ] }
  },

  c2: {
    reading: { time: 30, title: "Does language shape thought?",
      text: "Few ideas in linguistics have enjoyed such a turbulent reputation as linguistic relativity, the hypothesis that the language we speak shapes the way we think. In its strongest form – that language determines thought, so that concepts lacking a word are literally unthinkable – it has long been discredited. Speakers routinely grasp ideas for which their language offers no single term, and translators, however imperfectly, manage to carry meaning across even the widest linguistic gaps.\n\nYet the weaker version of the claim has proved remarkably resilient. Experimental work over the past few decades suggests that habitual patterns of a language can nudge attention and memory in measurable, if modest, ways. Speakers of languages that describe space in absolute terms – north and south rather than left and right – tend to maintain an unusually precise sense of orientation, even indoors. Languages that obligatorily mark whether an event was witnessed or merely reported may encourage speakers to track the sources of their knowledge more carefully.\n\nSceptics counter that such findings are easily overstated. Effects that appear in laboratory tasks often vanish when participants are given time to reflect, and it is notoriously difficult to disentangle language from the culture and environment in which it is embedded. A community living in mountainous terrain may develop both an absolute spatial vocabulary and a keen sense of direction, without the former causing the latter.\n\nWhat emerges is a picture less dramatic than either enthusiasts or critics once proposed. Language, it seems, is not a prison for thought but something closer to a well-worn path: one can always step off it, but in the ordinary course of things, it is the route most readily taken.",
      q: [
        { t: "mc", q: "What does the writer say about the strong form of linguistic relativity?", o: ["It remains widely accepted", "It has been rejected for a long time", "It has recently been proven"], a: 1 },
        { t: "mc", q: "The example of translators is used to show that…", o: ["meaning can be conveyed across languages", "translation is always perfect", "some languages cannot be translated"], a: 0 },
        { t: "tf", q: "According to research, the effects of language on thought are large and dramatic.", a: "F" },
        { t: "tf", q: "Some sceptics argue that culture and environment may explain the findings.", a: "T" },
        { t: "tf", q: "Absolute spatial languages are spoken mainly in mountainous regions.", a: "NG" },
        { t: "mc", q: "The metaphor of a “well-worn path” suggests that language…", o: ["completely restricts what we can think", "makes some ways of thinking more habitual without forcing them", "has no influence on thought"], a: 1 }
      ] },
    listening: { time: 20, parts: [
      { title: "Part 1. Talk on machine translation", lines: [
        ["A", "It's become fashionable to declare that machine translation has made human translators obsolete. I think that claim confuses adequacy with excellence. For a hotel review or a technical manual, an automatic system is often perfectly serviceable. But literature trades in ambiguity, rhythm and allusion, precisely the features a system optimised for the most probable output is inclined to flatten. The irony is that as machines handle routine texts, the human translator's work is becoming rarer, but also more demanding, and arguably more valuable."] ],
        q: [
          { t: "mc", q: "What mistake does the speaker think people make?", o: ["Overestimating human translators", "Confusing acceptable translation with excellent translation", "Ignoring technical manuals"], a: 1 },
          { t: "mc", q: "Why does the speaker think literature is difficult for machines?", o: ["Literary texts are too long", "Machines tend to flatten ambiguity and rhythm", "There is not enough literary data"], a: 1 },
          { t: "tf", q: "The speaker predicts human translation work will become less valuable.", a: "F" } ] },
      { title: "Part 2. The economics of attention", lines: [
        ["A", "Herbert Simon observed, decades before smartphones, that a wealth of information creates a poverty of attention. Platforms that are free to use are, in effect, auctioning that scarce attention to advertisers. The consequence is not merely distraction; it's a subtle reshaping of incentives, whereby content is rewarded less for being true or useful than for being difficult to ignore."] ],
        q: [
          { t: "gap", q: "Simon said a wealth of information creates a poverty of ______.", a: ["attention"] },
          { t: "mc", q: "What is the speaker's main point about free platforms?", o: ["They reward content that grabs attention rather than truth", "They provide balanced information", "They charge users indirectly through fees"], a: 0 } ] } ] },
    writing: { time: 50, min: 280, max: 350,
      prompt: "Write a discursive essay: “Is the pursuit of happiness a worthwhile goal in life?”",
      points: ["a nuanced introduction", "at least two perspectives", "well-chosen examples", "a persuasive conclusion"],
      checks: [ { k: "paragraphs", n: 5 }, { k: "formal" }, { k: "linkers", n: 5 }, { k: "diversity" } ],
      model: "Few aims seem as self-evidently worthy as happiness. Declarations of rights enshrine its pursuit, and an entire industry promises to deliver it. Yet the very ubiquity of the goal invites scrutiny: is happiness something that can, or should, be pursued directly?\n\nThe case in its favour is straightforward. A life spent in persistent misery is hard to call a good one, and the desire to flourish underpins much of what we value, from friendship to creative work. Moreover, research consistently links well-being to better health, greater generosity and stronger communities. Few would argue that a person who neglects their own well-being entirely is living wisely.\n\nNevertheless, a paradox arises when happiness becomes an explicit target. Those who monitor their mood obsessively often report feeling worse, since every ordinary disappointment registers as failure. The more intently we stare at our own contentment, the more elusive it becomes, much as sleep evades those who try too hard to fall asleep. Philosophers from Mill onwards have suggested that happiness is best approached obliquely: it tends to arrive as a by-product of absorbing work, meaningful relationships and commitment to something beyond oneself.\n\nThere is also a moral objection. A life organised solely around one's own contentment may neglect obligations that are uncomfortable but important, such as caring for an ailing relative or speaking out against injustice. Such duties rarely make us happy in the moment, yet we would hesitate to call a life without them admirable. Indeed, many of the lives we most admire involved considerable sacrifice.\n\nUltimately, happiness is perhaps better understood as a compass than as a destination. It is a worthwhile consideration, signalling when something in our lives has gone awry, but it serves us best when we pursue purposes that are worth having for their own sake and allow contentment to follow, or not, as it will." },
    speaking: { tasks: [
      { prep: 60, speak: 150, prompt: "“Progress is the realisation of utopias.” Discuss this statement with reference to technology and society." },
      { prep: 60, speak: 150, prompt: "Should art be judged independently of the moral character of the artist? Present a nuanced argument." },
      { prep: 60, speak: 150, prompt: "Evaluate the claim that globalisation has made the world culturally poorer." } ] }
  }
};
