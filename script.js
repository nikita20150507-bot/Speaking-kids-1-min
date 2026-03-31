document.addEventListener("DOMContentLoaded", () => {
  const topics = [
    // ABOUT ME (10)
    {
      topic: "What is your name and what do you like?",
      support: "your name, favorite things, hobbies, fun activities",
      followup: "1. Say your name<br>2. Say what you like<br>3. Give one example"
    },
    {
      topic: "How old are you and what can you do well?",
      support: "your age, skills, activities, school or hobbies",
      followup: "1. Say your age<br>2. Say what you can do<br>3. Give an example"
    },
    {
      topic: "What do you look like?",
      support: "hair, eyes, height, clothes, colors",
      followup: "1. Describe yourself<br>2. Say 2 or 3 details<br>3. Add clothes"
    },
    {
      topic: "What is your favorite color and why?",
      support: "color, clothes, toys, school things, feelings",
      followup: "1. Say the color<br>2. Say why you like it<br>3. Name something in this color"
    },
    {
      topic: "What are you good at?",
      support: "sports, drawing, singing, games, school subjects",
      followup: "1. Say what you are good at<br>2. Say why<br>3. Give an example"
    },
    {
      topic: "What makes you happy?",
      support: "people, places, food, games, toys, pets",
      followup: "1. Say what makes you happy<br>2. Say why<br>3. Give one example"
    },
    {
      topic: "What do you do every day?",
      support: "morning, school, home, evening, routines",
      followup: "1. Say your routine<br>2. Add 2 activities<br>3. Say your favorite part"
    },
    {
      topic: "What is your favorite thing to wear?",
      support: "T-shirt, dress, shoes, colors, comfort",
      followup: "1. Name it<br>2. Describe it<br>3. Say why you like it"
    },
    {
      topic: "What do you want to be in the future?",
      support: "jobs, helping people, skills, dreams",
      followup: "1. Name the job<br>2. Say why<br>3. Say what you can do there"
    },
    {
      topic: "What is special about you?",
      support: "talent, hobby, personality, favorite thing",
      followup: "1. Say one special thing<br>2. Explain it<br>3. Give an example"
    },

    // FAMILY & FRIENDS (10)
    {
      topic: "Tell me about your family.",
      support: "mother, father, sister, brother, grandparents, home",
      followup: "1. Say who is in your family<br>2. Say something about them<br>3. Say who you spend time with"
    },
    {
      topic: "Who is your best friend?",
      support: "name, age, looks, hobbies, school",
      followup: "1. Say your friend's name<br>2. Describe your friend<br>3. Say why you like your friend"
    },
    {
      topic: "What do you like to do with your family?",
      support: "eat, play, travel, watch, talk, walk",
      followup: "1. Say the activity<br>2. Say when you do it<br>3. Say why you like it"
    },
    {
      topic: "What do you like to do with your friends?",
      support: "games, school, park, toys, talking, sports",
      followup: "1. Say the activity<br>2. Name your friends<br>3. Say why it is fun"
    },
    {
      topic: "Who helps you the most?",
      support: "family, teacher, friend, home, school",
      followup: "1. Say who helps you<br>2. Say how<br>3. Say why it is important"
    },
    {
      topic: "Who makes you laugh?",
      support: "family, friends, jokes, funny moments",
      followup: "1. Say who<br>2. Say why<br>3. Tell one funny example"
    },
    {
      topic: "What do you do at home after school?",
      support: "eat, rest, homework, games, family time",
      followup: "1. Say what you do<br>2. Put it in order<br>3. Say your favorite part"
    },
    {
      topic: "What makes a good friend?",
      support: "kind, funny, helpful, honest, nice",
      followup: "1. Say one good quality<br>2. Say why it is important<br>3. Give an example"
    },
    {
      topic: "How can you help your family?",
      support: "clean, carry, cook, tidy up, be kind",
      followup: "1. Say how you help<br>2. Say when you help<br>3. Say how it feels"
    },
    {
      topic: "What do you like to do on a family day?",
      support: "park, food, games, movie, trip, picnic",
      followup: "1. Say the place or activity<br>2. Say who goes with you<br>3. Say why it is fun"
    },

    // SCHOOL (10)
    {
      topic: "What is your favorite school subject?",
      support: "English, math, art, music, science",
      followup: "1. Name the subject<br>2. Say why you like it<br>3. Say what you do in class"
    },
    {
      topic: "What do you do at school every day?",
      support: "classes, break time, lunch, friends, teachers",
      followup: "1. Say your school day<br>2. Add 2 activities<br>3. Say your favorite part"
    },
    {
      topic: "Who is your favorite teacher?",
      support: "name, subject, personality, class",
      followup: "1. Say the teacher's name<br>2. Say what they teach<br>3. Say why you like them"
    },
    {
      topic: "What is in your school bag?",
      support: "books, pencils, pens, ruler, snacks",
      followup: "1. Name the things<br>2. Say what you use them for<br>3. Say your favorite thing"
    },
    {
      topic: "What do you do at break time?",
      support: "eat, talk, play, run, relax",
      followup: "1. Say what you do<br>2. Say who you are with<br>3. Say why you like it"
    },
    {
      topic: "What is your classroom like?",
      support: "big, small, desks, board, windows, colors",
      followup: "1. Describe the classroom<br>2. Name 2 things in it<br>3. Say what you like"
    },
    {
      topic: "What school rules are important?",
      support: "listen, be kind, be on time, be quiet, help others",
      followup: "1. Say one rule<br>2. Say why it is important<br>3. Give an example"
    },
    {
      topic: "What do you like to learn at school?",
      support: "reading, writing, drawing, numbers, projects",
      followup: "1. Say what you like to learn<br>2. Say why<br>3. Say what you do in class"
    },
    {
      topic: "What makes a fun school day?",
      support: "friends, games, teacher, subject, activities",
      followup: "1. Say one fun thing<br>2. Say why it is fun<br>3. Give an example"
    },
    {
      topic: "What can students do to be kind at school?",
      support: "help, share, smile, include, listen",
      followup: "1. Say one kind action<br>2. Say when to do it<br>3. Give an example"
    },

    // FOOD (10)
    {
      topic: "What is your favorite food?",
      support: "pizza, pasta, rice, soup, fruit, sweets",
      followup: "1. Name the food<br>2. Describe it<br>3. Say why you like it"
    },
    {
      topic: "What do you eat for breakfast?",
      support: "bread, eggs, cereal, fruit, milk",
      followup: "1. Say what you eat<br>2. Say what you drink<br>3. Say your favorite breakfast"
    },
    {
      topic: "What is your favorite fruit?",
      support: "apple, banana, orange, grapes, taste",
      followup: "1. Name the fruit<br>2. Describe it<br>3. Say why you like it"
    },
    {
      topic: "What is your favorite drink?",
      support: "water, juice, milk, tea, smoothie",
      followup: "1. Name the drink<br>2. Say when you drink it<br>3. Say why you like it"
    },
    {
      topic: "What food do you not like?",
      support: "taste, smell, color, texture",
      followup: "1. Name the food<br>2. Say why you do not like it<br>3. Compare it with food you like"
    },
    {
      topic: "What can you cook or make?",
      support: "sandwich, salad, cake, tea, simple food",
      followup: "1. Say what you can make<br>2. Say what you need<br>3. Say if it is easy or hard"
    },
    {
      topic: "What do you like to eat at a party?",
      support: "cake, pizza, fruit, snacks, juice",
      followup: "1. Name the food<br>2. Say why you like it<br>3. Say what else you want at the party"
    },
    {
      topic: "What is healthy food?",
      support: "fruit, vegetables, water, home food",
      followup: "1. Name healthy food<br>2. Say why it is healthy<br>3. Say what you eat"
    },
    {
      topic: "What is your dream lunch?",
      support: "main food, drink, dessert, fruit",
      followup: "1. Say the food<br>2. Add a drink<br>3. Add a dessert"
    },
    {
      topic: "What snack do you like best?",
      support: "cookies, fruit, yogurt, chips, sandwich",
      followup: "1. Name the snack<br>2. Say when you eat it<br>3. Say why you like it"
    },

    // ANIMALS (10)
    {
      topic: "What is your favorite animal?",
      support: "name, color, size, food, home",
      followup: "1. Name the animal<br>2. Describe it<br>3. Say why you like it"
    },
    {
      topic: "Do you have a pet?",
      support: "name, age, color, what it does",
      followup: "1. Say yes or no<br>2. Describe the pet<br>3. Say what it likes"
    },
    {
      topic: "What animal would you like to have?",
      support: "pet, home, size, care, fun",
      followup: "1. Name the animal<br>2. Say why you want it<br>3. Say what you will do with it"
    },
    {
      topic: "What can a dog do?",
      support: "run, jump, bark, play, help",
      followup: "1. Name 2 or 3 actions<br>2. Say what dogs like<br>3. Say if you like dogs"
    },
    {
      topic: "What can a cat do?",
      support: "sleep, climb, jump, play, eat",
      followup: "1. Name 2 or 3 actions<br>2. Say what cats like<br>3. Say if you like cats"
    },
    {
      topic: "What wild animal do you think is amazing?",
      support: "lion, elephant, giraffe, tiger, monkey",
      followup: "1. Name the animal<br>2. Describe it<br>3. Say why it is amazing"
    },
    {
      topic: "Where do animals live?",
      support: "farm, forest, zoo, sea, home",
      followup: "1. Name one animal<br>2. Say where it lives<br>3. Say what it does there"
    },
    {
      topic: "What animal is funny?",
      support: "looks, sounds, actions, face",
      followup: "1. Name the animal<br>2. Say why it is funny<br>3. Describe one funny thing"
    },
    {
      topic: "How can people help animals?",
      support: "food, water, home, care, kindness",
      followup: "1. Say one way to help<br>2. Say why it matters<br>3. Give an example"
    },
    {
      topic: "What animal would you like to see at the zoo?",
      support: "name, size, colors, actions",
      followup: "1. Name the animal<br>2. Describe it<br>3. Say why you want to see it"
    },

    // HOME (10)
    {
      topic: "Tell me about your home.",
      support: "rooms, colors, family, things in your home",
      followup: "1. Name the rooms<br>2. Say what is in one room<br>3. Say your favorite room"
    },
    {
      topic: "What is your favorite room?",
      support: "bedroom, kitchen, living room, bathroom",
      followup: "1. Name the room<br>2. Describe it<br>3. Say why you like it"
    },
    {
      topic: "What is in your bedroom?",
      support: "bed, desk, toys, books, window",
      followup: "1. Name 3 things<br>2. Say where they are<br>3. Say your favorite thing"
    },
    {
      topic: "What do you do at home in the evening?",
      support: "eat, play, do homework, talk, sleep",
      followup: "1. Say your evening routine<br>2. Add 2 activities<br>3. Say your favorite part"
    },
    {
      topic: "What do you help with at home?",
      support: "clean, tidy, carry, wash, put away",
      followup: "1. Say what you do<br>2. Say when you do it<br>3. Say if it is easy or hard"
    },
    {
      topic: "What is your favorite thing at home?",
      support: "toy, book, bed, chair, game",
      followup: "1. Name the thing<br>2. Describe it<br>3. Say why you like it"
    },
    {
      topic: "What is your kitchen like?",
      support: "table, chairs, fridge, food, colors",
      followup: "1. Describe the kitchen<br>2. Name 2 things in it<br>3. Say what you do there"
    },
    {
      topic: "What is your dream bedroom?",
      support: "bed, toys, colors, lights, books",
      followup: "1. Describe the room<br>2. Name 3 things in it<br>3. Say why you want it"
    },
    {
      topic: "What can you do to keep your room tidy?",
      support: "put away toys, make the bed, clean, organize",
      followup: "1. Say one action<br>2. Say when you do it<br>3. Say why it is good"
    },
    {
      topic: "What do you like to do at home on a rainy day?",
      support: "read, draw, watch, build, play",
      followup: "1. Say the activity<br>2. Say who you do it with<br>3. Say why you like it"
    },

    // FREE TIME (10)
    {
      topic: "What do you like to do after school?",
      support: "play, read, draw, watch, talk",
      followup: "1. Say the activity<br>2. Say when you do it<br>3. Say why you like it"
    },
    {
      topic: "What is your favorite game?",
      support: "rules, players, fun, toys, movement",
      followup: "1. Name the game<br>2. Say how to play it<br>3. Say why it is fun"
    },
    {
      topic: "What sport do you like?",
      support: "run, jump, ball, team, practice",
      followup: "1. Name the sport<br>2. Say what you do<br>3. Say why you like it"
    },
    {
      topic: "What do you like to draw or make?",
      support: "animals, people, houses, colors, crafts",
      followup: "1. Say what you make<br>2. Say what you need<br>3. Say why you like it"
    },
    {
      topic: "What do you like to watch?",
      support: "cartoons, videos, movies, favorite characters",
      followup: "1. Say what you watch<br>2. Say who is in it<br>3. Say why you like it"
    },
    {
      topic: "What do you like to read?",
      support: "books, comics, stories, pictures, characters",
      followup: "1. Say what you read<br>2. Say why you like it<br>3. Say your favorite book or story"
    },
    {
      topic: "What is a fun weekend for you?",
      support: "family, park, games, food, rest",
      followup: "1. Say what you do<br>2. Say where you go<br>3. Say why it is fun"
    },
    {
      topic: "What can you do outside?",
      support: "run, ride, play, jump, explore",
      followup: "1. Name 2 or 3 activities<br>2. Say where you do them<br>3. Say which one you like best"
    },
    {
      topic: "What toy or game do you like best?",
      support: "name, color, how to play, why fun",
      followup: "1. Name it<br>2. Describe it<br>3. Say why you like it"
    },
    {
      topic: "What makes free time fun?",
      support: "friends, games, rest, hobbies, family",
      followup: "1. Say one thing<br>2. Say why it is fun<br>3. Give an example"
    },

    // DREAMS & IMAGINATION (10)
    {
      topic: "If you could fly, where would you go?",
      support: "place, sky, city, country, people",
      followup: "1. Say where you go<br>2. Say what you see<br>3. Say why you go there"
    },
    {
      topic: "If you had a magic box, what would be inside?",
      support: "toys, books, food, animals, surprises",
      followup: "1. Name 2 or 3 things<br>2. Describe them<br>3. Say why you chose them"
    },
    {
      topic: "If you could meet any cartoon character, who would it be?",
      support: "name, looks, story, fun, adventure",
      followup: "1. Name the character<br>2. Say why you like them<br>3. Say what you do together"
    },
    {
      topic: "If you had your own island, what would it be like?",
      support: "beach, trees, animals, house, food",
      followup: "1. Describe the island<br>2. Say what is there<br>3. Say why it is special"
    },
    {
      topic: "What would your dream school be like?",
      support: "classrooms, games, teachers, food, fun lessons",
      followup: "1. Describe the school<br>2. Say what students do there<br>3. Say why it is great"
    },
    {
      topic: "If you could have any superpower, what would it be?",
      support: "fly, run fast, turn invisible, help people",
      followup: "1. Name the superpower<br>2. Say what you do with it<br>3. Say why you chose it"
    },
    {
      topic: "If you could go anywhere today, where would you go?",
      support: "zoo, park, beach, mountains, city",
      followup: "1. Name the place<br>2. Say what you do there<br>3. Say who goes with you"
    },
    {
      topic: "What would your dream birthday party be like?",
      support: "cake, friends, games, music, decorations",
      followup: "1. Describe the party<br>2. Say what food is there<br>3. Say what games you play"
    },
    {
      topic: "If your toy could talk, what would it say?",
      support: "hello, play, funny words, feelings, adventure",
      followup: "1. Name the toy<br>2. Say what it says<br>3. Say what happens next"
    },
    {
      topic: "If you could build anything, what would you build?",
      support: "house, tree house, robot, playground, castle",
      followup: "1. Name it<br>2. Describe it<br>3. Say why you build it"
    },

    // SEASONS & HOLIDAYS (10)
    {
      topic: "What is your favorite season?",
      support: "spring, summer, autumn, winter, weather",
      followup: "1. Name the season<br>2. Say what the weather is like<br>3. Say why you like it"
    },
    {
      topic: "What do you like to do in summer?",
      support: "swim, travel, play, eat, relax",
      followup: "1. Say one activity<br>2. Say where you do it<br>3. Say why you like it"
    },
    {
      topic: "What do you like to do in winter?",
      support: "snow, hot drinks, clothes, games, holidays",
      followup: "1. Say one activity<br>2. Say what you wear<br>3. Say why winter is fun"
    },
    {
      topic: "What do you wear on a rainy day?",
      support: "coat, boots, umbrella, hat, warm clothes",
      followup: "1. Name the clothes<br>2. Say why you need them<br>3. Say if you like rainy days"
    },
    {
      topic: "What holiday do you like best?",
      support: "birthday, New Year, Christmas, family holiday",
      followup: "1. Name the holiday<br>2. Say what you do<br>3. Say why you like it"
    },
    {
      topic: "What do you do on your birthday?",
      support: "cake, gifts, family, friends, games",
      followup: "1. Say what you do<br>2. Say who comes<br>3. Say your favorite part"
    },
    {
      topic: "What is a perfect sunny day?",
      support: "weather, place, people, food, games",
      followup: "1. Describe the day<br>2. Say what you do<br>3. Say why it is perfect"
    },
    {
      topic: "What can children do in autumn?",
      support: "leaves, school, clothes, walks, food",
      followup: "1. Name 2 activities<br>2. Say what you wear<br>3. Say what you like about autumn"
    },
    {
      topic: "What do you like about spring?",
      support: "flowers, sun, birds, warm weather, colors",
      followup: "1. Say one thing you like<br>2. Describe it<br>3. Say why spring is nice"
    },
    {
      topic: "What do you want to do on your next holiday?",
      support: "travel, play, rest, family, fun places",
      followup: "1. Say what you want to do<br>2. Say where<br>3. Say why"
    }
  ];

  const starterSets = [
    [
      "I like...",
      "I don't like...",
      "My favorite is...",
      "Because...",
      "I have...",
      "I can..."
    ],
    [
      "I want...",
      "I see...",
      "I think...",
      "It is...",
      "I feel...",
      "I choose..."
    ],
    [
      "This is...",
      "I play...",
      "I go...",
      "I eat...",
      "I love...",
      "It helps me..."
    ],
    [
      "I am...",
      "I have got...",
      "I like it because...",
      "For example...",
      "At home...",
      "At school..."
    ]
  ];

  const timeButtons = document.querySelectorAll(".time-btn");
  const timerDisplay = document.getElementById("timerDisplay");
  const timerStatus = document.getElementById("timerStatus");
  const progressBar = document.getElementById("progressBar");

  const startBtn = document.getElementById("startBtn");
  const stopBtn = document.getElementById("stopBtn");
  const resetBtn = document.getElementById("resetBtn");

  const spinBtn = document.getElementById("spinBtn");
  const nextBtn = document.getElementById("nextBtn");

  const topicBadge = document.getElementById("topicBadge");
  const topicText = document.getElementById("topicText");
  const supportText = document.getElementById("supportText");
  const followupText = document.getElementById("followupText");
  const starterList = document.getElementById("starterList");

  let selectedMinutes = 1;
  let totalSeconds = 60;
  let remainingSeconds = 60;
  let timerInterval = null;
  let spinInterval = null;
  let lastTopicIndex = -1;

  const radius = 132;
  const circumference = 2 * Math.PI * radius;

  progressBar.style.strokeDasharray = `${circumference}`;
  progressBar.style.strokeDashoffset = "0";
  topicBadge.textContent = `${topics.length} questions`;

  function formatTime(seconds) {
    const min = Math.floor(seconds / 60).toString().padStart(2, "0");
    const sec = (seconds % 60).toString().padStart(2, "0");
    return `${min}:${sec}`;
  }

  function updateTimerUI() {
    timerDisplay.textContent = formatTime(remainingSeconds);
    const progress = remainingSeconds / totalSeconds;
    progressBar.style.strokeDashoffset = `${circumference * (1 - progress)}`;
    timerStatus.textContent = `Selected time: ${selectedMinutes} minute${selectedMinutes > 1 ? "s" : ""}`;
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function startTimer() {
    if (timerInterval) return;

    if (remainingSeconds <= 0) {
      remainingSeconds = totalSeconds;
      updateTimerUI();
    }

    timerInterval = setInterval(() => {
      remainingSeconds -= 1;

      if (remainingSeconds <= 0) {
        remainingSeconds = 0;
        updateTimerUI();
        stopTimer();
        timerStatus.textContent = "Time is up. Great job.";
        return;
      }

      updateTimerUI();
    }, 1000);
  }

  function resetTimer() {
    stopTimer();
    remainingSeconds = totalSeconds;
    updateTimerUI();
  }

  function setMinutes(minutes) {
    selectedMinutes = minutes;
    totalSeconds = minutes * 60;
    remainingSeconds = totalSeconds;
    stopTimer();

    timeButtons.forEach((btn) => btn.classList.remove("active"));
    const activeBtn = document.querySelector(`.time-btn[data-minutes="${minutes}"]`);
    if (activeBtn) activeBtn.classList.add("active");

    updateTimerUI();
  }

  function randomIndex(max) {
    return Math.floor(Math.random() * max);
  }

  function getNewTopic() {
    let index;
    do {
      index = randomIndex(topics.length);
    } while (index === lastTopicIndex && topics.length > 1);

    lastTopicIndex = index;
    return topics[index];
  }

  function renderStarterSet() {
    const set = starterSets[randomIndex(starterSets.length)];
    starterList.innerHTML = "";

    set.forEach((starter) => {
      const chip = document.createElement("span");
      chip.className = "starter-chip";
      chip.textContent = starter;
      starterList.appendChild(chip);
    });
  }

  function showTopic(topicObj) {
    topicText.textContent = topicObj.topic;
    supportText.textContent = topicObj.support;
    followupText.innerHTML = topicObj.followup;
    renderStarterSet();
  }

  function spinTopic() {
    if (spinInterval) return;

    topicText.classList.add("flash");
    supportText.textContent = "easy words, simple ideas, your own examples";
    followupText.innerHTML = "1. Think<br>2. Speak<br>3. Smile";

    let ticks = 0;

    spinInterval = setInterval(() => {
      const quickTopic = topics[randomIndex(topics.length)];
      topicText.textContent = quickTopic.topic;
      ticks += 1;

      if (ticks >= 14) {
        clearInterval(spinInterval);
        spinInterval = null;
        topicText.classList.remove("flash");

        const finalTopic = getNewTopic();
        showTopic(finalTopic);
      }
    }, 85);
  }

  timeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const minutes = Number(btn.dataset.minutes);
      setMinutes(minutes);
    });
  });

  startBtn.addEventListener("click", startTimer);
  stopBtn.addEventListener("click", stopTimer);
  resetBtn.addEventListener("click", resetTimer);

  spinBtn.addEventListener("click", spinTopic);
  nextBtn.addEventListener("click", spinTopic);

  updateTimerUI();
  renderStarterSet();
});