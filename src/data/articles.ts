export type ContentLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface VocabularyItem {
  word: string;
  partOfSpeech: string;
  meaning: string;
}

export interface ComprehensionQuestion {
  question: string;
  answer: string; // The correct answer or expected concept
}

export type QuestionType = 'multiple_choice' | 'fill_in_blank' | 'matching';

export interface VocabPracticeMultipleChoice {
  type: 'multiple_choice';
  question: string;
  options: string[];
  correctAnswerIndex: number;
}

export interface VocabPracticeFillInBlank {
  type: 'fill_in_blank';
  sentence: string; // use "________" for the blank
  correctWord: string;
}

export interface VocabPracticeMatching {
  type: 'matching';
  pairs: { word: string; meaning: string }[];
}

export type VocabPracticeTask = 
  | VocabPracticeMultipleChoice 
  | VocabPracticeFillInBlank 
  | VocabPracticeMatching;

export interface WritingTask {
  prompt: string;
}

export interface Article {
  id: string;
  title: string;
  level: ContentLevel;
  text: string;
  vocabulary: VocabularyItem[];
  tasks: {
    comprehension: ComprehensionQuestion[];
    vocabularyPractice: VocabPracticeTask[];
    writing: WritingTask[];
  };
}

export const articles: Article[] = [
  {
    id: "1",
    title: "The Great Ocean Cleanup Begins",
    level: "Intermediate",
    text: "Plastic pollution in the ocean is a huge problem. Every year, millions of tons of plastic garbage enter our oceans. This garbage harms sea animals like turtles, dolphins, and fish. But now, there is good news. A group of young scientists has invented a new machine to clean up the water.\n\nThe machine is named 'The Ocean Sweeper.' It floats on the surface of the water and uses solar power to move. As it moves, a large floating net catches plastic bottles, bags, and fishing nets. It works like a giant vacuum cleaner for the sea.\n\nThe scientists tested the machine in the Pacific Ocean for three months. The results were amazing. The Ocean Sweeper collected over ten thousand pounds of plastic! The team is planning to build fifty more machines by next year. They want to place them in the dirtiest parts of the ocean.\n\nHowever, the scientists remind everyone that machines are not the only answer. We all need to use less plastic in our daily lives. Students and adults can help by recycling at home and participating in local beach cleanups. Even small changes, like saying no to plastic straws, make a big difference. Working together, we can make sure our oceans are clean and safe for all marine life for generations to come. In the future, the scientists hope their invention will inspire other young people to care about nature.",
    vocabulary: [
      { word: "Pollution", partOfSpeech: "noun", meaning: "Harmful materials in the environment." },
      { word: "Garbage", partOfSpeech: "noun", meaning: "Things that are thrown away; trash." },
      { word: "Harm", partOfSpeech: "verb", meaning: "To cause damage or injury." },
      { word: "Invent", partOfSpeech: "verb", meaning: "To create something new." },
      { word: "Surface", partOfSpeech: "noun", meaning: "The top layer of something." },
      { word: "Solar power", partOfSpeech: "noun", meaning: "Energy that comes from the sun." },
      { word: "Collect", partOfSpeech: "verb", meaning: "To bring things together in one place." },
      { word: "Inspire", partOfSpeech: "verb", meaning: "To give someone the desire to do something good." }
    ],
    tasks: {
      comprehension: [
        { question: "What is the name of the new machine designed to clean the ocean?", answer: "The Ocean Sweeper" },
        { question: "How does the machine get its power to move around the water?", answer: "Solar power" },
        { question: "What is one small change people can make to help the ocean?", answer: "Saying no to plastic straws, recycling, or beach cleanups." }
      ],
      vocabularyPractice: [
        { type: "fill_in_blank", sentence: "Throwing trash in the park creates terrible ________.", correctWord: "Pollution" },
        { type: "fill_in_blank", sentence: "We need to ________ all the empty bottles and recycle them.", correctWord: "Collect" },
        { type: "fill_in_blank", sentence: "Plastic bags can ________ sea turtles if they eat them.", correctWord: "Harm" },
        { type: "fill_in_blank", sentence: "The students want to ________ a robot that does homework.", correctWord: "Invent" }
      ],
      writing: [
        { prompt: "Do you think the Ocean Sweeper is a good invention? Why or why not? (1-2 sentences)" },
        { prompt: "What are two things you can do every day to protect the environment? (1-2 sentences)" }
      ]
    }
  },
  {
    id: "2",
    title: "Delivery Drones Take to the Sky",
    level: "Intermediate",
    text: "Have you ever waited a long time for a package to arrive? A new technology company is changing the way people receive their mail. Instead of using trucks, they are using flying drones to deliver small packages straight to front doors.\n\nThe company recently started a test program in a small town. When a customer orders something online, a worker places the item inside a small box. The box is attached to a drone. Then, the drone flies high above the traffic and travels directly to the customer's house. Using GPS, the drone finds the exact address and safely drops the package in the yard.\n\nThis new delivery system is very fast. Most people receive their items in less than thirty minutes. The town's residents love getting their library books, medicine, and hot food delivered through the air. Another benefit is the environment. Drones use electricity instead of gas, which means they do not create air pollution like delivery trucks do.\n\nHowever, some people have worries. They say the drones make loud buzzing noises and scare local birds. Others worry about privacy, because some drones have cameras to help them navigate. The company promises to fix these issues by making the drones quieter and removing the cameras. If the test program is successful, drone deliveries might become common in cities all around the world.",
    vocabulary: [
      { word: "Package", partOfSpeech: "noun", meaning: "An object wrapped in paper or put in a box to be sent." },
      { word: "Deliver", partOfSpeech: "verb", meaning: "To take items or letters to people's houses." },
      { word: "Attach", partOfSpeech: "verb", meaning: "To join or connect one thing to another." },
      { word: "Traffic", partOfSpeech: "noun", meaning: "The cars and trucks moving on a street." },
      { word: "Resident", partOfSpeech: "noun", meaning: "A person who lives in a certain place." },
      { word: "Electricity", partOfSpeech: "noun", meaning: "A form of energy used to power machines and lights." },
      { word: "Privacy", partOfSpeech: "noun", meaning: "Being free from other people watching or disturbing you." },
      { word: "Navigate", partOfSpeech: "verb", meaning: "To find the correct direction to travel." }
    ],
    tasks: {
      comprehension: [
        { question: "What is the company using to deliver packages instead of trucks?", answer: "Flying drones" },
        { question: "Name two types of items people in the town ordered for drone delivery.", answer: "Library books, medicine, or hot food" },
        { question: "Why might some people be unhappy about the drone deliveries?", answer: "Loud buzzing noises scaring birds, and privacy concerns due to cameras." }
      ],
      vocabularyPractice: [
        {
          type: "multiple_choice",
          question: "What is the meaning of the word attach?",
          options: ["To run away", "To connect or join", "To break into pieces"],
          correctAnswerIndex: 1
        },
        {
          type: "multiple_choice",
          question: "Which word means 'a person who lives in a certain place'?",
          options: ["Package", "Traffic", "Resident"],
          correctAnswerIndex: 2
        }
      ],
      writing: [
        { prompt: "Would you like a drone to deliver your packages? Why or why not? (1-2 sentences)" },
        { prompt: "What is one problem the drone company needs to fix? (1-2 sentences)" }
      ]
    }
  },
  {
    id: "3",
    title: "Why Sleep is the Best Medicine for Teens",
    level: "Intermediate",
    text: "Doctors have a new message for teenagers: get more sleep! A recent health study shows that many middle and high school students are not resting enough at night. According to doctors, teenagers need between eight and ten hours of sleep every night to stay healthy and focused.\n\nDuring sleep, the human brain is very busy. It organizes memories, solves problems, and prepares for the next day. Sleep also helps the physical body grow and fight off illnesses like the common cold. When students do not get enough sleep, they often feel tired, angry, or sad. It becomes difficult for them to pay attention in class and remember important information for tests.\n\nThere are several reasons why teenagers are staying up late. Many students have too much daily homework and participate in sports after school. However, experts say the biggest problem is technology. Using smartphones, tablets, or computers right before bed tricks the brain into thinking it is still daytime. The bright light makes it hard to fall asleep.\n\nTo improve sleep habits, doctors suggest a new routine. They advise teenagers to turn off all electronic screens one hour before bedtime. Instead of texting friends or watching videos, students can read a book, listen to soft music, or write in a journal. Creating a dark, quiet, and cool bedroom also helps. By making sleep a priority, students will feel happier and perform much better at school.",
    vocabulary: [
      { word: "Recent", partOfSpeech: "adjective", meaning: "Happening a short time ago." },
      { word: "Focus", partOfSpeech: "verb", meaning: "To pay special attention to one thing." },
      { word: "Organize", partOfSpeech: "verb", meaning: "To arrange things in a neat and logical way." },
      { word: "Physical", partOfSpeech: "adjective", meaning: "Relating to the human body." },
      { word: "Illness", partOfSpeech: "noun", meaning: "Sickness or disease." },
      { word: "Habit", partOfSpeech: "noun", meaning: "Something you do regularly without thinking." },
      { word: "Routine", partOfSpeech: "noun", meaning: "The usual order of doing things." },
      { word: "Priority", partOfSpeech: "noun", meaning: "Something that is very important and needs attention first." }
    ],
    tasks: {
      comprehension: [
        { question: "How many hours of sleep do teenagers need every night?", answer: "Between eight and ten hours" },
        { question: "What does the human brain do while a person is sleeping?", answer: "It organizes memories, solves problems, and prepares for the next day." },
        { question: "What is the biggest reason teenagers are staying up too late?", answer: "Technology (smartphones, tablets, computers before bed)." }
      ],
      vocabularyPractice: [
        {
          type: "matching",
          pairs: [
            { word: "Focus", meaning: "To pay special attention" },
            { word: "Illness", meaning: "Sickness or disease" },
            { word: "Habit", meaning: "Something you do regularly" }
          ]
        }
      ],
      writing: [
        { prompt: "How many hours do you usually sleep at night? Do you think it is enough? (1-2 sentences)" },
        { prompt: "What is one thing you can do to fall asleep faster tonight? (1-2 sentences)" }
      ]
    }
  },
  {
    id: "4",
    title: "Schools Try a Four-Day Schedule",
    level: "Intermediate",
    text: "Imagine having a three-day weekend every single week! For some students, this dream is becoming a reality. Several school districts across the country are changing their schedules from a traditional five-day week to a four-day week. This means students only go to classes from Monday to Thursday.\n\nSchool leaders made this change for a few different reasons. First, keeping the school building open is very expensive. By closing on Fridays, schools can save money on electricity, heating, and buses. Second, many teachers feel stressed and exhausted. Taking an extra day off gives teachers more time to grade papers and plan exciting new lessons for their students.\n\nFor the students, the new schedule has been very popular. They use the free Friday to rest, visit the doctor, or spend time with their families. Some older students even use the day to work part-time jobs. Many parents are also happy because they report their children are less tired and more excited to attend school on Mondays.\n\nHowever, the four-day school week is not perfect. Because the week is shorter, the school days must be longer. Monday through Thursday, students have to arrive at school earlier and leave later in the afternoon. Also, some parents have to work on Fridays and struggle to find someone to watch their younger children. School leaders plan to test the schedule for one full year before deciding to keep it forever.",
    vocabulary: [
      { word: "Schedule", partOfSpeech: "noun", meaning: "A plan of things that will be done and the times they will happen." },
      { word: "Traditional", partOfSpeech: "adjective", meaning: "Following ideas or methods that have existed for a long time." },
      { word: "District", partOfSpeech: "noun", meaning: "An area of a city or country." },
      { word: "Expensive", partOfSpeech: "adjective", meaning: "Costing a lot of money." },
      { word: "Exhausted", partOfSpeech: "adjective", meaning: "Very, very tired." },
      { word: "Popular", partOfSpeech: "adjective", meaning: "Liked by many people." },
      { word: "Struggle", partOfSpeech: "verb", meaning: "To try very hard to do something difficult." },
      { word: "Decide", partOfSpeech: "verb", meaning: "To make a choice about something." }
    ],
    tasks: {
      comprehension: [
        { question: "How many days a week do students go to school on the new schedule?", answer: "Four days" },
        { question: "Why does closing the school on Fridays save the district money?", answer: "Saves money on electricity, heating, and buses." },
        { question: "What is one negative problem with having a four-day school week?", answer: "School days must be longer, or parents struggle to find childcare on Fridays." }
      ],
      vocabularyPractice: [
        { type: "fill_in_blank", sentence: "Buying a new sports car is very ________.", correctWord: "Expensive" },
        { type: "fill_in_blank", sentence: "After running five miles, the athlete felt completely ________.", correctWord: "Exhausted" },
        { type: "fill_in_blank", sentence: "Pizza is the most ________ food in the cafeteria.", correctWord: "Popular" },
        { type: "fill_in_blank", sentence: "I need to ________ what shirt to wear to the party.", correctWord: "Decide" }
      ],
      writing: [
        { prompt: "Would you prefer a four-day school week with longer days, or a normal five-day week? Why? (1-2 sentences)" },
        { prompt: "What would you do on Fridays if you had no school? (1-2 sentences)" }
      ]
    }
  },
  {
    id: "5",
    title: "Teenagers Build a Neighborhood Garden",
    level: "Intermediate",
    text: "In the middle of the noisy city, a group of teenagers is growing a quiet, green space. What used to be an empty, dirty parking lot is now a beautiful neighborhood garden. This amazing transformation was completely organized by local high school students.\n\nThe project started last spring when the teenagers noticed their community did not have enough fresh food. They asked the city mayor for permission to use the empty lot. Once they got approval, the hard work began. The students spent their weekends cleaning up the trash, building wooden plant beds, and carrying heavy bags of soil.\n\nNow, the garden is bursting with life. There are rows of bright red tomatoes, crisp green lettuce, and spicy peppers. In the corner, tall sunflowers reach toward the sky. 'We wanted to create a place where families could get healthy food for free,' explained Maria, the student leader of the project. 'It was hard work, but watching the seeds grow into vegetables is a wonderful feeling.'\n\nThe garden is doing more than just providing food; it is bringing the community together. Neighbors who never spoke to each other now meet in the garden to share recipes and gardening tips. Every Saturday morning, the teenagers harvest the vegetables and give them away to families in need. The students hope to add fruit trees and comfortable benches next year so even more people can enjoy the space.",
    vocabulary: [
      { word: "Transformation", partOfSpeech: "noun", meaning: "A complete change in how something looks." },
      { word: "Organize", partOfSpeech: "verb", meaning: "To plan and set up an event or activity." },
      { word: "Community", partOfSpeech: "noun", meaning: "A group of people living in the same local area." },
      { word: "Approval", partOfSpeech: "noun", meaning: "Official permission to do something." },
      { word: "Soil", partOfSpeech: "noun", meaning: "The dirt in which young plants and trees grow." },
      { word: "Harvest", partOfSpeech: "verb", meaning: "To pick and collect crops from the fields." },
      { word: "Share", partOfSpeech: "verb", meaning: "To give a part of something to others." },
      { word: "Provide", partOfSpeech: "verb", meaning: "To give something that is needed." }
    ],
    tasks: {
      comprehension: [
        { question: "What was the garden before the teenagers changed it?", answer: "An empty, dirty parking lot." },
        { question: "What problem in the community were the teenagers trying to solve?", answer: "The community did not have enough fresh food." },
        { question: "What do the students do with the vegetables every Saturday?", answer: "They harvest them and give them away to families in need." }
      ],
      vocabularyPractice: [
        {
          type: "multiple_choice",
          question: "What does it mean to harvest vegetables?",
          options: ["To plant them in the dirt", "To pick and collect them", "To wash them"],
          correctAnswerIndex: 1
        },
        {
          type: "multiple_choice",
          question: "What does the word soil mean?",
          options: ["Sunlight", "Water", "Dirt for plants"],
          correctAnswerIndex: 2
        }
      ],
      writing: [
        { prompt: "Have you ever grown a plant or vegetable? Tell me about your experience. (1-2 sentences)" },
        { prompt: "How does the new garden help the neighbors in the city? (1-2 sentences)" }
      ]
    }
  },
  {
    id: "6",
    title: "Saving the Honey Bees",
    level: "Intermediate",
    text: "If you see a small, fuzzy bee flying around a flower, say thank you! Honey bees are incredibly important to our environment and the food we eat. Sadly, scientists recently announced that the number of honey bees around the world is dropping fast.\n\nBees are special insects called pollinators. When a bee lands on a flower to drink its sweet nectar, grains of pollen stick to the bee's fuzzy body. As the bee flies to the next flower, it takes the pollen with it. This process helps plants grow vegetables, nuts, and fruits. In fact, one out of every three bites of food we eat depends on bees! Without them, we would not have apples, almonds, broccoli, or strawberries.\n\nSo, why are the bees disappearing? Experts say there are three main reasons. First, some farmers use dangerous chemicals on their crops that make the bees sick. Second, cities are getting bigger, which destroys the natural forests and flower fields where bees live. Third, climate change is making the weather too unpredictable for the insects to survive.\n\nFortunately, communities are taking action to protect these tiny heroes. Many schools and parks are planting special 'bee gardens' filled with wildflowers native to the area. Furthermore, people are refusing to use harmful chemicals on their home lawns. Some teenagers are even taking classes to learn how to keep their own beehives. By working together, we can ensure the honey bees thrive for many years.",
    vocabulary: [
      { word: "Environment", partOfSpeech: "noun", meaning: "The natural world, including land, water, and air." },
      { word: "Pollinator", partOfSpeech: "noun", meaning: "An animal or insect that moves pollen from one flower to another." },
      { word: "Process", partOfSpeech: "noun", meaning: "A series of actions that produce a result." },
      { word: "Disappear", partOfSpeech: "verb", meaning: "To stop existing or vanish from sight." },
      { word: "Chemical", partOfSpeech: "noun", meaning: "A substance made by a scientific process, often used in farming." },
      { word: "Destroy", partOfSpeech: "verb", meaning: "To ruin something completely so it cannot be fixed." },
      { word: "Survive", partOfSpeech: "verb", meaning: "To continue to live despite danger." },
      { word: "Thrive", partOfSpeech: "verb", meaning: "To grow very well and be healthy." }
    ],
    tasks: {
      comprehension: [
        { question: "How does pollen stick to a honey bee's body?", answer: "It sticks to the bee's fuzzy body when it lands to drink nectar." },
        { question: "Name two foods that we would lose if there were no bees.", answer: "Apples, almonds, broccoli, or strawberries." },
        { question: "What are three reasons why the bees are disappearing?", answer: "Dangerous chemicals, cities destroying forests/fields, and climate change." }
      ],
      vocabularyPractice: [
        { type: "fill_in_blank", sentence: "It is important to recycle so we can protect the ________.", correctWord: "Environment" },
        { type: "fill_in_blank", sentence: "I watched the airplane fly high in the sky and ________ behind a cloud.", correctWord: "Disappear" },
        { type: "fill_in_blank", sentence: "A bad storm can ________ old houses in the town.", correctWord: "Destroy" },
        { type: "fill_in_blank", sentence: "Camels can ________ in the hot desert without much water.", correctWord: "Survive" }
      ],
      writing: [
        { prompt: "Are you afraid of bees? Why or why not? (1-2 sentences)" },
        { prompt: "What is something you or your school can do to help save the bees? (1-2 sentences)" }
      ]
    }
  },
  {
    id: "7",
    title: "Virtual Reality Makes History Class Fun",
    level: "Intermediate",
    text: "Reading about ancient history in a textbook can sometimes feel boring to students. However, reading is no longer the only way to learn! A middle school recently introduced 'Virtual Reality' (VR) into their classrooms, and it is changing the way students step into the past.\n\nInstead of looking at pictures on a page, students wear high-tech VR headsets over their eyes. Once the headset is on, the classroom disappears. Suddenly, the students are standing inside an ancient Egyptian pyramid. They can turn their heads to see painted walls, look up at the dark ceiling, and 'walk' through the endless tunnels.\n\n'It feels like time travel,' said David, a cheerful seventh-grade student. 'Yesterday, we were standing on a ship with George Washington. It is much easier to remember facts when you feel like you are actually there.' The teachers agree that VR helps students understand their lessons better. When learning feels like an exciting video game, young learners pay more attention.\n\nVR is not just for history, either. Science teachers are using the headsets to let students explore outer space and walk on the moon. Art teachers take their classes on virtual field trips to famous museums in France and Italy. While the headsets are expensive to buy, the school believes it is a smart investment. Technology is allowing students to travel across the entire globe without ever leaving their desks.",
    vocabulary: [
      { word: "Ancient", partOfSpeech: "adjective", meaning: "Belonging to the very distant past; extremely old." },
      { word: "Introduce", partOfSpeech: "verb", meaning: "To bring something into use for the first time." },
      { word: "Headset", partOfSpeech: "noun", meaning: "A device worn on the head that has screens for the eyes or speakers for the ears." },
      { word: "Ceiling", partOfSpeech: "noun", meaning: "The top inside surface of a room." },
      { word: "Cheerful", partOfSpeech: "adjective", meaning: "Noticeably happy and optimistic." },
      { word: "Explore", partOfSpeech: "verb", meaning: "To travel through an unfamiliar area to learn about it." },
      { word: "Investment", partOfSpeech: "noun", meaning: "Spending money on something that will be useful in the future." },
      { word: "Globe", partOfSpeech: "noun", meaning: "The earth." }
    ],
    tasks: {
      comprehension: [
        { question: "What device are students wearing over their eyes in class?", answer: "VR headsets" },
        { question: "Mention two places the students visited using the VR technology.", answer: "Inside an ancient Egyptian pyramid, on a ship with George Washington, outer space, moon, or museums in France/Italy." },
        { question: "Why do the teachers believe the VR technology works well for teaching?", answer: "It helps students understand lessons better and pay more attention because it feels like an exciting video game." }
      ],
      vocabularyPractice: [
        {
          type: "matching",
          pairs: [
            { word: "Ancient", meaning: "Very old" },
            { word: "Cheerful", meaning: "Happy and smiling" },
            { word: "Explore", meaning: "To travel and learn about an area" }
          ]
        }
      ],
      writing: [
        { prompt: "If you had a VR headset, what period in history would you want to visit? Why? (1-2 sentences)" },
        { prompt: "Do you think textbooks are still important if we have Virtual Reality? (1-2 sentences)" }
      ]
    }
  },
  {
    id: "8",
    title: "The Importance of Drinking Water",
    level: "Intermediate",
    text: "When teenagers are thirsty at lunchtime, many reach for a sweet soda or an energy drink. These drinks taste good, but doctors are warning that water is the true superhero of human health. Health experts are urging schools to teach students more about the incredible benefits of drinking simple, plain water every day.\n\nThe human body is made up mostly of water. Every organ, including the heart and lungs, needs water to function correctly. When you sweat during physical education class or play outside, your body loses its water supply. If you do not drink enough water to replace it, you become 'dehydrated.' Dehydration can cause terrible headaches, extreme tiredness, and bad moods.\n\nWater also acts as a brain-booster. Studies show that students who drink at least eight glasses of water a day can concentrate 20% better on their math and reading tests. Unlike soda, which is full of artificial sugar and causes a fast energy crash, water provides steady, stable energy all day long.\n\nTo help students stay healthy, local schools are taking action. They have installed new, modern water bottle refill stations in the hallways. Students are encouraged to bring a reusable water bottle from home and keep it on their desks during class. Teachers remind them to take small sips throughout the day. Drinking water is a small habit, but the powerful health benefits can last a lifetime.",
    vocabulary: [
      { word: "Urge", partOfSpeech: "verb", meaning: "To strongly advise or encourage someone to do something." },
      { word: "Benefit", partOfSpeech: "noun", meaning: "A good or helpful result." },
      { word: "Organ", partOfSpeech: "noun", meaning: "A part inside the body that does a specific job, like the heart." },
      { word: "Function", partOfSpeech: "verb", meaning: "To work or operate correctly." },
      { word: "Concentrate", partOfSpeech: "verb", meaning: "To focus all your attention on something." },
      { word: "Artificial", partOfSpeech: "adjective", meaning: "Made by humans; not natural." },
      { word: "Install", partOfSpeech: "verb", meaning: "To place a machine somewhere and make it ready to use." },
      { word: "Encourage", partOfSpeech: "verb", meaning: "To give support or hope to someone." }
    ],
    tasks: {
      comprehension: [
        { question: "What happens to the body when you become dehydrated?", answer: "Causes terrible headaches, extreme tiredness, and bad moods." },
        { question: "How does drinking water help students during their tests?", answer: "It acts as a brain-booster and helps them concentrate 20% better." },
        { question: "What are schools putting in the hallways to help students drink more water?", answer: "Modern water bottle refill stations." }
      ],
      vocabularyPractice: [
        {
          type: "multiple_choice",
          question: "What is the meaning of the word concentrate?",
          options: ["To run very fast", "To look away", "To focus your attention"],
          correctAnswerIndex: 2
        },
        {
          type: "multiple_choice",
          question: "Which word means 'made by humans, not natural'?",
          options: ["Artificial", "Organ", "Benefit"],
          correctAnswerIndex: 0
        }
      ],
      writing: [
        { prompt: "How many glasses of water do you drink every day? Is it enough? (1-2 sentences)" },
        { prompt: "Why is water a better choice than a sweet soda during lunch? (1-2 sentences)" }
      ]
    }
  },
  {
    id: "9",
    title: "Local Animal Shelter Rescues 100 Dogs",
    level: "Intermediate",
    text: "It was a busy and beautiful weekend in the city! A local animal shelter successfully found loving homes for 100 stray dogs in just two days. The shelter hosted a massive outdoor adoption event called 'Paws in the Park,' and hundreds of families arrived eager to meet a new furry friend.\n\nBefore the event, the animal shelter was facing a major crisis. They had too many animals and not enough cages or food to care for them all. The shelter managers were worried they would not be able to help any more animals off the street. To fix the problem, they decided to lower the adoption fee and move the dogs to a sunny park setting where families could easily play with them.\n\nThe idea was a massive success. Volunteers set up large play zones with tennis balls, swimming pools, and agility courses. People watched the dogs run around happily, showing off their unique personalities. Friendly teenagers volunteered to guide the families and answer questions about the animals. Within the first hour, twenty dogs had already been adopted.\n\nBy Sunday evening, every single dog at the event had a new family. Shelter workers cried tears of joy as the final small puppy was carried away by a smiling little girl. Because the shelter is now empty, the workers can clean the facility and start bringing in new stray animals to help. It was a perfect weekend for the community and its new pets.",
    vocabulary: [
      { word: "Shelter", partOfSpeech: "noun", meaning: "A safe place giving temporary protection to animals or people." },
      { word: "Stray", partOfSpeech: "adjective", meaning: "Without a home; wandering around casually." },
      { word: "Adopt", partOfSpeech: "verb", meaning: "To legally take another's pet or child and bring it up as your own." },
      { word: "Crisis", partOfSpeech: "noun", meaning: "A time of intense difficulty or danger." },
      { word: "Fee", partOfSpeech: "noun", meaning: "A payment made to a person or organization for their services." },
      { word: "Personality", partOfSpeech: "noun", meaning: "The characteristics that form an individual's unique character." },
      { word: "Guide", partOfSpeech: "verb", meaning: "To show someone the right way to go." },
      { word: "Facility", partOfSpeech: "noun", meaning: "A building or a place that provides a particular service." }
    ],
    tasks: {
      comprehension: [
        { question: "How many dogs found a new home during the weekend event?", answer: "100 dogs" },
        { question: "Why was the animal shelter facing a major crisis before the event?", answer: "Too many animals and not enough cages or food to care for them all." },
        { question: "What did the teen volunteers do to help at the park?", answer: "Guided families and answered questions about the animals." }
      ],
      vocabularyPractice: [
        { type: "fill_in_blank", sentence: "We decided to ________ a cat from the rescue center.", correctWord: "Adopt" },
        { type: "fill_in_blank", sentence: "The poor, ________ dog was wandering alone in the rain.", correctWord: "Stray" },
        { type: "fill_in_blank", sentence: "The tickets are not free; you have to pay a small ________.", correctWord: "Fee" },
        { type: "fill_in_blank", sentence: "During the storm, we ran to the nearest ________ to stay dry.", correctWord: "Shelter" }
      ],
      writing: [
        { prompt: "Have you ever adopted a pet? Tell me about your pet. (If not, what pet do you want?) (1-2 sentences)" },
        { prompt: "Why is 'Paws in the Park' a better place for dogs to meet families than a dark shelter? (1-2 sentences)" }
      ]
    }
  },
  {
    id: "10",
    title: "Students Invent a Robot to Help Clean Classrooms",
    level: "Intermediate",
    text: "Cleaning up a messy classroom at the end of the day is a difficult chore. But what if a small robot friend could do the hard work for you? An engineering club at a local middle school has designed an autonomous robot built specifically to clean classroom floors.\n\nThe invention, playfully named 'The Dust Buster 3000,' looks like a flat black disc with tiny cameras on the front. The group of eight students spent five months planning, building, and programming it. First, they built the robot's body using a 3D printer. Then, they attached long sweeping brushes and a small vacuum engine.\n\nThe hardest part was writing the computer code. The students needed to teach the robot how to avoid hitting desks, chairs, and dropped backpacks. They used sensors that bounce light waves to detect obstacles in the robot’s path. When the robot senses a desk leg, it turns around and continues sweeping in another direction.\n\nLast Friday, the school principal watched a demonstration. Everyone clapped and cheered as the robot successfully swept up a pile of dirt, tiny bits of paper, and a broken pencil. The school’s maintenance staff was extremely impressed! Next semester, the club plans to enter their cleaning robot into a national youth technology competition. Their amazing invention proves that kids can use science to solve everyday problems.",
    vocabulary: [
      { word: "Chore", partOfSpeech: "noun", meaning: "A routine task, especially a household one." },
      { word: "Autonomous", partOfSpeech: "adjective", meaning: "Acting independently or having the freedom to do so (self-driving)." },
      { word: "Specifically", partOfSpeech: "adverb", meaning: "For a particular, single purpose." },
      { word: "Program", partOfSpeech: "verb", meaning: "To give a computer a set of instructions to make it do something." },
      { word: "Attach", partOfSpeech: "verb", meaning: "To join or fasten one thing to another." },
      { word: "Obstacle", partOfSpeech: "noun", meaning: "A thing that blocks one's way or prevents progress." },
      { word: "Demonstration", partOfSpeech: "noun", meaning: "A practical exhibition and explanation of how something works." },
      { word: "Impress", partOfSpeech: "verb", meaning: "To make someone feel admiration and respect." }
    ],
    tasks: {
      comprehension: [
        { question: "What is the purpose of the robot the students invented?", answer: "To clean classroom floors." },
        { question: "How did the students create the physical body of the robot?", answer: "Using a 3D printer." },
        { question: "What happens when the robot senses an obstacle like a desk leg?", answer: "It turns around and continues sweeping in another direction." }
      ],
      vocabularyPractice: [
        {
          type: "matching",
          pairs: [
            { word: "Chore", meaning: "A routine task or job" },
            { word: "Demonstration", meaning: "A practical exhibition or show" },
            { word: "Obstacle", meaning: "Something blocking your path" }
          ]
        }
      ],
      writing: [
        { prompt: "What other kind of robot would you like to build to help around the house? (1-2 sentences)" },
        { prompt: "Why is learning computer programming an important skill for the future? (1-2 sentences)" }
      ]
    }
  }
];
