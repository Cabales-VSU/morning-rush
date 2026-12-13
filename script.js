const storyData = {
  slide1: {
    isTitle: true,
    bgImage: "assets/intro/01_Title-Page.png",
    bgNote: "Placeholder: Sunny bedroom morning title art"
  },
  slide2: {
    part: "INTRODUCTION",
    time: "6:00 AM",
    speaker: "NARRATOR",
    bgImage: "assets/intro/02_Intro.jpeg",
    bgNote: "Placeholder: Bedroom at 6:00 AM with alarm ringing",
    text: [
      "It is 6:00 AM. Your alarm starts ringing, and you slowly open your eyes. You have an 8:00 AM class, and you still need to prepare for school.",
      "Every little decision can affect how your morning goes. Will you take your time or rush through everything? Your morning starts now!"
    ],
    choices: [
      { text: "LET'S GO!", next: "slide3" }
    ]
  },
  slide3: {
    part: "PART 1: WAKING UP",
    time: "6:00 AM",
    speaker: "NARRATOR",
    bgImage: "assets/part1/03_Scene1-Waking-Up.jpg",
    bgNote: "Placeholder: Cozy bed with alarm clock on nightstand",
    text: [
      "Your alarm keeps ringing beside your bed. You are still sleepy, and leaving your comfortable blanket feels like the hardest thing to do.",
      "What will you do?"
    ],
    choices: [
      { text: "Snooze for another 10 minutes.", next: "slide4a", flag: "snoozed" },
      { text: "Get up immediately.", next: "slide4b", flag: "gotUpEarly" }
    ]
  },
  slide4a: {
    part: "PART 1: WAKING UP",
    time: "6:10 AM",
    speaker: "NARRATOR",
    bgImage: "assets/part1/04a_Consequence-Snooze.jpeg",
    bgNote: "Placeholder: Clock showing 6:10 AM",
    text: [
      "You turn off your alarm and close your eyes for a few more minutes. It feels good to get extra sleep, but before you know it, it is already 6:10 AM!",
      "You quickly sit up and realize that you have less time to prepare."
    ],
    choices: [
      { text: "CONTINUE", next: "slide5" }
    ]
  },
  slide4b: {
    part: "PART 1: WAKING UP",
    time: "6:02 AM",
    speaker: "NARRATOR",
    bgImage: "assets/part1/04b_Consequence-Get-Up.jpeg",
    bgNote: "Placeholder: Stretching beside the bed",
    text: [
      "You force yourself out of bed. You are still sleepy, but at least you have more time to prepare.",
      "You stretch and look around your room before starting your morning routine."
    ],
    choices: [
      { text: "CONTINUE", next: "slide5" }
    ]
  },
  slide5: {
    part: "PART 2: FIXING THE BED",
    time: "6:15 AM",
    speaker: "NARRATOR",
    bgImage: "assets/part2/05_Scene2-Fixing-The-Bed.jpeg",
    bgNote: "Placeholder: Unmade bed with scattered pillows and blanket",
    text: [
      "You look at your bed and notice that your blanket is scattered and your pillows are everywhere. You still have time to tidy things up before getting ready.",
      "What will you do?"
    ],
    choices: [
      { text: "Fix your bed before leaving.", next: "slide6a", flag: "fixedBed" },
      { text: "Leave it messy and save time.", next: "slide6b", flag: "leftBedMessy" }
    ]
  },
  slide6a: {
    part: "PART 2: FIXING THE BED",
    time: "6:20 AM",
    speaker: "NARRATOR",
    bgImage: "assets/part2/06a_Consequence-Fix-The-Bed.jpeg",
    bgNote: "Placeholder: Neatly made bed",
    text: [
      "You arrange your pillows, fold your blanket, and make your bed neat. It only takes a few minutes, but your room already looks better.",
      "Feeling satisfied, you head downstairs to have breakfast."
    ],
    choices: [
      { text: "HEAD DOWNSTAIRS", next: "slide7" }
    ]
  },
  slide6b: {
    part: "PART 2: FIXING THE BED",
    time: "6:16 AM",
    speaker: "NARRATOR",
    bgImage: "assets/part2/06b_Consequence-Leave-It-Messy.jpeg",
    bgNote: "Placeholder: Walking out of room leaving bed messy",
    text: [
      "You glance at your bed and decide to leave it as it is. You can always fix it when you get home.",
      "You head downstairs, thinking about what to eat before class."
    ],
    choices: [
      { text: "HEAD DOWNSTAIRS", next: "slide7" }
    ]
  },
  slide7: {
    part: "PART 3: BREAKFAST TIME",
    time: "6:25 AM",
    speaker: "NARRATOR",
    bgImage: "assets/part3/07_Scene3-Breakfast-Time.jpg",
    bgNote: "Placeholder: Kitchen table with warm breakfast prepared",
    text: [
      "You reach the kitchen and see that breakfast is already prepared. The food smells delicious, but you are also thinking about the time.",
      "What will you do?"
    ],
    choices: [
      { text: "Eat breakfast before getting ready.", next: "slide8a", flag: "ateBreakfast" },
      { text: "Skip breakfast to save time.", next: "slide8b", flag: "skippedBreakfast" }
    ]
  },
  slide8a: {
    part: "PART 3: BREAKFAST TIME",
    time: "6:38 AM",
    speaker: "NARRATOR",
    bgImage: "assets/part3/08a_Consequence-Eat-Breakfast.jpg",
    bgNote: "Placeholder: Finished breakfast plate and glass of water",
    text: [
      "You decide to enjoy your breakfast. You take a few minutes to eat and drink some water before continuing your morning routine.",
      "Now that you have enough energy, you head back to your room to get ready."
    ],
    choices: [
      { text: "GO TO ROOM", next: "slide9" }
    ]
  },
  slide8b: {
    part: "PART 3: BREAKFAST TIME",
    time: "6:28 AM",
    speaker: "NARRATOR",
    bgImage: "assets/part3/08b_Consequence-Skip-Breakfast.png",
    bgNote: "Placeholder: Empty hallway heading back upstairs",
    text: [
      "You decide to save time and continue preparing for school. You head back to your room to get dressed.",
      "Your stomach is still empty, but you tell yourself that you can eat later."
    ],
    choices: [
      { text: "GO TO ROOM", next: "slide9" }
    ]
  },
  slide9: {
    part: "PART 4: GETTING READY",
    time: "6:40 AM",
    speaker: "NARRATOR",
    bgImage: "assets/part4/09_Scene4-Getting-Ready.png",
    bgNote: "Placeholder: School uniform ready beside mirror",
    text: [
      "You are back in your room. Your school uniform is ready, and you look at yourself in the mirror. You still need to take a bath, fix your hair, and prepare for class.",
      "What will you do?"
    ],
    choices: [
      { text: "Take your time grooming and fixing your appearance.", next: "slide10a", flag: "extraGrooming" },
      { text: "Follow a quick routine and finish getting ready.", next: "slide10b", flag: "quickRoutine" }
    ]
  },
  slide10a: {
    part: "PART 4: GETTING READY",
    time: "6:58 AM",
    speaker: "NARRATOR",
    bgImage: "assets/part4/10a_Consequence-Extra-Grooming.jpg",
    bgNote: "Placeholder: Checking appearance in the mirror",
    text: [
      "You take your time fixing your hair and making sure everything looks neat. You even spend a little extra time in front of the mirror.",
      "You are happy with how you look, but you realize that time is passing quickly."
    ],
    choices: [
      { text: "CONTINUE", next: "slide11" }
    ]
  },
  slide10b: {
    part: "PART 4: GETTING READY",
    time: "6:50 AM",
    speaker: "NARRATOR",
    bgImage: "assets/part4/10b_Consequence-Quick-Routine.jpg",
    bgNote: "Placeholder: Dressed in uniform ready to grab bag",
    text: [
      "You finish taking a bath, put on your uniform, and fix your hair as quickly as possible. You make sure you look presentable without spending too much time.",
      "You still have time to check your things before leaving."
    ],
    choices: [
      { text: "CONTINUE", next: "slide11" }
    ]
  },
  slide11: {
    part: "PART 5: CHECKING YOUR BAG",
    time: "7:00 AM",
    speaker: "NARRATOR",
    bgImage: "assets/part5/11_Scene5-Checking-Your-Bag.jpg",
    bgNote: "Placeholder: School backpack sitting beside study desk",
    text: [
      "You are almost ready to leave. Your bag is beside your desk, but you suddenly wonder if you have packed everything you need for class.",
      "What will you do?"
    ],
    choices: [
      { text: "Check your bag before leaving.", next: "slide12a", flag: "checkedBag" },
      { text: "Trust that everything is already packed.", next: "slide12b", flag: "didNotCheckBag" }
    ]
  },
  slide12a: {
    part: "PART 5: CHECKING YOUR BAG",
    time: "7:05 AM",
    speaker: "NARRATOR",
    bgImage: "assets/part5/12a_Consequence-Check-Your-Bag.jpg",
    bgNote: "Placeholder: Open bag showing notebooks, pens, and school ID",
    text: [
      "You open your bag and check your notebooks, pens, and school ID. Luckily, everything is there!",
      "You zip your bag and prepare to leave. Just as you are about to step outside, you notice that the sky looks unusually cloudy."
    ],
    choices: [
      { text: "STEP OUTSIDE", next: "slide13" }
    ]
  },
  slide12b: {
    part: "PART 5: CHECKING YOUR BAG",
    time: "7:01 AM",
    speaker: "NARRATOR",
    bgImage: "assets/part5/12b_Consequence-Dont-Check.jpeg",
    bgNote: "Placeholder: Grabbing zipped backpack by the desk",
    text: [
      "You trust yourself and assume everything is already packed. You grab your bag and prepare to leave.",
      "Just as you are about to step outside, you notice that the sky looks unusually cloudy."
    ],
    choices: [
      { text: "STEP OUTSIDE", next: "slide13" }
    ]
  },
  slide13: {
    part: "PART 6: THE WEATHER",
    time: "7:10 AM",
    speaker: "NARRATOR",
    bgImage: "assets/part6/13_Scene6-The-Weather.jpeg",
    bgNote: "Placeholder: Front door with umbrella stand and cloudy sky outside",
    text: [
      "Dark clouds are starting to cover the sky. It looks like it might rain, but you are not sure if it will happen. You look at your umbrella near the door.",
      "What will you do?"
    ],
    choices: [
      { text: "Bring your umbrella just in case.", next: "slide14a", flag: "broughtUmbrella" },
      { text: "Leave it behind because it might not rain.", next: "slide14b", flag: "leftUmbrella" }
    ]
  },
  slide14a: {
    part: "PART 6: THE WEATHER",
    time: "7:12 AM",
    speaker: "NARRATOR",
    bgImage: "assets/part6/14a_Consequence-Bring-Umbrella.jpeg",
    bgNote: "Placeholder: Locking front door with umbrella tucked in bag",
    text: [
      "You decide not to take any chances. You grab your umbrella and place it inside your bag.",
      "Even if it rains, you know you are prepared. You lock the door and walk toward the road."
    ],
    choices: [
      { text: "WALK TO ROAD", next: "slide15" }
    ]
  },
  slide14b: {
    part: "PART 6: THE WEATHER",
    time: "7:12 AM",
    speaker: "NARRATOR",
    bgImage: "assets/part6/14b_Consequence-Leave-Umbrella.jpeg",
    bgNote: "Placeholder: Leaving umbrella behind near the door",
    text: [
      "You look at the sky one more time and decide that bringing an umbrella is unnecessary. You leave it behind and lock the door.",
      "Hopefully, the weather stays clear. You walk toward the road and look for transportation."
    ],
    choices: [
      { text: "WALK TO ROAD", next: "slide15" }
    ]
  },
  slide15: {
    part: "PART 7: CHOOSING YOUR RIDE",
    time: "7:20 AM",
    speaker: "NARRATOR",
    bgImage: "assets/part7/15_Scene7-Choosing-Your-Ride.jpeg",
    bgNote: "Placeholder: Busy morning roadside with bus and motorcycle",
    text: [
      "You finally reach the road. You check the time and realize that you need to hurry because your class starts at 8:00 AM. You see a bus approaching, but a motorcycle is also available nearby.",
      "What will you choose?"
    ],
    choices: [
      { text: "Take the cheaper bus and save money.", next: "slide16a", flag: "tookBus" },
      { text: "Ride a motorcycle to get there faster.", next: "slide16b", flag: "tookMotorcycle" }
    ]
  },
  slide16a: {
    part: "PART 7: CHOOSING YOUR RIDE",
    time: "7:35 AM",
    speaker: "NARRATOR",
    bgImage: "assets/part7/16a_Consequence-Took-Bus.jpeg",
    bgNote: "Placeholder: Inside a commuter bus looking at watch in traffic",
    text: [
      "You choose the bus because you want to save money. You wait for a few minutes before finding a seat.",
      "The ride is affordable, but the traffic makes you a little nervous. You keep checking the time, hoping to arrive before class starts."
    ],
    choices: [
      { text: "CONTINUE", next: "slide17" }
    ]
  },
  slide16b: {
    part: "PART 7: CHOOSING YOUR RIDE",
    time: "7:30 AM",
    speaker: "NARRATOR",
    bgImage: "assets/part7/16b_Consequence-Took-Motorcycle.jpeg",
    bgNote: "Placeholder: Arriving quickly at school gate via motorcycle",
    text: [
      "You decide that getting to school on time is more important than saving money. You take the motorcycle and arrive much faster.",
      "You feel relieved because you still have time before class starts, although you spent more than you planned."
    ],
    choices: [
      { text: "CONTINUE", next: "slide17" }
    ]
  },
  slide17: {
    part: "YOUR MORNING, YOUR ENDING!",
    time: "7:40 AM",
    speaker: "NARRATOR",
    bgImage: "assets/endings/17_Your-Morning-Your-Ending.jpeg",
    bgNote: "Placeholder: VSU main gate morning arrival",
    text: [
      "You have finally made it through your morning!",
      "Every decision you made had a consequence. Some choices helped you prepare better, while others made your morning a little more challenging."
    ],
    choices: [
      { text: "SEE YOUR ENDING", next: "CALCULATE_ENDING" }
    ]
  },
  ending1: {
    part: "ENDING: MORNING CHAMPION",
    time: "7:45 AM",
    speaker: "NARRATOR",
    bgImage: "assets/endings/17_Ending1-Morning-Champion.jpeg",
    bgNote: "Placeholder: Smiling student arriving early in classroom",
    text: [
      "You made smart decisions throughout the morning! You managed your time, prepared your things, and made sure you were ready before leaving.",
      "You arrived at school with enough time to spare. Your morning was smooth, and you felt ready to face the day.",
      "Congratulations! You are a Morning Champion!"
    ],
    choices: [
      { text: "CLOSING MESSAGE", next: "slide24" }
    ]
  },
  ending2: {
    part: "ENDING: LAST-MINUTE SPRINTER",
    time: "7:59 AM",
    speaker: "NARRATOR",
    bgImage: "assets/endings/18_Ending2-Last-Minute-Sprinter.jpeg",
    bgNote: "Placeholder: Student sprinting down school corridor at 7:59 AM",
    text: [
      "You spent a little too much time sleeping or getting ready. Before you knew it, the clock was already ticking!",
      "You rushed to school and arrived just in time for class. It was a stressful morning, but at least you made it!",
      "You survived the morning rush!"
    ],
    choices: [
      { text: "CLOSING MESSAGE", next: "slide24" }
    ]
  },
  ending3: {
    part: "ENDING: FORGETFUL STUDENT",
    time: "8:00 AM",
    speaker: "NARRATOR",
    bgImage: "assets/endings/19_Ending3-Forgetful-Student.jpg",
    bgNote: "Placeholder: Searching empty pockets inside backpack at desk",
    text: [
      "You arrived at school feeling confident, until you opened your bag and realized that something was missing.",
      "You forgot to check your things before leaving. Now, you have to borrow a pen or ask a classmate for help.",
      "Next time, double-check your bag before leaving!"
    ],
    choices: [
      { text: "CLOSING MESSAGE", next: "slide24" }
    ]
  },
  ending4: {
    part: "ENDING: UNEXPECTED RAIN VICTIM",
    time: "7:50 AM",
    speaker: "NARRATOR",
    bgImage: "assets/endings/20_Ending4-Rain-Victim.jpeg",
    bgNote: "Placeholder: Heavy rain pouring while waiting under shed",
    text: [
      "You thought the sky would stay clear, but the weather had other plans.",
      "As you walked toward school, rain suddenly started pouring. Without an umbrella, you had no choice but to find shelter and wait for the rain to stop.",
      "Looks like you should have brought that umbrella!"
    ],
    choices: [
      { text: "CLOSING MESSAGE", next: "slide24" }
    ]
  },
  ending5: {
    part: "ENDING: HUNGRY STUDENT",
    time: "8:15 AM",
    speaker: "NARRATOR",
    bgImage: "assets/endings/21_Ending5-Hungry-Student.jpg",
    bgNote: "Placeholder: Student sitting in class daydreaming about food",
    text: [
      "You decided to skip breakfast to save time. At first, everything seemed fine, but as the morning went on, your stomach started growling.",
      "You tried to focus on your class, but all you could think about was food.",
      "Remember, a good morning starts with enough energy!"
    ],
    choices: [
      { text: "CLOSING MESSAGE", next: "slide24" }
    ]
  },
  ending6: {
    part: "ENDING: BUDGET BUSTER",
    time: "7:40 AM",
    speaker: "NARRATOR",
    bgImage: "assets/endings/22_Ending6-Budget-Buster.jpg",
    bgNote: "Placeholder: Looking at an almost empty wallet at school",
    text: [
      "You chose the faster ride to avoid being late. You arrived at school with time to spare, but when you checked your remaining money, you realized that you had spent more than expected.",
      "At least you made it on time, but your wallet might need a little break!",
      "Sometimes, saving time means spending more money!"
    ],
    choices: [
      { text: "CLOSING MESSAGE", next: "slide24" }
    ]
  },
  ending7: {
    part: "ENDING: THE MESSY ROOM REMINDER",
    time: "5:00 PM",
    speaker: "NARRATOR",
    bgImage: "assets/endings/23_Ending7-Messy-Room.jpeg",
    bgNote: "Placeholder: Returning home after school to an unmade bed",
    text: [
      "You decided to leave your bed messy, thinking you could fix it when you got home.",
      "But after a long day at school, you return to your room and find everything exactly as you left it. Your scattered pillows, unfolded blanket, and messy bed are still waiting for you.",
      "You let out a sigh. Looks like you have one more thing to do before you can finally rest!"
    ],
    choices: [
      { text: "CLOSING MESSAGE", next: "slide24" },
    ]
  },
  secretEnding: {
    part: "SECRET ENDING: TOTAL MORNING DISASTER",
    time: "8:30 AM",
    speaker: "NARRATOR",
    bgImage: "assets/endings/24_Ending8-Morning-Disaster.jpg",
    bgNote: "Placeholder: Soaked, starving, broke, and late outside the locked classroom door",
    text: [
      "Oh no! What a mess!",
      "You snoozed your alarm, left your bed messy, skipped breakfast, and spent too much time fixing your appearance. You also forgot to check your school bag, left your umbrella behind, and chose the expensive motorcycle ride."
    ],
    choices: [
      { text: "CONTINUE", next: "secretEnding2" }
    ]
  },
  secretEnding2: {
    part: "SECRET ENDING: TOTAL MORNING DISASTER",
    time: "8:30 AM",
    speaker: "NARRATOR",
    bgImage: "assets/endings/24_Ending8-Morning-Disaster.jpg",
    bgNote: "Placeholder: Soaked, starving, broke, and late outside the locked classroom door",
    text: [
      "And somehow, things just kept getting worse! By the time you arrived at school, you were already exhausted, hungry, and completely unprepared. Your uniform was wet from the rain, some of your school supplies were missing, and you had spent more money than planned.",
      "What a way to start the day! GAME OVER. Better luck tomorrow!"
    ],
    choices: [
      { text: "CLOSING MESSAGE", next: "slide24" },
    ]
  },
  slide24: {
    part: "CLOSING MESSAGE",
    time: "8:00 AM",
    speaker: "NARRATOR",
    bgImage: "assets/endings/24_Closing-Message.jpg",
    bgNote: "Placeholder: Bright morning campus sky",
    text: [
      "And that's how one ordinary school morning turned into a series of choices! Remember, even the smallest decisions can affect how your day goes.",
      "Whether you became a Morning Champion or a Last-Minute Sprinter, every morning is another chance to do better. The next morning is yours to decide!"
    ],
    choices: [
      { text: "START AGAIN", next: "RESET" }
    ]
  }
};

let currentSlide = localStorage.getItem("morning_rush_slide") || "slide1";
let playerChoices = JSON.parse(localStorage.getItem("morning_rush_choices") || "{}");
let unlockedEndings = JSON.parse(localStorage.getItem("morning_rush_endings") || "[]");

const sceneBg = document.getElementById("scene-bg");
const bgPlaceholder = document.getElementById("bg-placeholder");
const bgNote = document.getElementById("bg-note");
const titleScreen = document.getElementById("title-screen");
const startGameBtn = document.getElementById("start-game-btn");
const endingsCounter = document.getElementById("endings-counter");
const gameplayUi = document.getElementById("gameplay-ui");
const scenePill = document.getElementById("scene-pill");
const timePill = document.getElementById("time-pill");
const speakerTag = document.getElementById("speaker-tag");
const dialogueText = document.getElementById("dialogue-text");
const choicesContainer = document.getElementById("choices-container");
const restartBtn = document.getElementById("restart-btn");

function updateEndingsBadge() {
  endingsCounter.textContent = `Endings Discovered: ${unlockedEndings.length} / 8`;
}

function determineEnding() {
  const c = playerChoices;

  // Secret Ending: All 7 worst choices
  if (
    c.snoozed &&
    c.leftBedMessy &&
    c.skippedBreakfast &&
    c.extraGrooming &&
    c.didNotCheckBag &&
    c.leftUmbrella &&
    c.tookMotorcycle
  ) {
    return "secretEnding";
  }

  // Ending 1: All 7 responsible choices
  if (
    c.gotUpEarly &&
    c.fixedBed &&
    c.ateBreakfast &&
    c.quickRoutine &&
    c.checkedBag &&
    c.broughtUmbrella &&
    c.tookBus
  ) {
    return "ending1";
  }

  if (c.leftUmbrella) return "ending4";
  if (c.didNotCheckBag) return "ending3";
  if (c.skippedBreakfast) return "ending5";
  if (c.tookMotorcycle) return "ending6";
  if (c.leftBedMessy) return "ending7";

  return "ending2";
}

function resetGame() {
  playerChoices = {};
  localStorage.removeItem("morning_rush_choices");
  localStorage.removeItem("morning_rush_slide");
  renderSlide("slide1");
}

function renderSlide(slideId) {
  if (slideId === "RESET") {
    resetGame();
    return;
  }

  if (slideId === "CALCULATE_ENDING") {
    slideId = determineEnding();
  }

  const slide = storyData[slideId];
  if (!slide) return;

  currentSlide = slideId;
  localStorage.setItem("morning_rush_slide", slideId);

  // 1. Only count secretEnding once when Part 1 is reached
  const isNewEnding = slideId.startsWith("ending") || slideId === "secretEnding";
  if (isNewEnding && !unlockedEndings.includes(slideId)) {
    unlockedEndings.push(slideId);
    localStorage.setItem("morning_rush_endings", JSON.stringify(unlockedEndings));
  }

  if (slide.bgImage) {
    sceneBg.style.backgroundImage = `url("${encodeURI(slide.bgImage)}")`;
    bgPlaceholder.hidden = true;
  } else {
    sceneBg.style.backgroundImage = "linear-gradient(135deg, #2d352e 0%, #1d221e 100%)";
    bgPlaceholder.hidden = false;
    bgNote.textContent = slide.bgNote || "Scene artwork goes here";
  }

  if (slide.isTitle) {
    updateEndingsBadge();
    titleScreen.hidden = false;
    gameplayUi.hidden = true;
    return;
  }

  titleScreen.hidden = true;
  gameplayUi.hidden = false;

  // 2. Highlight the top-left scene pill in gold for all endings, including secretEnding2
  const isEndingSlide =
    slideId.startsWith("ending") ||
    slideId === "secretEnding" ||
    slideId === "secretEnding2";

  scenePill.textContent = slide.part;
  scenePill.style.color = isEndingSlide ? "#fde68a" : "";
  timePill.textContent = slide.time;
  speakerTag.textContent = slide.speaker;

  dialogueText.innerHTML = "";
  slide.text.forEach((line) => {
    const p = document.createElement("p");
    p.textContent = line;
    dialogueText.appendChild(p);
  });

  choicesContainer.innerHTML = "";
  slide.choices.forEach((choice) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "choice-btn";
    btn.textContent = choice.text;
    btn.addEventListener("click", () => {
      if (choice.flag) {
        playerChoices[choice.flag] = true;
        localStorage.setItem("morning_rush_choices", JSON.stringify(playerChoices));
      }
      renderSlide(choice.next);
    });
    choicesContainer.appendChild(btn);
  });
}

startGameBtn.addEventListener("click", () => {
  playerChoices = {};
  localStorage.removeItem("morning_rush_choices");
  renderSlide("slide2");
});

const creditsModal = document.getElementById("credits-modal");
const creditsBtn = document.getElementById("credits-btn");
const closeCreditsBtn = document.getElementById("close-credits-btn");

creditsBtn.addEventListener("click", () => {
  creditsModal.hidden = false;
});

closeCreditsBtn.addEventListener("click", () => {
  creditsModal.hidden = true;
});

creditsModal.addEventListener("click", (e) => {
  if (e.target === creditsModal) {
    creditsModal.hidden = true;
  }
});

restartBtn.addEventListener("click", resetGame);

const resetEndingsBtn = document.getElementById("reset-endings-btn");

resetEndingsBtn.addEventListener("click", () => {
  unlockedEndings = [];
  localStorage.removeItem("morning_rush_endings");
  updateEndingsBadge();
});

renderSlide(currentSlide);