// Practice session management
let practiceText = "";
let userInput = "";
let currentIndex = 0;
let wordsCompleted = 0;
let charactersTyped = 0;
let mistakes = 0;
let isSessionActive = false;

// New sentence tracking variables
let currentSentenceIndex = 0;
let sentencesCompleted = 0;
let selectedSentences = [];
let totalSentences = 10;

// Text libraries for different practice types
const letterTexts = {
  a: [
    "Apples are amazing and always available at any market.",
    "After an adventure, Anna arrived at the ancient castle.",
    "Amazing animals appear around the African safari park.",
    "All ambitious artists attempt to achieve absolute perfection.",
    "Autumn arrives and all animals adapt to changes.",
    "Always ask about any available alternatives before deciding.",
    "Ancient artifacts are admired by archaeological experts.",
    "Amazing athletes achieve awards through arduous training.",
    "Airplanes accelerate and ascend above the clouds.",
    "Aggressive alligators approach along the Amazon river.",
    "Adventurous astronauts aspire to explore alien planets.",
    "Academic achievements are appreciated by all professors.",
  ],
  b: [
    "Beautiful butterflies bloom in the bright spring garden.",
    "Big brown bears build their home before winter begins.",
    "Brilliant blue birds bring branches to build nests.",
    "Basketball players bounce the ball between their hands.",
    "Brave brave soldiers battle bravely for their country.",
    "Business buildings become busy during morning hours.",
    "Beautiful beaches bring peace and relaxation to visitors.",
    "Bicycles bring balance and build strength in riders.",
    "Bright balloons burst and bounce on the ground.",
    "Busy bees buzz busily between blooming flowers.",
    "Bold boys build bridges between different communities.",
    "Books bring knowledge and broaden our understanding.",
  ],
  c: [
    "Curious cats climb carefully up the cherry tree.",
    "Creative children color pictures with bright crayons.",
    "Cool clouds cover the clear summer sky completely.",
    "Confident cyclists compete in challenging cross country races.",
    "Clever chefs create complex and delicious culinary dishes.",
    "Colorful cars cruise calmly through the busy city.",
    "Careful carpenters construct comfortable wooden cabins.",
    "Cute cubs cuddle close to their caring mothers.",
    "Classical concerts create calm and peaceful atmospheres.",
    "Courageous captains command their crews with confidence.",
    "Comfortable chairs and couches create cozy living spaces.",
    "Charitable communities care for children in need.",
  ],
  d: [
    "Dedicated doctors diagnose diseases and deliver treatments.",
    "Dark clouds drift down and drop rain everywhere.",
    "Determined dancers practice difficult routines every day.",
    "Dangerous dragons defended their treasures in deep caves.",
    "Delicious desserts delight diners at fancy restaurants.",
    "Devoted dogs defend their families during difficult times.",
    "Dynamic drummers demonstrate diverse rhythms during concerts.",
    "Detailed drawings display the artist's incredible talent.",
    "Diverse dolphins dive deeply through the blue ocean.",
    "Dependable delivery drivers distribute packages throughout the day.",
    "Dramatic dramas depict different aspects of human nature.",
    "Determined detectives discover clues during complex investigations.",
  ],
  e: [
    "Energetic elephants enjoy eating enormous amounts of grass.",
    "Excellent engineers evaluate and examine every detail carefully.",
    "Excited explorers embark on epic expeditions everywhere.",
    "Elegant eagles extend their wings and soar effortlessly.",
    "Enthusiastic employees exceed expectations in every project.",
    "Everyone enjoys eating excellent food at elegant restaurants.",
    "Experienced educators encourage every student to excel academically.",
    "Enormous engines enable enormous ships to cross oceans.",
    "Expert electricians examine electrical equipment for safety.",
    "Evening events entertain everyone with exciting performances.",
    "Expensive equipment ensures experiments produce excellent results.",
    "Elderly experts explain everything with exceptional patience.",
  ],
  f: [
    "Friendly foxes frolic freely in the fresh morning air.",
    "Fantastic fireworks fill the sky with colorful displays.",
    "Faithful friends forever support each other through difficulties.",
    "Fresh fruits and vegetables provide flavor and nutrition.",
    "Fascinating fish swim fast through the flowing river.",
    "Fearless firefighters fight fierce flames to save families.",
    "Funny films frequently feature famous actors and actresses.",
    "Fragrant flowers flourish in fertile fields during spring.",
    "Fast falcons fly freely across the wide sky.",
    "Fabulous fashion designers create fashionable clothing for everyone.",
    "Frozen lakes form when freezing temperatures persist for days.",
    "Flexible gymnasts perform fantastic flips with perfect form.",
  ],
  g: [
    "Green grass grows gracefully in the gorgeous garden.",
    "Gentle giants graze quietly in grassy meadows.",
    "Generous grandparents give great gifts to their grandchildren.",
    "Glorious golden sunsets glow gorgeously across the horizon.",
    "Graceful geese gather together and migrate great distances.",
    "Gigantic glaciers gradually melt due to global warming.",
    "Groovy guitarists generate great music during live performances.",
    "Grateful guests gather to celebrate graduation ceremonies.",
    "Great generals guide their armies to glorious victories.",
    "Glossy gems gleam gorgeously in museum display cases.",
    "Giant gorillas gently care for their growing offspring.",
    "Gorgeous gardens grow thanks to gardeners' gentle care.",
  ],
  h: [
    "Happy children hold hands and hop around the playground.",
    "Hungry horses hurry home hoping to find fresh hay.",
    "Honest heroes help humanity through their brave actions.",
    "Heavy rain hits the house and creates harmless puddles.",
    "Huge hawks hunt for prey high above the hills.",
    "Hilarious comedians make audiences laugh with humorous jokes.",
    "Healthy habits help humans live longer and happier lives.",
    "Historical heroes have inspired humanity throughout the centuries.",
    "Homemade cookies smell heavenly when they bake at home.",
    "Hardworking hands harvest crops during the busy season.",
    "Hushed whispers are heard in the hospital hallways.",
    "Humble helpers offer their assistance without expecting rewards.",
  ],
  i: [
    "Intelligent individuals inspire others with their incredible ideas.",
    "Icy conditions make it impossible to drive safely.",
    "Important inventions improve life for millions of people.",
    "Interesting insects inhabit incredible ecosystems around the world.",
    "Identical twins often have similar interests and personalities.",
    "Impressive icebergs drift in the vast Arctic Ocean.",
    "Independent investigators inspect incidents with great care.",
    "Incredible athletes inspire us with their determination.",
    "Imaginative illustrators create images that tell amazing stories.",
    "Industrial innovations increase efficiency in modern factories.",
    "Invisible forces influence our daily lives in many ways.",
    "International immigrants integrate into new communities successfully.",
  ],
  j: [
    "Joyful children jump and play together in the park.",
    "Just judges make fair decisions about justice and law.",
    "Juicy oranges provide joy during the cold winter months.",
    "Jolly jokers tell jokes that make everyone laugh loudly.",
    "Jaguars jump gracefully through the dense jungle vegetation.",
    "Japanese culture includes beautiful traditions and customs.",
    "Jazz musicians jam together and create wonderful musical journeys.",
    "Jewelers craft jewelry that brings joy to many customers.",
    "Journalists investigate and report important news to the public.",
    "Junior athletes join teams and enjoy competitive sports together.",
    "Judges evaluate performances fairly during important competitions.",
    "Jumping dolphins display joy as they play in warm waters.",
  ],
  k: [
    "Kind kindergarten teachers know how to keep children engaged.",
    "Kites keep flying high when the wind stays strong.",
    "Keen kayakers know the best spots for exciting adventures.",
    "Kitchen knives keep their sharpness with proper care.",
    "Knowledgeable kings ruled kingdoms with wisdom and fairness.",
    "Koalas keep calm while they sleep in eucalyptus trees.",
    "Knights kept their kingdoms safe from dangerous enemies.",
    "Kind words can keep friendships strong throughout many years.",
    "Keyboards make it possible to keep digital records accurately.",
    "Kangaroos keep their babies safe in their protective pouches.",
    "Kittens keep themselves busy by playing with colorful toys.",
    "Knowledge keeps growing when people continue learning throughout life.",
  ],
  l: [
    "Lovely little lambs leap through the lush green meadow.",
    "Large lions live and hunt in groups across the savanna.",
    "Loyal friends listen carefully and offer loving support always.",
    "Lightning illuminates the landscape during loud thunderstorms.",
    "Librarians love helping people locate literature and information.",
    "Laughing children learn lessons through play and exploration.",
    "Long lines of cars leave the city during holiday weekends.",
    "Lucky lottery winners live their dreams with newfound wealth.",
    "Local leaders listen to concerns and look for solutions.",
    "Lazy lizards lie in the sun on large rocks.",
    "Loving letters link family members across long distances.",
    "Light lunch meals leave people feeling satisfied but energized.",
  ],
  m: [
    "Magnificent mountains make memorable backdrops for amazing photographs.",
    "Mothers make meals with love for their growing families.",
    "Musicians make melodies that move people emotionally.",
    "Morning mist moves mysteriously across the quiet meadows.",
    "Mighty mice may seem small but move with great purpose.",
    "Modern machines make manufacturing much more efficient than before.",
    "Magical moments make memories that last for many years.",
    "Mailmen deliver messages to millions of homes every day.",
    "Marine mammals migrate thousands of miles through vast oceans.",
    "Motivated students master mathematics through consistent practice.",
    "Moonlight makes nighttime walks more romantic and peaceful.",
    "Medical miracles make it possible to treat many diseases.",
  ],
  n: [
    "Neighborhood children need nurturing environments to grow naturally.",
    "Nocturnal animals navigate through darkness using natural instincts.",
    "Numerous nations negotiate to maintain peace and security.",
    "Nutritious food nourishes our bodies and provides necessary energy.",
    "Newborn babies need nurturing care from their loving parents.",
    "Northern lights create natural displays of incredible beauty.",
    "Newspapers notify people about noteworthy events and news.",
    "Nurses provide necessary care to patients throughout the night.",
    "National parks preserve nature for numerous future generations.",
    "Numbers and mathematics are necessary for countless daily activities.",
    "New neighbors often need time to adapt to different communities.",
    "Notable scientists make new discoveries that advance human knowledge.",
  ],
  o: [
    "Outstanding athletes often overcome obstacles through persistent training.",
    "Ocean waves offer peaceful sounds that calm our minds.",
    "Orange orchards produce delicious fruit for countless families.",
    "Organized offices operate more efficiently than cluttered workspaces.",
    "Optimistic people often find opportunities where others see problems.",
    "Old oak trees offer shade during hot summer afternoons.",
    "Opera singers possess outstanding vocal abilities and dramatic talents.",
    "Outdoor activities offer opportunities for exercise and fresh air.",
    "Ordinary objects often hide extraordinary stories and memories.",
    "Owls observe their surroundings with outstanding night vision.",
    "Original artworks often become valuable over long periods of time.",
    "Organic vegetables offer optimal nutrition without harmful chemicals.",
  ],
  p: [
    "Playful puppies prefer playing with people and other pets.",
    "Professional photographers produce pictures that preserve precious memories.",
    "Peaceful parks provide perfect places for picnics and relaxation.",
    "Purple petunias produce pretty flowers throughout the spring season.",
    "Passionate painters pour their personalities into every artistic piece.",
    "Police officers protect people and maintain public safety daily.",
    "Pilots prepare planes carefully before every passenger flight.",
    "Parents provide protection and support for their precious children.",
    "Polar bears possess powerful paws perfect for swimming and hunting.",
    "Politicians propose policies that presumably benefit their constituents.",
    "Pharmacists prepare prescriptions with precision and professional care.",
    "Positive people inspire others to pursue their personal dreams.",
  ],
  q: [
    "Quiet queens ruled their kingdoms with quality and fairness.",
    "Quick questions require quality answers from qualified experts.",
    "Quail quietly quest for food in the early morning hours.",
    "Quality quilts require quite a lot of patience to complete.",
    "Quarantine measures helped control the spread of contagious diseases.",
    "Quarterbacks quickly make decisions during intense football games.",
    "Quiet libraries provide quality spaces for reading and studying.",
    "Qualified teachers ask thoughtful questions to help students learn.",
    "Quaint cottages offer quiet retreats from busy city life.",
    "Quantum physics requires quite advanced mathematical understanding.",
    "Quiz competitions test quick thinking and quality knowledge.",
    "Quotations from famous people often contain quality wisdom.",
  ],
  r: [
    "Rushing rivers run rapidly through rocky mountain valleys.",
    "Responsible runners remember to rest and recover properly.",
    "Red roses represent romance and love in many cultures.",
    "Reliable refrigerators keep food fresh for extended periods.",
    "Rain refreshes plants and replenishes water supplies naturally.",
    "Resourceful researchers review records to reach accurate conclusions.",
    "Royal families ruled countries through centuries of change.",
    "Rescue workers risk their lives to save people in danger.",
    "Restaurants require recipes that result in delicious meals consistently.",
    "Robins return to northern regions when spring weather arrives.",
    "Reading regularly helps children develop strong language skills.",
    "Remote areas often rely on radio communication for news.",
  ],
  s: [
    "Students study science subjects to satisfy their natural curiosity.",
    "Swimming strongly through salty seas requires stamina and skill.",
    "Successful scientists solve complex problems through systematic research.",
    "Sunflowers stand tall and follow the sun throughout the day.",
    "Small sparrows sing sweetly during the early morning hours.",
    "Skilled surgeons save lives through successful medical operations.",
    "Soccer stars score spectacular goals during exciting championship games.",
    "Sailors safely navigate ships through stormy seas using modern technology.",
    "Spring seasons surprise us with sudden changes in weather patterns.",
    "Strong soldiers serve their countries with sacrifice and dedication.",
    "Smart shoppers search for sales and special discount offers.",
    "Soft snow sparkles silently under the bright winter moonlight.",
  ],
  t: [
    "Talented teachers train students to think critically and creatively.",
    "Tiny turtles travel tremendous distances to reach nesting beaches.",
    "Technology transforms the way people work and communicate today.",
    "Tigers track their prey through thick jungle vegetation silently.",
    "Traditional tales teach important values to countless generations.",
    "Travelers take trips to discover new cultures and traditions.",
    "Traffic typically increases during morning and evening rush hours.",
    "Talented musicians practice techniques to perfect their artistic skills.",
    "Trees provide shelter and food for thousands of animal species.",
    "Trucks transport goods across continents through highway systems.",
    "Thunderstorms create dramatic displays of natural power and beauty.",
    "Trust between people takes time to develop but creates strong bonds.",
  ],
  u: [
    "Understanding others requires patience and genuine listening skills.",
    "Unique individuals use their talents to benefit entire communities.",
    "Underground tunnels connect cities and provide efficient transportation.",
    "Umbrellas protect us from unexpected rain during outdoor activities.",
    "Universities educate students and conduct research in numerous fields.",
    "Unusual animals live in unexplored regions of our planet.",
    "Urban areas usually have more job opportunities than rural regions.",
    "Useful tools help people accomplish tasks more efficiently and safely.",
    "United teams usually achieve better results than individual efforts.",
    "Unfortunate events sometimes lead to unexpected positive outcomes.",
    "Upward trends in education benefit future generations significantly.",
    "Ultimate success requires persistence and unwavering determination.",
  ],
  v: [
    "Vibrant vegetables provide vitamins essential for human health.",
    "Visitors view volcanic landscapes with wonder and amazement.",
    "Valuable artworks are preserved in museums for future visitors.",
    "Violinists practice vigorously to perfect their musical techniques.",
    "Various birds visit gardens to find food and build nests.",
    "Veterinarians care for animals with dedication and professional skill.",
    "Vast valleys stretch between towering mountain ranges beautifully.",
    "Volunteers value opportunities to help others in their communities.",
    "Victory requires vision, preparation, and persistent effort over time.",
    "Vintage cars are valued by collectors and automotive enthusiasts worldwide.",
    "Vocal singers vary their techniques to convey different emotions effectively.",
    "Virtual reality technology creates vivid experiences for users everywhere.",
  ],
  w: [
    "Wise women work with patience and wisdom in all circumstances.",
    "Wild wolves wander through forests while hunting for food.",
    "Warm weather welcomes people outdoors for wonderful activities.",
    "Writers create worlds using nothing but words and imagination.",
    "Workers wear protective equipment when handling dangerous materials safely.",
    "Winter winds whistle through bare trees creating haunting sounds.",
    "Wonderful weddings bring families together in joyful celebration.",
    "Waterfalls create wonderful sounds as water crashes over rocks.",
    "Wealthy individuals sometimes use their resources to help worthy causes.",
    "Winding roads lead travelers through scenic mountain wilderness areas.",
    "Watchful parents worry about their children's safety and wellbeing.",
    "Wrestling requires both physical strength and strategic thinking skills.",
  ],
  x: [
    "Expert explorers examine exotic locations using advanced expedition equipment.",
    "Exercise experts explain exactly how to maximize workout effectiveness safely.",
    "X-ray examinations expose problems that doctors cannot see externally.",
    "Extreme weather conditions exist in many parts of our world.",
    "Excellent examples help explain complex concepts to eager students.",
    "Exotic animals exhibit extraordinary behaviors in their natural habitats.",
    "Experience teaches us exactly what works and what doesn't work.",
    "Executives examine financial reports to make important business decisions.",
    "Extra effort often makes the difference between success and failure.",
    "Exciting expeditions expand our understanding of unexplored territories.",
    "Extension cords extend electrical power to areas without outlets nearby.",
    "Existing technologies are constantly being improved through expert research.",
  ],
  y: [
    "Young people yearn for adventures and new experiences constantly.",
    "Yellow sunflowers yield seeds that provide food for many birds.",
    "Yesterday's technologies seem primitive compared to today's innovations.",
    "Youthful athletes train year-round to compete in championship events.",
    "Yoga practitioners find peace and flexibility through regular practice.",
    "Yelling rarely yields positive results in difficult conversations.",
    "Year after year, seasons change in predictable patterns.",
    "Yachts provide luxurious ways to explore coastal waters and islands.",
    "Yards require regular maintenance to stay beautiful throughout the seasons.",
    "Yummy foods often contain ingredients that are not particularly healthy.",
    "Young trees need years to grow into mature forest giants.",
    "Yawning occurs when people feel tired or see others yawning nearby.",
  ],
  z: [
    "Zebras roam across African plains in large herds for safety.",
    "Zoo animals receive specialized care from dedicated professional staff.",
    "Zero tolerance policies aim to eliminate specific behaviors completely.",
    "Zeal and enthusiasm help people achieve their most ambitious goals.",
    "Zippers make it easy to open and close bags and clothing.",
    "Zigzag patterns appear naturally in lightning bolts during thunderstorms.",
    "Zones divide cities into areas with specific purposes and regulations.",
    "Zoom lenses allow photographers to capture distant subjects clearly.",
    "Zucchini plants produce abundant vegetables throughout the growing season.",
    "Zephyrs are gentle breezes that provide relief during hot weather.",
    "Zenith represents the highest point that something can possibly reach.",
    "Zodiac signs have been used for centuries to predict personality traits.",
  ],
};

const punctuationTexts = [
  "Hello, world! How are you today? I'm fine, thanks.",
  "The quick, brown fox jumps; over the lazy dog!",
  "Can you believe it? Yes, I can! It's amazing.",
  'She said, "Hello there!" and waved her hand.',
  "The book costs $15.99; it's worth every penny.",
  "Items needed: paper, pens, and books (important).",
  "Visit our website: www.example.com for more info.",
  "Question: What time is it? Answer: 3:30 PM sharp.",
  "The recipe calls for: eggs, flour, and milk.",
  "Wow! That's incredible. Really? Yes, absolutely!",
  "Don't forget to bring: snacks, water, and first-aid kit.",
  "The meeting is at 2:30 PM; please arrive on time!",
  'He asked, "Are you ready?" She replied, "Almost done!"',
  "Traffic was heavy (rush hour); we arrived late, unfortunately.",
  "Our goals include: better health, financial stability, and happiness.",
  "The weather forecast says: sunny, warm, and perfect for hiking!",
  "Attention: this area is restricted; authorized personnel only.",
  "The price range is $50-$100; payment options include cash or card.",
  'The sign read: "Caution: Wet Floor" - we walked carefully.',
  "Amazing! The concert was fantastic; the audience loved every minute.",
  "Email address: info@company.com; phone number: (555) 123-4567.",
  "Final exam scores: 85%, 92%, and 78% - congratulations to all!",
];

const capitalTexts = [
  "John Smith visited Paris in January with Mary Johnson.",
  "Microsoft Corporation was founded by Bill Gates in Seattle.",
  "The Amazon River flows through Brazil and Peru.",
  "Shakespeare wrote Romeo and Juliet in London England.",
  "Google headquarters is located in Mountain View California.",
  "The Great Wall of China stretches across Northern China.",
  "Harvard University is located in Cambridge Massachusetts.",
  "The Pacific Ocean is the largest ocean on Earth.",
  "New York City is home to the Statue of Liberty.",
  "Albert Einstein developed the Theory of Relativity in Germany.",
  "Apple Inc. was co-founded by Steve Jobs in Cupertino California.",
  "The Eiffel Tower in Paris France attracts millions of visitors yearly.",
  "President Lincoln delivered the Gettysburg Address in Pennsylvania.",
  "Disney World opened in Orlando Florida in October 1971.",
  "The United Nations headquarters is located in New York City.",
  "Mount Everest sits on the border between Nepal and Tibet.",
  "NASA launched the Apollo 11 mission from Cape Kennedy Florida.",
  "The British Museum in London England houses ancient artifacts worldwide.",
  "Toyota Motor Corporation is headquartered in Tokyo Japan.",
  "The Golden Gate Bridge connects San Francisco to Marin County.",
  "Oxford University in England is one of the oldest universities.",
  "The Nile River flows through Egypt and several African countries.",
];

// Initialize practice session
document.addEventListener("DOMContentLoaded", function () {
  loadPracticeSession();
  setupEventListeners();
});

function setupEventListeners() {
  const practiceInput = document.getElementById("practiceInput");
  const resetBtn = document.getElementById("resetPracticeBtn");
  const newTextBtn = document.getElementById("newTextBtn");

  if (practiceInput) {
    practiceInput.addEventListener("input", handleInput);
    practiceInput.addEventListener("keydown", handleKeyDown);
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", resetPractice);
  }

  if (newTextBtn) {
    newTextBtn.addEventListener("click", generateNewText);
  }
}

function loadPracticeSession() {
  const practiceType = sessionStorage.getItem("practiceType");
  const practiceLetter = sessionStorage.getItem("practiceLetter");

  if (!practiceType) {
    // If no practice type is specified, redirect back to lessons
    window.location.href = "lessons.html";
    return;
  }

  // Set the title based on practice type
  const titleElement = document.getElementById("practiceTitle");
  if (titleElement) {
    switch (practiceType) {
      case "letter":
        titleElement.textContent = `Practice Letter: ${practiceLetter.toUpperCase()}`;
        break;
      case "punctuation":
        titleElement.textContent = "Punctuation Practice";
        break;
      case "capitals":
        titleElement.textContent = "Capital Letters Practice";
        break;
      default:
        titleElement.textContent = "Practice Session";
    }
  }

  // Generate the practice text
  generatePracticeText(practiceType, practiceLetter);
}

function generatePracticeText(type, letter = null) {
  let texts = [];

  switch (type) {
    case "letter":
      if (letter && letterTexts[letter]) {
        // For letter practice, select 10 random sentences
        const availableTexts = [...letterTexts[letter]];
        selectedSentences = [];

        // Shuffle and select 10 sentences (or all if less than 10)
        for (
          let i = 0;
          i < Math.min(totalSentences, availableTexts.length);
          i++
        ) {
          const randomIndex = Math.floor(Math.random() * availableTexts.length);
          selectedSentences.push(availableTexts[randomIndex]);
          availableTexts.splice(randomIndex, 1);
        }

        // Start with the first sentence
        currentSentenceIndex = 0;
        sentencesCompleted = 0;
        practiceText = selectedSentences[currentSentenceIndex];
      } else {
        selectedSentences = ["practice text not found"];
        practiceText = selectedSentences[0];
      }
      break;
    case "punctuation":
      // For punctuation practice, select 10 random sentences
      const availablePunctuationTexts = [...punctuationTexts];
      selectedSentences = [];

      // Shuffle and select 10 sentences (or all if less than 10)
      for (
        let i = 0;
        i < Math.min(totalSentences, availablePunctuationTexts.length);
        i++
      ) {
        const randomIndex = Math.floor(
          Math.random() * availablePunctuationTexts.length
        );
        selectedSentences.push(availablePunctuationTexts[randomIndex]);
        availablePunctuationTexts.splice(randomIndex, 1);
      }

      // Start with the first sentence
      currentSentenceIndex = 0;
      sentencesCompleted = 0;
      practiceText = selectedSentences[currentSentenceIndex];
      break;
    case "capitals":
      // For capitals practice, select 10 random sentences
      const availableCapitalTexts = [...capitalTexts];
      selectedSentences = [];

      // Shuffle and select 10 sentences (or all if less than 10)
      for (
        let i = 0;
        i < Math.min(totalSentences, availableCapitalTexts.length);
        i++
      ) {
        const randomIndex = Math.floor(
          Math.random() * availableCapitalTexts.length
        );
        selectedSentences.push(availableCapitalTexts[randomIndex]);
        availableCapitalTexts.splice(randomIndex, 1);
      }

      // Start with the first sentence
      currentSentenceIndex = 0;
      sentencesCompleted = 0;
      practiceText = selectedSentences[currentSentenceIndex];
      break;
    default:
      selectedSentences = ["Default practice text for typing."];
      practiceText = selectedSentences[0];
  }

  // Display the practice text
  displayPracticeText();
  resetStats();
  updateSentenceProgress();
}

function generateNewText() {
  const practiceType = sessionStorage.getItem("practiceType");
  const practiceLetter = sessionStorage.getItem("practiceLetter");
  generatePracticeText(practiceType, practiceLetter);
  document.getElementById("practiceInput").focus();
}

function nextSentence() {
  const practiceType = sessionStorage.getItem("practiceType");

  if (
    practiceType === "letter" ||
    practiceType === "punctuation" ||
    practiceType === "capitals"
  ) {
    currentSentenceIndex++;
    sentencesCompleted++;

    if (currentSentenceIndex < selectedSentences.length) {
      // Load next sentence
      practiceText = selectedSentences[currentSentenceIndex];
      displayPracticeText();
      resetStats();
      updateSentenceProgress();
    } else {
      // All sentences completed
      completeLesson();
    }
  } else {
    // For other practice types, just generate a new random text
    generateNewText();
  }
}

function updateSentenceProgress() {
  const practiceType = sessionStorage.getItem("practiceType");

  if (practiceType === "letter") {
    const titleElement = document.getElementById("practiceTitle");
    const progressElement = document.getElementById("lessonProgress");
    const progressFill = document.getElementById("progressFill");
    const progressText = document.getElementById("progressText");
    const practiceLetter = sessionStorage.getItem("practiceLetter");

    if (titleElement) {
      titleElement.textContent = `Practice Letter: ${practiceLetter.toUpperCase()}`;
    }

    if (progressElement) {
      progressElement.style.display = "flex";
    }

    if (progressFill && progressText && selectedSentences.length > 0) {
      const progressPercentage =
        ((currentSentenceIndex + 1) / selectedSentences.length) * 100;
      progressFill.style.width = progressPercentage + "%";
      progressText.textContent = `Sentence ${currentSentenceIndex + 1} of ${
        selectedSentences.length
      }`;
    }
  } else if (practiceType === "punctuation") {
    const titleElement = document.getElementById("practiceTitle");
    const progressElement = document.getElementById("lessonProgress");
    const progressFill = document.getElementById("progressFill");
    const progressText = document.getElementById("progressText");

    if (titleElement) {
      titleElement.textContent = "Punctuation Practice";
    }

    if (progressElement) {
      progressElement.style.display = "flex";
    }

    if (progressFill && progressText && selectedSentences.length > 0) {
      const progressPercentage =
        ((currentSentenceIndex + 1) / selectedSentences.length) * 100;
      progressFill.style.width = progressPercentage + "%";
      progressText.textContent = `Sentence ${currentSentenceIndex + 1} of ${
        selectedSentences.length
      }`;
    }
  } else if (practiceType === "capitals") {
    const titleElement = document.getElementById("practiceTitle");
    const progressElement = document.getElementById("lessonProgress");
    const progressFill = document.getElementById("progressFill");
    const progressText = document.getElementById("progressText");

    if (titleElement) {
      titleElement.textContent = "Capital Letters Practice";
    }

    if (progressElement) {
      progressElement.style.display = "flex";
    }

    if (progressFill && progressText && selectedSentences.length > 0) {
      const progressPercentage =
        ((currentSentenceIndex + 1) / selectedSentences.length) * 100;
      progressFill.style.width = progressPercentage + "%";
      progressText.textContent = `Sentence ${currentSentenceIndex + 1} of ${
        selectedSentences.length
      }`;
    }
  } else {
    // Hide progress for other practice types
    const progressElement = document.getElementById("lessonProgress");
    if (progressElement) {
      progressElement.style.display = "none";
    }
  }
}

function displayPracticeText() {
  const textDisplay = document.getElementById("practiceText");
  if (textDisplay && practiceText) {
    textDisplay.innerHTML = "";

    // Split text into characters and create spans for each
    for (let i = 0; i < practiceText.length; i++) {
      const char = practiceText[i];
      const span = document.createElement("span");
      span.textContent = char;
      span.className = "char";
      if (i === 0) span.classList.add("current");
      textDisplay.appendChild(span);
    }
  }
}

function handleInput(event) {
  if (!isSessionActive) {
    isSessionActive = true;
  }

  userInput = event.target.value;
  currentIndex = userInput.length;

  updateDisplay();
  updateStats();

  // Check if practice is complete
  if (userInput.length === practiceText.length) {
    completePractice();
  }
}

function handleKeyDown(event) {
  // Allow backspace and other control keys
  if (
    event.key === "Backspace" ||
    event.key === "Delete" ||
    event.key === "ArrowLeft" ||
    event.key === "ArrowRight" ||
    event.key === "Home" ||
    event.key === "End"
  ) {
    return;
  }
}

function updateDisplay() {
  const textDisplay = document.getElementById("practiceText");
  if (!textDisplay) return;

  const chars = textDisplay.querySelectorAll(".char");

  chars.forEach((char, index) => {
    char.className = "char";

    if (index < userInput.length) {
      if (userInput[index] === practiceText[index]) {
        char.classList.add("correct");
      } else {
        char.classList.add("incorrect");
      }
    } else if (index === userInput.length) {
      char.classList.add("current");
    }
  });
}

function updateStats() {
  charactersTyped = userInput.length;

  // Count mistakes
  mistakes = 0;
  for (let i = 0; i < userInput.length; i++) {
    if (userInput[i] !== practiceText[i]) {
      mistakes++;
    }
  }

  // Calculate accuracy
  const accuracy =
    charactersTyped > 0
      ? Math.round(((charactersTyped - mistakes) / charactersTyped) * 100)
      : 100;

  // Count completed words
  wordsCompleted = userInput.split(" ").length - 1;
  if (userInput.endsWith(" ")) {
    wordsCompleted++;
  }

  // Calculate progress
  const progress = Math.round((userInput.length / practiceText.length) * 100);

  // Update display
  document.getElementById("wordsCompleted").textContent = wordsCompleted;
  document.getElementById("accuracy").textContent = accuracy + "%";
  document.getElementById("progress").textContent = progress + "%";
  document.getElementById("charactersTyped").textContent = charactersTyped;
}

function resetStats() {
  currentIndex = 0;
  userInput = "";
  wordsCompleted = 0;
  charactersTyped = 0;
  mistakes = 0;
  isSessionActive = false;

  // Reset input field
  const practiceInput = document.getElementById("practiceInput");
  if (practiceInput) {
    practiceInput.value = "";
    practiceInput.focus();
  }

  // Reset stats display
  document.getElementById("wordsCompleted").textContent = "0";
  document.getElementById("accuracy").textContent = "100%";
  document.getElementById("progress").textContent = "0%";
  document.getElementById("charactersTyped").textContent = "0";

  // Hide results
  const resultsDiv = document.getElementById("practiceResults");
  if (resultsDiv) {
    resultsDiv.style.display = "none";
  }
}

function resetPractice() {
  resetStats();
  displayPracticeText();
  updateSentenceProgress();
}

function completePractice() {
  isSessionActive = false;

  // Calculate final stats
  const finalAccuracy =
    charactersTyped > 0
      ? Math.round(((charactersTyped - mistakes) / charactersTyped) * 100)
      : 100;
  const finalWords = practiceText.split(" ").length;

  const practiceType = sessionStorage.getItem("practiceType");

  if (
    (practiceType === "letter" ||
      practiceType === "punctuation" ||
      practiceType === "capitals") &&
    currentSentenceIndex + 1 < selectedSentences.length
  ) {
    // More sentences to complete, show "Next Sentence" option
    showSentenceComplete(finalWords, finalAccuracy);
  } else {
    // All sentences completed or other practice types
    showPracticeComplete(finalWords, finalAccuracy);
  }
}

function showSentenceComplete(finalWords, finalAccuracy) {
  // Show sentence completion results
  document.getElementById("finalWords").textContent = finalWords;
  document.getElementById("finalAccuracy").textContent = finalAccuracy + "%";
  document.getElementById("finalCharacters").textContent = charactersTyped;
  document.getElementById("finalMistakes").textContent = mistakes;

  const resultsDiv = document.getElementById("practiceResults");
  const resultsTitle = resultsDiv.querySelector("h3");
  const resultsActions = resultsDiv.querySelector(".results-actions");

  if (resultsTitle) {
    resultsTitle.textContent = `Sentence ${currentSentenceIndex + 1} Complete!`;
  }

  if (resultsActions) {
    resultsActions.innerHTML = `
      <button class="btn primary" onclick="nextSentence()">
        Next Sentence (${currentSentenceIndex + 2}/${selectedSentences.length})
      </button>
      <button class="btn secondary" onclick="resetPractice()">
        Repeat Sentence
      </button>
      <button class="btn secondary" onclick="window.location.href='lessons.html'">
        Back to Lessons
      </button>
    `;
  }

  if (resultsDiv) {
    resultsDiv.style.display = "block";
  }

  // Disable input
  const practiceInput = document.getElementById("practiceInput");
  if (practiceInput) {
    practiceInput.blur();
  }
}

function showPracticeComplete(finalWords, finalAccuracy) {
  // Show final completion results
  document.getElementById("finalWords").textContent = finalWords;
  document.getElementById("finalAccuracy").textContent = finalAccuracy + "%";
  document.getElementById("finalCharacters").textContent = charactersTyped;
  document.getElementById("finalMistakes").textContent = mistakes;

  const resultsDiv = document.getElementById("practiceResults");
  const resultsTitle = resultsDiv.querySelector("h3");
  const resultsActions = resultsDiv.querySelector(".results-actions");

  if (resultsTitle) {
    const practiceType = sessionStorage.getItem("practiceType");
    const practiceLetter = sessionStorage.getItem("practiceLetter");

    if (practiceType === "letter") {
      resultsTitle.textContent = `Letter ${practiceLetter.toUpperCase()} Practice Complete!`;
      // Mark lesson as completed
      markLessonCompleted(practiceLetter);
    } else if (practiceType === "punctuation") {
      resultsTitle.textContent = "Punctuation Practice Complete!";
      // Mark punctuation practice as completed
      markLessonCompleted("punctuation");
    } else if (practiceType === "capitals") {
      resultsTitle.textContent = "Capital Letters Practice Complete!";
      // Mark capitals practice as completed
      markLessonCompleted("capitals");
    } else {
      resultsTitle.textContent = "Practice Complete!";
    }
  }

  if (resultsActions) {
    resultsActions.innerHTML = `
      <button class="btn primary" onclick="resetPractice()">
        Practice Again
      </button>
      <button class="btn secondary" onclick="window.location.href='lessons.html'">
        Back to Lessons
      </button>
    `;
  }

  if (resultsDiv) {
    resultsDiv.style.display = "block";
  }

  // Disable input
  const practiceInput = document.getElementById("practiceInput");
  if (practiceInput) {
    practiceInput.blur();
  }
}

function completeLesson() {
  const practiceType = sessionStorage.getItem("practiceType");
  const practiceLetter = sessionStorage.getItem("practiceLetter");

  if (practiceType === "letter") {
    // Mark lesson as completed
    markLessonCompleted(practiceLetter);
  } else if (practiceType === "punctuation") {
    // Mark punctuation practice as completed
    markLessonCompleted("punctuation");
  } else if (practiceType === "capitals") {
    // Mark capitals practice as completed
    markLessonCompleted("capitals");
  }

  // Calculate final average stats
  const totalWords = selectedSentences.reduce(
    (sum, sentence) => sum + sentence.split(" ").length,
    0
  );
  const avgAccuracy =
    Math.round(((charactersTyped - mistakes) / charactersTyped) * 100) || 100;

  showLessonComplete(totalWords, avgAccuracy);
}

function showLessonComplete(totalWords, avgAccuracy) {
  const resultsDiv = document.getElementById("practiceResults");
  const resultsTitle = resultsDiv.querySelector("h3");
  const resultsGrid = resultsDiv.querySelector(".results-grid");
  const resultsActions = resultsDiv.querySelector(".results-actions");

  const practiceType = sessionStorage.getItem("practiceType");
  const practiceLetter = sessionStorage.getItem("practiceLetter");

  if (resultsTitle) {
    if (practiceType === "letter") {
      resultsTitle.textContent = `🎉 Letter ${practiceLetter.toUpperCase()} Mastered!`;
    } else if (practiceType === "punctuation") {
      resultsTitle.textContent = "🎉 Punctuation Practice Mastered!";
    } else if (practiceType === "capitals") {
      resultsTitle.textContent = "🎉 Capital Letters Mastered!";
    } else {
      resultsTitle.textContent = "🎉 Lesson Complete!";
    }
  }

  if (resultsGrid) {
    resultsGrid.innerHTML = `
      <div class="result-item">
        <span class="result-label">Sentences Completed:</span>
        <span class="result-value">${selectedSentences.length}</span>
      </div>
      <div class="result-item">
        <span class="result-label">Total Words:</span>
        <span class="result-value">${totalWords}</span>
      </div>
      <div class="result-item">
        <span class="result-label">Overall Accuracy:</span>
        <span class="result-value">${avgAccuracy}%</span>
      </div>
      <div class="result-item">
        <span class="result-label">Status:</span>
        <span class="result-value">✅ COMPLETED</span>
      </div>
    `;
  }

  if (resultsActions) {
    resultsActions.innerHTML = `
      <button class="btn primary" onclick="window.location.href='lessons.html'">
        Choose Next Lesson
      </button>
      <button class="btn secondary" onclick="location.reload()">
        Practice This Letter Again
      </button>
    `;
  }

  if (resultsDiv) {
    resultsDiv.style.display = "block";
  }
}

function markLessonCompleted(letter) {
  // Store completed lessons in localStorage
  let completedLessons =
    JSON.parse(localStorage.getItem("completedLessons")) || [];
  if (!completedLessons.includes(letter)) {
    completedLessons.push(letter);
    localStorage.setItem("completedLessons", JSON.stringify(completedLessons));
  }
}
