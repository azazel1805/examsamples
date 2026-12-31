/* LevelUp English question bank
   Questions are generated locally from grade-specific curriculum profiles.
   Every exam contains exactly 3 easy, 3 medium and 4 hard questions.
   Modes adjust the linguistic/contextual challenge while preserving the distribution.
*/
window.EXAM_BANK = (() => {
 const profiles = {
  5:{topic:"School life, clubs, countries and celebrations",vocab:[["library","kütüphane"],["canteen","yemekhane"],["gym","spor salonu"],["playground","oyun alanı"],["teacher","öğretmen"],["classroom","sınıf"],["club","kulüp"],["celebration","kutlama"],["nationality","milliyet"],["uniform","üniforma"]],grammar:"must / mustn't, can / can't, be, have got, simple present",people:"school rules and school clubs",passage:"At Green School, students can join different clubs. Emma is a member of the science club because she enjoys doing experiments. The club meets every Wednesday in the science laboratory. Students must wear safety glasses during experiments. They mustn't eat or drink in the laboratory. On national celebration days, the school organises music and dance performances."},
  6:{topic:"School responsibilities, routines and national days",vocab:[["responsibility","sorumluluk"],["principal","okul müdürü"],["class representative","sınıf temsilcisi"],["duty","görev"],["ceremony","tören"],["prepare","hazırlamak"],["organise","düzenlemek"],["attend","katılmak"],["respect","saygı göstermek"],["routine","rutin"]],grammar:"simple present, adverbs of frequency, should / shouldn't",people:"school roles and responsibilities",passage:"At River School, students have classroom duties every Friday. Some clean the board, others organise books and a few water the plants. The class teacher checks their work. The student council meets once a month to discuss school problems and suggest solutions. Before national celebrations, students prepare speeches, music and performances."},
  7:{topic:"Appearance, personality, comparisons and sports",vocab:[["outgoing","dışa dönük"],["thoughtful","düşünceli"],["patient","sabırlı"],["hardworking","çalışkan"],["reliable","güvenilir"],["athlete","sporcu"],["training","antrenman"],["competition","yarışma"],["teamwork","takım çalışması"],["routine","rutin"]],grammar:"comparatives, superlatives, simple present, frequency adverbs",people:"sports and personal characteristics",passage:"Mia and Olivia are close friends. Mia is outgoing and enjoys team sports. She plays volleyball three times a week. Olivia is quieter and prefers swimming because it helps her relax. Although Mia is more talkative, Olivia is more patient. Both girls believe regular exercise is important for a healthy lifestyle."},
  8:{topic:"Friendship, invitations and teenagers' routines",vocab:[["trust","güven"],["honest","dürüst"],["reliable","güvenilir"],["invitation","davet"],["apologise","özür dilemek"],["attend","katılmak"],["refuse","reddetmek"],["support","desteklemek"],["activity","etkinlik"],["prefer","tercih etmek"]],grammar:"simple present, frequency adverbs, invitations and apology expressions",people:"friendship and regular teenage activities",passage:"Dear Alex, Thank you for inviting me to your birthday party on Saturday. I would love to come, but I cannot attend because my family is visiting my grandparents that weekend. I am sorry to miss it. I hope you have a wonderful time. Let's meet next week instead. Best, Jamie."},
  9:{topic:"Countries, school life, technology, family, food and future",vocab:[["capital","başkent"],["nationality","milliyet"],["attraction","turistik yer"],["preference","tercih"],["device","cihaz"],["well-being","esenlik"],["ingredient","malzeme"],["traditional","geleneksel"],["self-driving","otonom"],["environment","çevre"]],grammar:"present simple / continuous, past simple, future forms, modals",people:"international life, technology and future transport",passage:"Lena is an exchange student from Poland who is studying in Rome. She visits historical attractions at weekends and uses educational applications to practise Italian. She enjoys meeting students from different countries. She believes international events help young people understand other cultures. In her free time, she also explores traditional food and local art."},
  10:{topic:"School systems, careers, houses, family and well-being",vocab:[["boarding school","yatılı okul"],["extracurricular","ders dışı"],["workplace","iş yeri"],["colleague","iş arkadaşı"],["household","ev işleri"],["spacious","ferah"],["privacy","mahremiyet"],["anxiety","kaygı"],["deadline","son teslim tarihi"],["rehearsal","prova"]],grammar:"present tenses, past simple, modals, conditionals, used to",people:"education, family work routines and home life",passage:"Westbridge School offers academic lessons as well as extracurricular activities such as drama, photography and basketball. The school recently introduced a peer-support programme. Older students meet younger students to share study strategies. Teachers believe that a balanced timetable can reduce anxiety and help students develop social skills."},
  11:{topic:"Jobs, CVs, entrepreneurs, abilities and career choices",vocab:[["qualification","nitelik"],["applicant","başvuran"],["vacancy","iş ilanı"],["entrepreneur","girişimci"],["reliable","güvenilir"],["initiative","inisiyatif"],["negotiate","müzakere etmek"],["achieve","başarmak"],["ability","yetenek"],["experience","deneyim"]],grammar:"could / was able to, past abilities, infinitives, gerunds, paraphrasing",people:"employment and successful entrepreneurship",passage:"Successful entrepreneurs often notice problems that others overlook. They develop practical solutions, test their ideas and learn from feedback. Their journeys are rarely easy: financial pressure, competition and unexpected setbacks are common. Adaptability, persistence and the ability to work with others can help a business grow."},
  12:{topic:"Music preferences, surveys, arguments and friendship",vocab:[["genre","müzik türü"],["lyrics","şarkı sözleri"],["rhythm","ritim"],["survey","anket"],["respondent","katılımcı"],["trend","eğilim"],["reliable","güvenilir"],["loyalty","sadakat"],["empathy","empati"],["conclusion","sonuç"]],grammar:"reported ideas, linking words, argument structure, opinion language",people:"music preferences and qualities of friendship",passage:"A survey of 100 students explored their music preferences. Pop was the most popular genre, chosen by 38 students. Rock followed with 27 students, while 20 preferred hip-hop. Classical music was selected by 10 students and jazz by 5. Several respondents said they chose music according to their mood, while others valued lyrics and cultural meaning."}
 };
 const modeNames={easy:"Kolay",medium:"Orta",hard:"Zor"};
 const shuffle=a=>{const x=[...a];for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]]}return x};
 const make=(id,level,text,opts,correct,explanation,passage="")=>({id,level,text,options:opts,correct,explanation,passage});
 function buildGrade(grade,mode){
  const p=profiles[grade], scale={easy:mode==="easy"?0:mode==="medium"?1:2,medium:mode==="easy"?0:mode==="medium"?1:2,hard:mode==="easy"?1:mode==="medium"?2:3};
  const pool={easy:[],medium:[],hard:[]};
  p.vocab.forEach((v,i)=>{
   const distractors=shuffle(p.vocab.filter((_,j)=>j!==i)).slice(0,3).map(x=>x[0]);
   pool.easy.push(make(`g${grade}-v${i}`,"easy",`What is the correct English meaning of "${v[1]}"?`,shuffle([v[0],...distractors]),v[0],`"${v[1]}" means "${v[0]}".`));
  });
  const grammarSets={
   5:[["Students ___ be quiet in the library.","must","mustn't","can't","are","must","We use must for rules and obligations."],["My sister ___ from Türkiye.","is","are","am","be","is","With he, she and it, we use is."],["You ___ run in the corridor.","mustn't","must","are","do","mustn't","Mustn't expresses prohibition."]],
   6:[["Our principal ___ the school.","manages","manage","managing","are manage","manages","The subject is singular, so the verb takes -s."],["We ___ our classroom every Friday.","clean","cleans","cleaning","is clean","clean","With we, use the base form in the simple present."],["Students should ___ their responsibilities.","do","does","doing","did","do","After should, use the base form."]],
   7:[["Mia is ___ than Olivia.","more talkative","talkative","most talkative","the talkative","more talkative","Use more + adjective for this comparative form."],["He ___ plays basketball; he never misses practice.","usually","yesterday","now","tomorrow","usually","Usually is a frequency adverb."],["Swimming is ___ than sitting all day.","healthier","healthy","healthiest","more healthyest","healthier","The comparative form of healthy is healthier."]],
   8:[["I ___ go to the party because I have an exam.","can't","am not","don't can","doesn't","can't","Can't expresses inability or impossibility."],["She ___ visits her cousins at weekends.","usually","yesterday","now","last","usually","Usually describes a regular activity."],["Which expression is suitable for apologising?","I'm sorry I can't come.","See you there!","Count me in!","I can't wait!","I'm sorry I can't come.","This expression politely apologises for not attending."]],
   9:[["Look! The students ___ a presentation.","are preparing","prepares","prepared every day","has prepare","are preparing","Look! signals an action happening now."],["My brother usually ___ educational videos.","watches","watch","watching","is watch","watches","With he/she/it, add -es to watch."],["If people use public transport, they ___ pollution.","will reduce","reduced yesterday","reducing","reduces yesterday","will reduce","This is a first conditional structure: if + present, will + verb."]],
   10:[["If students plan their time, they ___ less stress.","will have","had yesterday","having","has","will have","This is a first conditional sentence."],["My father ___ in a hospital since 2020.","has worked","work","is work","working","has worked","Since + starting point commonly takes the present perfect."],["Students ___ respect different opinions.","should","should to","must to","are should","should","After should, use the base form of the verb."]],
   11:[["When I was seven, I ___ ride a bicycle.","could","can","am able","will","could","Could describes a general ability in the past."],["She managed ___ the project on time.","to finish","finish","finishing","finished","to finish","Manage is followed by a to-infinitive."],["A person who applies for a job is an ___.","applicant","employer","customer","colleague","applicant","An applicant is someone who applies for a position."]],
   12:[["The survey ___ that pop music was the most popular genre.","revealed","reveal","revealing","has reveal","revealed","Revealed is the correct past-tense reporting verb."],["___, music can help people express their emotions.","Moreover","Although","Unless","Despite","Moreover","Moreover adds a supporting point."],["A good friend should show ___ and respect.","empathy","deadline","rhythm","vacancy","empathy","Empathy means understanding and sharing another person's feelings."]]
  };
  const gs=grammarSets[grade];
  gs.forEach((g,i)=>pool.easy.push(make(`g${grade}-gr${i}`,"easy",g[0],[g[1],g[2],g[3],g[4]],g[5],g[6])));
  // Contextual reading questions, calibrated by selected mode.
  const readingByGrade={
   5:[["Where does the science club meet?","In the science laboratory","In the library","In the gym","In the canteen","In the science laboratory","The passage says the club meets in the science laboratory."],["What must students wear during experiments?","Safety glasses","School jackets","Sports shoes","Uniform badges","Safety glasses","The text explicitly mentions safety glasses."],["Why must students not eat or drink in the laboratory?","To follow laboratory safety rules","Because the club meets on Friday","Because there is no canteen","To prepare for a dance","To follow laboratory safety rules","The rules are intended to keep students safe."]],
   6:[["How often does the student council meet?","Once a month","Every day","Every Friday","Twice a week","Once a month","The passage says it meets once a month."],["Who checks the students' classroom duties?","The class teacher","The principal","The school nurse","The student council president","The class teacher","The class teacher checks their work."],["What do students prepare before national celebrations?","Speeches, music and performances","Only written exams","Science experiments","A weekly timetable","Speeches, music and performances","These activities are listed in the final sentence."]],
   7:[["How often does Mia play volleyball?","Three times a week","Every day","Once a month","At weekends only","Three times a week","The passage states that she plays three times a week."],["Why does Olivia prefer swimming?","It helps her relax.","It is more expensive.","Her friend makes her.","It is a team sport.","It helps her relax.","Olivia prefers swimming because it helps her relax."],["What can be inferred about the two friends?","They have different personalities but share healthy habits.","They dislike all sports.","They never spend time together.","They have identical personalities.","They have different personalities but share healthy habits.","They prefer different activities but both value exercise."]],
   8:[["Why can't Jamie attend the party?","Jamie is visiting grandparents with family.","Jamie has a sports competition.","Jamie is organising another party.","Jamie is travelling for school.","Jamie is visiting grandparents with family.","Jamie explains that the family is visiting the grandparents."],["What does Jamie suggest?","Meeting next week","Calling the teacher","Changing the party date","Sending a present tomorrow","Meeting next week","The final line suggests meeting the following week."],["Which tone does Jamie use in the message?","Polite and apologetic","Angry and demanding","Uninterested and rude","Formal and critical","Polite and apologetic","Jamie thanks Alex, apologises and suggests another meeting."]],
   9:[["Where is Lena from?","Poland","Italy","Spain","Germany","Poland","The passage identifies Lena as an exchange student from Poland."],["What does Lena do at weekends?","Visits historical attractions","Works in a hospital","Teaches Italian","Organises sports events","Visits historical attractions","She visits historical attractions at weekends."],["What does Lena believe international events encourage?","Understanding other cultures","Avoiding new friendships","Using fewer languages","Staying at home","Understanding other cultures","She believes these events help young people understand other cultures."]],
   10:[["Which activities are offered outside academic lessons?","Drama, photography and basketball","Only mathematics and science","Driving and cooking","Business and law","Drama, photography and basketball","The passage lists these extracurricular activities."],["What is the purpose of the peer-support programme?","To share study strategies","To replace teachers","To cancel examinations","To organise school trips","To share study strategies","Older students meet younger students to share study strategies."],["What can be inferred about the school's approach?","It values both academic and social development.","It focuses only on examinations.","It discourages student interaction.","It has no extracurricular activities.","It values both academic and social development.","The programme and activities support a balanced education."]],
   11:[["What do successful entrepreneurs often notice?","Problems others overlook","Only large companies","Guaranteed profits","Easy ways to avoid work","Problems others overlook","The opening sentence describes this ability."],["Which challenge is mentioned?","Financial pressure","Too many holidays","Lack of customers in every case","No need for feedback","Financial pressure","Financial pressure is one of the setbacks listed."],["Which quality is most strongly supported by the passage?","Adaptability","Avoiding feedback","Refusing teamwork","Expecting instant success","Adaptability","The text highlights adaptability, persistence and learning from feedback."]],
   12:[["How many students chose pop music?","38","27","20","10","38","The survey states that 38 students selected pop."],["Which genre was the least popular?","Jazz","Classical","Hip-hop","Rock","Jazz","Only five students selected jazz."],["What can be inferred about students' music choices?","They consider different factors, including mood and meaning.","They all prefer the same genre.","They choose music only by price.","They never consider lyrics.","They consider different factors, including mood and meaning.","The passage mentions mood, lyrics and cultural meaning."]]
  };
  readingByGrade[grade].forEach((r,i)=>pool.medium.push(make(`g${grade}-rd${i}`,"medium",r[0],shuffle([r[1],r[2],r[3],r[4]]),r[1],r[5],p.passage)));
  // Further medium contextual vocabulary/application
  const medTemplates=[
   [`Which word best completes the sentence? "Students should show ___ to people with different opinions."`,["respect","rhythm","vacancy","ingredient"],"respect","Respect is the appropriate word when talking about different opinions."],
   [`Choose the best meaning of the target expression: "${p.vocab[6][0]}".`,[p.vocab[6][0],p.vocab[2][0],p.vocab[4][0],p.vocab[8][0]],p.vocab[6][0],`The word "${p.vocab[6][0]}" is used in the context of ${p.topic.toLowerCase()}.`],
   [`Which sentence is most appropriate for the topic "${p.topic}"?`,[`Students should take an active and responsible role.`,`The weather was made of paper.`,`A mountain can read a timetable.`,`Yesterday is a type of furniture.`],"Students should take an active and responsible role.","The first sentence is meaningful and relevant to the topic."]
  ];
  medTemplates.forEach((t,i)=>pool.medium.push(make(`g${grade}-mt${i}`,"medium",t[0],shuffle(t[1]),t[2],t[3])));
  // Hard questions are challenging within each grade's language level.
  // Grade 5 uses simple reading, rules and everyday school situations—not abstract argument terminology.
  const hardTemplates = grade === 5 ? [
   [`Why does Emma wear safety glasses in the science club?`,[`To protect her eyes during experiments.`,`To look like her teacher.`,`Because she is playing a game.`,`Because it is a school uniform rule.`],"To protect her eyes during experiments.","The passage says students must wear safety glasses during experiments.",p.passage],
   [`When can students meet in the science club?`,[`Every Wednesday.`,`Every Monday.`,`Every Friday.`,`Once a month.`],"Every Wednesday.","The passage says the club meets every Wednesday.",p.passage],
   [`Which rule is correct for the science laboratory?`,[`Students mustn't eat or drink there.`,`Students must run in the laboratory.`,`Students can touch every experiment.`,`Students don't need safety glasses.`],"Students mustn't eat or drink there.","The text says students mustn't eat or drink in the laboratory.",p.passage],
   [`Emma enjoys experiments. Which club does she probably like most?`,[`The science club.`,`The music club.`,`The chess club.`,`The football club.`],"The science club.","Emma is a member of the science club because she enjoys doing experiments.",p.passage],
   [`What does the school do on national celebration days?`,[`It organises music and dance performances.`,`It closes all the clubs forever.`,`It gives students science tests.`,`It asks students to stay at home.`],"It organises music and dance performances.","The last sentence says the school organises music and dance performances.",p.passage]
  ] : [
   [`Which statement best expresses the main idea of the text?`,[`The topic involves choices, responsibilities and their effects.`,`The text is only a list of unrelated words.`,`The topic has no connection to daily life.`,`The text explains a single person's holiday.`],"The topic involves choices, responsibilities and their effects.","The passage connects the topic to practical decisions and their consequences.",p.passage],
   [`A student wants to improve in this area. Which action is the most effective?`,[`Set a realistic goal, practise regularly and review progress.`,`Avoid feedback and stop practising.`,`Wait for improvement without taking action.`,`Ignore difficulties and blame other people.`],"Set a realistic goal, practise regularly and review progress.","Consistent practice, clear goals and reflection are effective improvement strategies."],
   [`Which conclusion is best supported by the passage?`,[`A balanced approach and thoughtful decisions can lead to better outcomes.`,`One method is always perfect for everyone.`,`Personal choices never have consequences.`,`There is no reason to learn from experience.`],"A balanced approach and thoughtful decisions can lead to better outcomes.","The passage supports a considered approach rather than an absolute claim."],
   [`Which piece of evidence would best strengthen an argument about "${p.topic}"?`,[`A relevant example or reliable data directly connected to the claim.`,`An unrelated personal detail.`,`A statement that repeats the title only.`,`An unsupported prediction.`],"A relevant example or reliable data directly connected to the claim.","Relevant evidence directly supports the argument and makes it more convincing."],
   [`What is the most reasonable inference from the text?`,[`People may have different needs, so context should guide decisions.`,`Everyone must make exactly the same choice.`,`The topic is unrelated to real situations.`,`A single example proves every possible case.`],"People may have different needs, so context should guide decisions.","The text presents a context in which choices and circumstances matter."]
  ];
  hardTemplates.forEach((t,i)=>pool.hard.push(make(`g${grade}-hd${i}`,"hard",t[0],shuffle(t[1]),t[2],t[3],t[4]||"")));
  // Mode-specific extension: more abstract wording and richer distractors for higher modes.
  if(mode==="hard"){
   if(grade !== 5) pool.hard.push(make(`g${grade}-hdx1`,"hard","Which response demonstrates the strongest critical thinking?",shuffle(["It evaluates evidence, considers alternatives and reaches a justified conclusion.","It accepts the first opinion without checking it.","It repeats a claim without explanation.","It rejects all evidence that challenges an assumption."]),"It evaluates evidence, considers alternatives and reaches a justified conclusion.","Critical thinking requires evaluating evidence and considering alternative explanations."));
   pool.medium.push(make(`g${grade}-mdx1`,"medium","Which linking expression best introduces a contrasting idea?",["However","Furthermore","For example","As a result"],"However","However introduces contrast between two ideas."));
  } else if(mode==="easy"){
   pool.easy.push(make(`g${grade}-ex1`,"easy","Which study habit is generally helpful?",["Practising regularly","Never reviewing","Ignoring instructions","Leaving every task unfinished"],"Practising regularly","Regular practice supports learning."));
  } else {
   pool.medium.push(make(`g${grade}-mdx2`,"medium","Which sentence gives a reason?",["I chose it because it suits my interests.","It is on the table.","The event starts at noon.","She is my classmate."],"I chose it because it suits my interests.","The conjunction because introduces a reason."));
  }
  // Expanded bank: each grade is topped up to 30 easy, 30 medium and 40 hard items.
  // The generated items use grade-specific vocabulary, grammar and curriculum contexts.
  const easyTargets = 30, mediumTargets = 30, hardTargets = 40;
  const vocabItems = p.vocab;
  const usedIds = new Set([...pool.easy,...pool.medium,...pool.hard].map(q=>q.id));
  const addUnique = (level, id, text, opts, correct, explanation, passage="") => {
   if (!usedIds.has(id)) { pool[level].push(make(id,level,text,opts,correct,explanation,passage)); usedIds.add(id); }
  };
  // Easy: vocabulary recognition and short, direct language use.
  vocabItems.forEach((v,i)=>{
   const wrong = shuffle(vocabItems.filter((_,j)=>j!==i)).slice(0,3).map(x=>x[0]);
   addUnique("easy",`g${grade}-ev${i}-en`, `Choose the English word for "${v[1]}".`, shuffle([v[0],...wrong]), v[0], `"${v[1]}" means "${v[0]}".`);
   addUnique("easy",`g${grade}-ev${i}-tr`, `What is the Turkish meaning of "${v[0]}"?`, shuffle([v[1],...vocabItems.filter((_,j)=>j!==i).slice(0,3).map(x=>x[1])]), v[1], `"${v[0]}" means "${v[1]}".`);
   const sentence = grade===5 ? `We go to the ${v[0]} at school.` : grade===6 ? `Students have a ${v[0]} at school.` : grade===7 ? `A good ${v[0]} is important in this context.` : grade===8 ? `Friendship needs ${v[0]}.` : grade===9 ? `The text is about ${v[0]}.` : grade===10 ? `The school discusses ${v[0]}.` : grade===11 ? `The applicant mentions ${v[0]}.` : `The survey discusses ${v[0]}.`;
   addUnique("easy",`g${grade}-ev${i}-ctx`, `Choose the word that completes the sentence: "${sentence}"`, shuffle([v[0],...wrong]), v[0], `The word "${v[0]}" is the target vocabulary item for this unit.`);
  });
  // Grade-specific grammar and functional-language items for the medium tier.
  const grammarExpansion = {
   5:[
    ["Students ___ bring food into the science lab.","mustn't",["must","are","do"],"Mustn't expresses a rule or prohibition."],
    ["___ you play the guitar?","Can",["Are","Do","Have"],"Can asks about ability."],
    ["My school ___ a big library.","has got",["have got","is got","got have"],"Use has got with a singular subject."],
    ["There ___ twenty students in my class.","are",["is","am","be"],"Use are with plural nouns."],
    ["Tom ___ from Spain.","is",["are","am","be"],"Use is with he, she and it."],
    ["We ___ English on Mondays.","have",["has","having","are"],"Use the base verb with we in the simple present."],
    ["You ___ be late for the ceremony.","mustn't",["must","can","are"],"Mustn't expresses something that is not allowed."],
    ["___ is your favourite school club?","What",["Where","Who","When"],"What asks about a thing or choice."],
    ["The students ___ sing very well.","can",["has","is","does"],"Can expresses ability."],
    ["My friends ___ got new uniforms.","have",["has","is","are"],"Use have got with plural subjects."]
   ],
   6:[
    ["Our teachers ___ the homework every day.","check",["checks","checking","is check"],"Use the base form with a plural subject."],
    ["She ___ waters the classroom plants.","often",["yesterday","now","last"],"Often describes frequency."],
    ["You should ___ your duties on time.","complete",["completes","completing","completed"],"Use the base form after should."],
    ["The student council ___ once a month.","meets",["meet","meeting","are meet"],"Use -s with a singular subject in the simple present."],
    ["We ___ attend the school ceremony.","usually",["yesterday","last week","at the moment"],"Usually describes a regular activity."],
    ["He ___ the board after lessons.","cleans",["clean","cleaning","is clean"],"Use -s with he in the simple present."],
    ["Students ___ respect school rules.","should",["shouldn't","does","are"],"Should gives advice or expresses responsibility."],
    ["They ___ prepare the decorations every year.","help",["helps","helping","is help"],"Use the base form with they."],
    ["How often ___ your class have a meeting?","does",["do","is","are"],"Use does with a singular subject in questions."],
    ["I ___ forget my classroom responsibilities.","never",["tomorrow","now","last"],"Never is a frequency adverb." ]
   ],
   7:[
    ["My brother is ___ than me.","taller",["tallest","more tall","the taller"],"Use the comparative form to compare two people."],
    ["This is the ___ player in our team.","fastest",["faster","fast","more fast"],"Use the superlative form for a group."],
    ["She ___ goes swimming; she loves it.","often",["yesterday","tomorrow","now"],"Often describes how frequently an activity happens."],
    ["A patient person doesn't get angry ___.","easily",["easy","easier","easiest"],"Easily is the adverb form used to describe an action."],
    ["Basketball is ___ than chess for Ali.","more exciting",["most exciting","exciting","the exciting"],"Use more + adjective for this comparative."],
    ["Who is the ___ person in your family?","oldest",["older","old","more old"],"Use the superlative to compare one person with the whole group."],
    ["He plays tennis ___ a week.","twice",["two","second","double"],"Twice means two times."],
    ["My sister is as ___ as her best friend.","friendly",["friendlier","friendliest","more friendly"],"The as ... as structure takes the base adjective."],
    ["They ___ train after school on Tuesdays.","usually",["last","tomorrow","at the moment"],"Usually is used for routines."],
    ["Which adjective describes someone who always tells the truth?","honest",["lazy","rude","careless"],"Honest describes a person who tells the truth."]
   ],
   8:[
    ["Would you like ___ to my birthday party?","to come",["come","coming","came"],"Would you like is followed by to + verb."],
    ["I'm sorry, but I ___ attend the event.","can't",["don't can","amn't","doesn't"],"Can't expresses inability or impossibility."],
    ["Thanks for ___ me.","inviting",["invite","invited","to invite"],"After thank you for, use a noun or -ing form."],
    ["I hope you ___ a great time.","have",["has","having","to have"],"Use the base form with you."],
    ["She is a good friend because she always ___ me.","supports",["support","supporting","is support"],"Use -s with she in the simple present."],
    ["Which is a polite way to refuse an invitation?","I'd love to, but I can't.",["No. Never ask me again.","That's boring.","I don't care."],"This expression refuses politely and gives a reason."],
    ["He ___ plays computer games; almost every evening.","usually",["never","yesterday","tomorrow"],"Usually describes a regular habit."],
    ["Let's ___ at the café on Sunday.","meet",["meeting","meets","met"],"Let's is followed by the base form."],
    ["I am looking forward to ___ you.","seeing",["see","saw","seen"],"Look forward to is followed by a noun or -ing form."],
    ["Which phrase shows an apology?","I am really sorry.",["You are welcome.","Congratulations!","See you soon."],"I am really sorry is an apology."]
   ],
   9:[
    ["Listen! Someone ___ the piano.","is playing",["plays","play","played every day"],"Listen! signals an action happening now."],
    ["My cousin ___ to school by bus every day.","goes",["is going","go","going"],"Every day indicates a routine."],
    ["We ___ a museum last weekend.","visited",["visit","visiting","have visit"],"Last weekend requires the past simple."],
    ["They ___ a new school project next week.","are going to start",["started yesterday","starts every day","starting"],"Be going to expresses a plan."],
    ["You ___ use your phone while driving.","mustn't",["don't have","could","are"],"Mustn't expresses prohibition."],
    ["The students ___ for the exam at the moment.","are studying",["study every day","studied yesterday","studies"],"At the moment signals the present continuous."],
    ["If we recycle more, we ___ less waste.","will produce",["produced yesterday","producing","produces"],"This is a first conditional sentence."],
    ["She ___ in Ankara when she was a child.","lived",["lives","is living","live"],"A finished past period takes the past simple."],
    ["A self-driving car ___ without a human driver.","can travel",["travels yesterday","is travel","can travelling"],"Can is followed by the base verb."],
    ["There isn't ___ sugar left.","much",["many","a few","several"],"Much is used with uncountable nouns."]
   ],
   10:[
    ["If students organise their time, they ___ more productive.","will be",["were yesterday","are being yesterday","has been"],"First conditional: if + present simple, will + verb."],
    ["My mother ___ at this company since 2018.","has worked",["works yesterday","is work","working"],"Since + a starting point commonly takes the present perfect."],
    ["We ___ live in a small flat, but now we have a house.","used to",["use to","are used","using to"],"Used to describes a past habit or state that has changed."],
    ["You ___ respect other people's privacy.","should",["shouldn't","wouldn't","didn't"],"Should expresses advice or obligation."],
    ["The students ___ the project when the bell rang.","were discussing",["discuss","are discuss","have discuss"],"Past continuous describes an ongoing past action."],
    ["If I had more free time, I ___ a new language.","would learn",["will learned","learned tomorrow","am learn"],"Second conditional: if + past, would + base verb."],
    ["The house ___ by an architect last year.","was designed",["designed","is designing","has design"],"Use the passive voice for an action done to the subject."],
    ["She is interested in ___ abroad.","working",["work","to working","worked"],"Interested in is followed by a noun or -ing form."],
    ["The meeting was cancelled ___ the storm.","because of",["although","despite of","however"],"Because of is followed by a noun phrase."],
    ["By the time we arrived, the film ___.","had started",["starts","has start","was start"],"Past perfect describes an earlier past action."]
   ],
   11:[
    ["When she was six, she ___ speak three languages.","could",["can","must","should"],"Could expresses general past ability."],
    ["After several attempts, the team ___ solve the problem.","was able to",["can","could to","is able"],"Was able to can describe a specific successful achievement in the past."],
    ["He applied for the job ___ his limited experience.","despite",["because","although of","therefore"],"Despite is followed by a noun phrase."],
    ["The company is looking for an ___ candidate.","experienced",["experience","experiencing","experiences"],"Experienced is the adjective describing a candidate."],
    ["She decided ___ her own business.","to establish",["establishing","establish","established"],"Decide is followed by the to-infinitive."],
    ["He is good at ___ difficult problems.","solving",["solve","to solve","solved"],"Good at is followed by a noun or -ing form."],
    ["The applicant ___ the interview successfully yesterday.","completed",["completes","has complete","completing"],"Yesterday signals the past simple."],
    ["The manager asked whether I ___ work under pressure.","could",["can","will can","am"],"Could is suitable for reported ability or a polite question."],
    ["A CV should present your skills ___.","clearly",["clear","clarity","clearest"],"An adverb modifies the verb present."],
    ["The start-up failed at first; ___, the founder learned from the experience.","however",["because","for example","similarly"],"However introduces a contrast."]
   ],
   12:[
    ["The respondents said that they ___ music while studying.","often listened to",["often listen","are often listen","will often listened"],"Reported statements usually backshift the tense when the reporting verb is past."],
    ["The survey ___ 100 students from different classes.","included",["including","includes yesterday","was include"],"Included is the past simple form."],
    ["The results suggest ___ pop is the most popular genre.","that",["what","whose","which of"],"That introduces a reported finding or clause."],
    ["The number of respondents ___ increased since last year.","has",["have","are","were"],"The number is singular and takes has."],
    ["Some students prefer lyrics, ___ others focus on rhythm.","whereas",["because of","therefore","despite"],"Whereas contrasts two preferences."],
    ["The evidence is limited; ___, the conclusion should be cautious.","therefore",["nevertheless of","although","whereas"],"Therefore introduces a logical result."],
    ["The writer argues that empathy is essential, ___?","doesn't the writer",["isn't it","does it","isn't the writer"],"The tag question agrees with the present simple verb argues."],
    ["The data ___ collected through an online questionnaire.","were",["was","is being","has"],"Data is treated as plural in formal academic usage."],
    ["The author supports the claim ___ referring to survey results.","by",["with","at","for"],"By + -ing explains the method used."],
    ["The essay considers both sides before reaching a ___.","conclusion",["survey","respondent","rhythm"],"A conclusion follows the discussion and summarises the argument."]
   ]
  };
  (grammarExpansion[grade] || grammarExpansion[9]).forEach((g,i)=>{
   addUnique("medium",`g${grade}-gm${i}`,g[0],shuffle([g[1],...g[2]]),g[1],g[3]);
   addUnique("medium",`g${grade}-gm${i}-context`,`Choose the correct form: ${g[0]}`,shuffle([g[1],...g[2]]),g[1],g[3]);
  });
  // Medium: practical communication and vocabulary-in-context tasks.
  const functional = {
   5:[["Your friend asks to join the art club. What can you say?","Of course! You can join us.",["You mustn't eat here.","I went there yesterday.","It is under the desk."],"This is a suitable response to a request."],["A visitor asks where the library is. What should you say?","It is next to the computer room.",["I am twelve years old.","I like playing tennis.","It is very delicious."],"The answer gives a location."],["Which sentence describes a school rule?","Students must be quiet in the library.",["My brother is tall.","We visited İzmir.","She likes apples."],"Must expresses a rule."]],
   6:[["Your classmate forgot a duty. What is a helpful suggestion?","You should finish it before you go home.",["You must forget it.","I never go to school.","The ceremony is blue."],"Should introduces advice."],["Which sentence describes a regular school routine?","The council meets every month.",["The council met tomorrow.","The council is meet yesterday.","The council meeting last."],"Every month signals a routine."],["What is a suitable way to offer help?","Shall I help you organise the books?",["Why are you late?","I don't like books.","It was a difficult exam."],"Shall I is a polite offer."]],
   7:[["Your friend wins a sports competition. What do you say?","Congratulations! You did a great job.",["I'm sorry to hear that.","Never mind.","I disagree with you."],"Congratulations is appropriate for success."],["Which sentence compares two athletes?","Ece is faster than Mina.",["Ece is fast every day.","Mina plays tennis.","They are athletes."],"Faster than makes a comparison."],["Your teammate feels nervous. What is supportive?","You can do it. We are a team.",["You are always wrong.","Stop practising forever.","I don't care."],"The response offers encouragement."]],
   8:[["You cannot attend a party. Which message is best?","I'm sorry I can't come, but thank you for inviting me.",["I am coming yesterday.","Your party is not important.","Don't send me messages."],"The response politely refuses and thanks the host."],["Your friend invites you to a concert. How can you accept?","That sounds great. I'd love to come.",["I'm afraid I can't.","I never listen to you.","It was last week."],"This is a natural acceptance."],["Which detail should an invitation include?","The date, time and place.",["Only the writer's favourite colour.","A list of unrelated films.","The weather last month."],"An invitation needs practical event details."]],
   9:[["A tourist asks about a local attraction. What information is useful?","Its location and what visitors can see there.",["Your favourite school subject only.","A random phone number.","An unrelated family problem."],"The response gives relevant tourist information."],["Which action supports intercultural understanding?","Learning about other countries and respecting differences.",["Avoiding people from other cultures.","Rejecting every new idea.","Using only stereotypes."],"Respectful contact supports intercultural understanding."],["Your friend asks about a new app. What should you explain first?","What it does and how it can help users.",["The colour of your shoes.","A story from last year.","An unrelated celebration."],"A description should explain the app's function."]],
   10:[["A student feels stressed before exams. Which advice is best?","Make a study plan and take regular breaks.",["Avoid sleeping for several nights.","Leave every task until the last day.","Stop asking for help."],"Planning and breaks are practical stress-management strategies."],["Which sentence describes a household responsibility?","I usually do the washing-up after dinner.",["I am a famous actor.","The train is flying.","My phone is expensive."],"Doing the washing-up is a household task."],["Which detail is relevant in a description of a neighbourhood?","Nearby shops, transport and public facilities.",["A person's favourite song only.","The result of a football match.","A random recipe."],"These details describe the area." ]],
   11:[["Which CV detail is most relevant to a job application?","Relevant experience and qualifications.",["An unrelated childhood story.","A list of favourite films only.","A friend's personal details."],"A CV should focus on relevant skills and experience."],["An interviewer asks about teamwork. Which answer is strongest?","I worked with a team to complete a project before the deadline.",["I don't like working.","Teamwork is a word.","I have no example."],"A specific example supports the claim."],["Which quality helps an entrepreneur respond to setbacks?","Adaptability.",["Avoiding feedback.","Refusing to change.","Ignoring customers."],"Adaptability helps people respond to changing conditions."]],
   12:[["Which survey question is neutral?","Which music genre do you listen to most often?",["Why is pop obviously the best genre?","Don't you agree that jazz is boring?","Why do intelligent people dislike rock?"],"A neutral question does not lead respondents toward an answer."],["Which sentence reports a survey finding objectively?","Thirty-eight per cent of respondents chose pop.",["Everyone knows pop is the best.","Pop is clearly superior.","Only foolish people chose jazz."],"The sentence reports a measurable result without opinion."],["Which quality is most important in a reliable friend?","Trustworthiness supported by consistent actions.",["Popularity without honesty.","Agreement with every opinion.","Avoiding responsibility."],"Trustworthiness is supported by behaviour, not popularity."]]
  };
  (functional[grade] || functional[9]).forEach((q,i)=>addUnique("medium",`g${grade}-fc${i}`,q[0],shuffle([q[1],...q[2]]),q[1],q[3]));
  // Hard: grade-appropriate application, reading inference and decision-making.
  const challenge = {
   5:[
    ["Emma has science club on Wednesday and dance club on Friday. When is she free for another activity?","Monday",["Wednesday","Friday","Every day"],"Wednesday and Friday are already busy, so Monday is available."],
    ["A student wants to borrow a book. Where should the student go?","The library",["The gym","The canteen","The playground"],"A library is the place to borrow books."],
    ["The school concert starts at 10:00. Students must arrive 15 minutes early. What time should they arrive?","9:45",["10:15","10:30","9:00"],"Fifteen minutes before 10:00 is 9:45."],
    ["Tom cannot play football because he has a broken leg. Which activity is safer for him?","Reading in the library",["Running in the playground","Playing football","Doing a race"],"Reading is a safe activity that does not require physical exercise."],
    ["A visitor wants to see students' art projects. Which place is the best choice?","The art exhibition",["The science laboratory","The changing room","The bus stop"],"An art exhibition displays students' art projects."],
    ["The school says: 'You mustn't use your phone during the lesson.' What does this mean?","Phones are not allowed during the lesson.",["Students must buy a phone.","Students can play games.","Students should call their friends."],"Mustn't means something is not allowed."],
    ["Lily likes singing but doesn't like sports. Which club is the best match?","The music club",["The basketball club","The swimming club","The football club"],"The music club matches her interest in singing."],
    ["The celebration is on 29 October. What is the most suitable school activity?","A Republic Day ceremony",["A Halloween party","A summer holiday trip","A birthday party"],"29 October is Republic Day in Türkiye."],
    ["A student is from Italy. What is the student's nationality?","Italian",["Italyish","Italish","Italien"],"The nationality adjective is Italian."],
    ["The library is opposite the canteen. Where is the library?","Across from the canteen",["Inside the canteen","Behind the gym","Under the playground"],"Opposite means across from." ]
   ],
   6:[
    ["The class representative collects ideas before the council meeting. Why?","To present the students' opinions.",["To cancel the meeting.","To choose the school uniform.","To avoid listening to classmates."],"Collecting ideas helps represent the class."],
    ["Mert waters the plants every Friday. He is absent this Friday. What is the best solution?","Ask a classmate to do the duty this week.",["Leave the plants without water forever.","Cancel all classroom duties.","Water the plants next month."],"Sharing responsibilities keeps the routine going."],
    ["The ceremony begins at 11:20 and lasts 40 minutes. When does it finish?","12:00",["11:40","12:20","10:40"],"Forty minutes after 11:20 is 12:00."],
    ["A student council wants to reduce litter. Which suggestion is most useful?","Put recycling bins around the school.",["Close the library.","Cancel all lessons.","Ask students to bring more plastic."],"Recycling bins directly address litter."],
    ["Which action shows respect during a national ceremony?","Listening quietly to the speeches.",["Talking loudly during the anthem.","Leaving rubbish on the floor.","Interrupting every speaker."],"Listening quietly is respectful behaviour."],
    ["The school newsletter is published monthly. How often does it appear?","Once a month",["Every day","Twice a week","Once a year"],"Monthly means once a month."],
    ["A student is responsible for organising books. What should the student do?","Put books in the correct places.",["Clean the windows outside.","Prepare lunch for teachers.","Water the football field."],"Organising books means arranging them."],
    ["The teacher says students should arrive on time. Which action follows the advice?","Getting to school before the lesson starts.",["Coming after the lesson.","Skipping the first class.","Leaving before attendance."],"Arriving before the lesson means being on time."],
    ["A school event needs a speaker, decorations and music. Which student group could coordinate it?","The student council",["The bus company","The local hospital","The sports shop"],"The student council can organise school activities."],
    ["A student has three duties on Friday. Which plan is most sensible?","Make a short list and complete each duty in order.",["Forget all the duties.","Do only the easiest one and leave.","Wait until next Friday."],"Planning helps complete several responsibilities." ]
   ],
   7:[
    ["Mert is taller than Can, but shorter than Efe. Who is the tallest?","Efe",["Mert","Can","They are the same height"],"Efe is taller than Mert, who is taller than Can."],
    ["Ada trains four days a week. Ece trains twice a week. Who trains more often?","Ada",["Ece","Both equally","Neither"],"Four days is more frequent than twice a week."],
    ["A teammate is quiet but always helps others. Which quality describes the teammate?","Thoughtful",["Careless","Selfish","Impatient"],"Helping others is thoughtful behaviour."],
    ["A runner finished in 12 seconds; another finished in 15 seconds. Who was faster?","The runner who finished in 12 seconds.",["The runner who finished in 15 seconds.","Both were equally fast.","There is not enough information."],"A shorter time means a faster result."],
    ["Which sentence gives a fair comparison?","Both players are talented, but Deniz is more experienced.",["Deniz is the best because I said so.","One player is always bad.","Experience and talent are exactly the same."],"The sentence compares two qualities without an unsupported absolute claim."],
    ["A friend often arrives late and forgets promises. Which quality does the friend need to develop?","Reliability",["Creativity","Height","Speed"],"Reliability includes keeping promises and being on time."],
    ["A team loses a match. Which response shows good sportsmanship?","Congratulate the other team and practise for next time.",["Blame one teammate.","Refuse to shake hands.","Stop playing every sport."],"Good sportsmanship includes respect and learning."],
    ["Which activity is best for someone who prefers individual exercise?","Swimming",["A five-player basketball match","A volleyball team match","A group relay race"],"Swimming can be practised individually."],
    ["A student practises daily but feels tired. What is the best advice?","Balance training with rest.",["Never rest.","Train twice as much immediately.","Stop eating and sleeping."],"Rest is part of a healthy training routine."],
    ["Which adverb best completes the sentence: 'She is never late; she ___ arrives on time.'","always",["rarely","hardly","sometimes"],"Always matches the meaning of never being late." ]
   ],
   8:[
    ["You receive an invitation but have a family event on the same day. What should you do?","Thank the sender, apologise and explain that you cannot attend.",["Ignore the invitation.","Accept and never arrive.","Send an angry message."],"A polite refusal includes thanks and a brief reason."],
    ["A friend writes, 'I'm sorry I broke your notebook.' What is the best response?","It's okay. Please be more careful next time.",["I am inviting you tomorrow.","Congratulations on your notebook.","I can't attend the party."],"The response accepts the apology while setting a reasonable expectation."],
    ["An invitation says Saturday, 18:00, at Green Café. What information is missing?","The date of the month",["The day of the week","The time","The place"],"The invitation gives the day, time and venue but not the calendar date."],
    ["Which friend is showing trust?","A friend who keeps a private conversation confidential.",["A friend who shares secrets publicly.","A friend who lies about everything.","A friend who ignores promises."],"Keeping a confidence is an example of trust."],
    ["Jamie cannot attend Alex's party. Which closing is most suitable?","I hope you have a wonderful time. Let's meet soon.",["Your party will be terrible.","I never want to see you.","Do not invite me again."],"The closing is polite and maintains the friendship."],
    ["A teenager spends all night online and feels tired at school. What is the most sensible change?","Set a screen-time limit and keep a regular sleep routine.",["Stop sleeping on weekdays.","Use more devices at night.","Avoid all outdoor activities."],"A balanced routine can improve sleep and daily functioning."],
    ["Which activity is most likely to strengthen a friendship?","Listening and supporting each other.",["Competing over every small issue.","Sharing private messages without permission.","Making promises and breaking them."],"Listening and support are positive friendship behaviours."],
    ["A friend says, 'Would you like to join us for bowling?' Which answer accepts?","That sounds fun. Count me in!",["I'm afraid I can't.","I'm sorry to hear that.","Never mind."],"Count me in expresses acceptance."],
    ["Which sentence is an appropriate apology email opening?","Dear Sam, I'm writing to apologise for missing your event.",["Hey, your event was boring.","I don't care about Saturday.","Why did you invite me?"],"The sentence clearly and politely states the purpose."],
    ["A friend disagrees with your opinion. What is the best response?","I understand your point, although I see it differently.",["You are always wrong.","I will never listen to you.","We cannot be friends now."],"The response respects a different opinion." ]
   ],
   9:[
    ["Lena is from Poland and studies in Rome. Which statement is correct?","She is Polish and studies in Italy.",["She is Italian and studies in Poland.","She is Spanish and studies in Rome.","She is Polish and lives in Germany."],"Poland is her country of origin; Rome is in Italy."],
    ["A visitor has one afternoon in a city. Which plan is most realistic?","Visit two nearby attractions and allow time for transport.",["Visit every attraction in the country.","Travel to another continent between visits.","Ignore opening times and distances."],"A realistic plan considers time and distance."],
    ["A student uses a phone late at night and cannot concentrate in class. What is a reasonable solution?","Set limits on phone use before bedtime.",["Use the phone all night.","Stop attending lessons.","Avoid every face-to-face conversation."],"Limiting late-night use may improve sleep and concentration."],
    ["Which detail best explains a country's culture to visitors?","Traditional food, celebrations and everyday customs.",["Only the number of mobile phones.","An unrelated sports score.","A random shopping receipt."],"These details help visitors understand culture."],
    ["A recipe serves four people, but you are cooking for eight. What should you do with the ingredients?","Double the quantities.",["Use half the quantities.","Remove every ingredient.","Keep all quantities unchanged."],"Eight servings require twice the ingredients of four servings."],
    ["Which transport option is likely to reduce traffic congestion in a city?","A well-organised public transport system.",["More single-person car journeys.","Closing all bus routes.","Building roads only for private cars."],"Public transport can reduce the number of individual cars."],
    ["A self-driving car detects an obstacle. What should its system do?","Slow down or stop to avoid a collision.",["Accelerate towards it.","Ignore the sensor.","Turn off every safety feature."],"A safe autonomous system must respond to obstacles."],
    ["Which sentence expresses a balanced view of technology?","Technology is useful, but users should consider privacy and safety.",["Technology has no disadvantages.","All technology should be banned immediately.","Privacy is never important."],"The sentence recognises both benefits and concerns."],
    ["A student wants to learn about another country reliably. Which source is best?","An up-to-date official tourism or education website.",["An anonymous rumour.","An unrelated advertisement.","A post with no source or date."],"Official and current sources are generally more reliable."],
    ["Which action shows respect for cultural differences?","Ask polite questions and avoid making assumptions.",["Judge everyone by stereotypes.","Mock unfamiliar customs.","Assume every person has identical habits."],"Respect requires curiosity without stereotyping." ]
   ],
   10:[
    ["A student has exams, a club meeting and family duties this week. What is the best strategy?","Prioritise tasks and create a realistic timetable.",["Ignore deadlines.","Do everything at the last minute.","Cancel sleep to finish every task."],"Prioritising and planning support a balanced routine."],
    ["A student feels anxious about a presentation. Which action is most useful?","Practise beforehand and ask for constructive feedback.",["Avoid preparing.","Refuse to speak to anyone.","Assume failure is certain."],"Preparation and feedback can build confidence."],
    ["A family needs more privacy at home. Which feature would help most?","Separate study or personal spaces.",["Removing all doors.","Sharing one desk for every activity.","Playing loud music in every room."],"Separate spaces can provide privacy."],
    ["A job advertisement asks for weekend availability. What should an applicant do?","State honestly whether they can work weekends.",["Hide their availability.","Invent qualifications.","Ignore the requirement."],"Applicants should respond accurately to job requirements."],
    ["Which house is likely to be more suitable for a large family needing space?","A spacious house with several bedrooms.",["A tiny studio flat.","A single room with no storage.","A vehicle with two seats."],"Several bedrooms and more space meet the stated need."],
    ["A neighbourhood has no safe pedestrian crossings near the school. What is the best proposal?","Request marked crossings and traffic-calming measures.",["Encourage students to cross anywhere.","Remove the pavements.","Increase traffic speed."],"The proposal directly addresses pedestrian safety."],
    ["Which sentence describes a past habit that no longer exists?","We used to live near the school, but now we live downtown.",["We are living near school now.","We will live there tomorrow.","We live there every day."],"Used to describes a past state that has changed."],
    ["A student misses a deadline because the instructions were unclear. What should the student do next?","Ask the teacher for clarification and agree on a new plan.",["Blame classmates without checking.","Ignore all future deadlines.","Submit unrelated work."],"Clarification and planning are constructive responses."],
    ["Which activity is extracurricular?","Taking part in the school photography club.",["Attending a required mathematics lesson.","Sitting a compulsory exam.","Completing a classroom attendance check."],"A club is an activity outside the regular academic curriculum."],
    ["A school wants to support younger students. Which programme is most appropriate?","A peer-mentoring programme with older students.",["A programme that prevents students from talking.","More unsupervised exams.","Removing all group activities."],"Peer mentoring supports guidance and social development." ]
   ],
   11:[
    ["A job ad requires fluent English and customer-service experience. Which applicant is the strongest match?","A candidate with fluent English and two years in customer service.",["A candidate with no English and no experience.","A candidate who refuses to work with people.","A candidate with unrelated hobbies only."],"The candidate meets both stated requirements."],
    ["An entrepreneur's first product receives negative feedback. What should the entrepreneur do?","Analyse the feedback and improve the product.",["Ignore every customer.","Stop collecting information.","Claim the product is perfect."],"Feedback can identify areas for improvement."],
    ["Which CV bullet is most effective?","Organised a team project and delivered it two days before the deadline.",["I am a very nice person.","I like many things.","I need a job because I want money."],"The bullet gives a specific action and measurable result."],
    ["A candidate cannot answer a technical question. What is the most professional response?","Admit the limitation and explain how they would find the answer.",["Invent an answer confidently.","Criticise the interviewer.","Leave the interview immediately."],"Honesty and problem-solving are more professional than guessing."],
    ["Which action demonstrates initiative at work?","Identifying a problem and proposing a practical solution.",["Waiting for every small instruction.","Avoiding responsibility.","Hiding mistakes from the team."],"Initiative means acting constructively without waiting to be told."],
    ["A business has rising costs and falling sales. Which first step is most useful?","Review financial data and customer feedback.",["Spend more without analysis.","Ignore the sales figures.","Dismiss all customer comments."],"Evidence helps identify the source of the problem."],
    ["Which paraphrase best preserves the meaning of 'The company expanded rapidly'?","The company grew quickly.",["The company closed immediately.","The company stayed the same size.","The company changed its name."],"Expanded rapidly means grew quickly."],
    ["An applicant has strong qualifications but limited experience. What should the cover letter do?","Connect relevant skills to the employer's needs and show willingness to learn.",["Hide all qualifications.","Discuss unrelated personal matters only.","Make claims that cannot be supported."],"A persuasive letter links evidence of skills to the position."],
    ["Which quality is most useful when a business plan fails?","Resilience and willingness to adapt.",["Refusing to learn.","Blaming every colleague.","Repeating the same plan without review."],"Resilience supports learning and adjustment after setbacks."],
    ["A CV contains an outdated phone number. What is the likely consequence?","The employer may be unable to contact the applicant.",["The applicant automatically gets the job.","The qualifications become invalid.","The interview is guaranteed."],"Contact details need to be accurate and current." ]
   ],
   12:[
    ["A survey includes only members of the school music club. What is the main limitation?","The sample may not represent the whole student population.",["The results are automatically accurate for everyone.","The survey has too many age groups.","The questions must be about sport."],"A sample from one club may be biased."],
    ["A report says 38 of 100 students chose pop. Which percentage is correct?","38%",["3.8%","62%","80%"],"38 out of 100 is 38 per cent."],
    ["Which conclusion is justified by a survey in which pop receives the most votes?","Pop was the most popular choice among the respondents.",["Everyone in the country prefers pop.","Pop is objectively the best genre.","No one listens to other genres."],"The conclusion should be limited to the surveyed respondents."],
    ["Which question is least likely to bias a music survey?","How often do you listen to classical music?",["Why is classical music boring?","Don't you agree pop is better?","Why do people dislike good music?"],"The neutral wording does not suggest a preferred answer."],
    ["An argumentative essay includes a claim but no supporting examples. What is its main weakness?","The reader has little evidence to evaluate the claim.",["The essay has too many sources.","The conclusion is automatically stronger.","The topic becomes more objective."],"Claims need relevant evidence and explanation."],
    ["Which sentence best qualifies an argument?","Although the survey is useful, its small sample limits the conclusion.",["The survey proves everything about everyone.","No evidence is ever useful.","The sample does not matter."],"The sentence recognises both value and limitation."],
    ["A respondent says they choose music according to mood. Which inference is reasonable?","Music preferences may change with a listener's emotional state.",["Every respondent chooses music for the same reason.","Mood has no possible connection to music.","The respondent never listens to lyrics."],"The statement supports a cautious inference about mood and choice."],
    ["Which quality is best supported by a friend who keeps promises and respects privacy?","Trustworthiness",["Popularity","Competitiveness","Wealth"],"Keeping promises and respecting privacy are signs of trust."],
    ["A writer uses three examples from one person's life to make a claim about all teenagers. What is the problem?","The evidence may be too limited to support such a broad generalisation.",["The evidence is always conclusive.","The claim is a statistical fact.","The examples automatically represent all teenagers."],"A small number of personal examples cannot establish a universal claim."],
    ["Which sentence most clearly distinguishes a finding from an opinion?","The survey found that 38 respondents selected pop; this does not prove it is the best genre.",["Pop is the best because it is popular.","Everyone must agree with the survey.","The survey proves personal taste is wrong."],"The sentence separates measurable results from a value judgement." ]
   ]
  };
  (challenge[grade] || challenge[9]).forEach((q,i)=>{
   addUnique("hard",`g${grade}-ch${i}`,q[0],shuffle([q[1],...q[2]]),q[1],q[3],p.passage);
   addUnique("hard",`g${grade}-ch${i}-alt`,`Which option is the best response to this situation? ${q[0]}`,shuffle([q[1],...q[2]]),q[1],q[3]);
   addUnique("hard",`g${grade}-ch${i}-why`,`Why is this the most suitable choice? ${q[0]}`,shuffle([q[1],...q[2]]),q[1],q[3]);
   addUnique("hard",`g${grade}-ch${i}-apply`,`Based on the situation, what should the person do? ${q[0]}`,shuffle([q[1],...q[2]]),q[1],q[3]);
  });
  // Guarantee a minimum bank size while avoiding repeated question IDs.
  const fill = (level,target) => {
   let n=0;
   while (pool[level].length<target && n<200) {
    const v=vocabItems[n%vocabItems.length], distractors=shuffle(vocabItems.filter(x=>x!==v)).slice(0,3).map(x=>x[0]);
    const prompts = level==="easy" ? [
     [`Which English word means "${v[1]}"?`,v[0],`The target word is ${v[0]}.`],
     [`Choose the correct word: "${v[0]}" means ___.`,v[1],`The Turkish meaning is ${v[1]}.`]
    ] : level==="medium" ? [
     [`Which word is most closely connected to ${p.topic.toLowerCase()}?`,v[0],`The word ${v[0]} belongs to this unit's vocabulary.`],
     [`Choose the correct vocabulary item for "${v[1]}".`,v[0],`The correct item is ${v[0]}.`]
    ] : [
     [`Which statement is most relevant to ${p.topic.toLowerCase()}?`,`The students make informed choices and take responsibility.`,`This statement connects to the unit's main context.`]
    ];
    const t=prompts[n%prompts.length], opts=level==="hard"?[t[1],"The topic has no connection to real life.","People should ignore all information.","No decision can make a difference."]:[t[1],...distractors];
    addUnique(level,`g${grade}-${level}-extra${n}`,t[0],shuffle(opts),t[1],t[2]); n++;
   }
  };
  fill("easy",easyTargets); fill("medium",mediumTargets); fill("hard",hardTargets);
  return pool;
 }
 function getExam(grade,mode){
  const pools=buildGrade(grade,mode);
  const chosen=[...shuffle(pools.easy).slice(0,3),...shuffle(pools.medium).slice(0,3),...shuffle(pools.hard).slice(0,4)];
  return shuffle(chosen).map(q=>({...q,options:shuffle(q.options)}));
 }
 function getBankStats(grade,mode="medium") {
  const pools=buildGrade(Number(grade),mode);
  return {easy:pools.easy.length,medium:pools.medium.length,hard:pools.hard.length,total:pools.easy.length+pools.medium.length+pools.hard.length};
 }
 return {profiles,modeNames,getExam,getBankStats};
})();