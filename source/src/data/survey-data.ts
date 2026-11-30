// RipeVision — survey data. Transcribed verbatim from the supplied
// spreadsheet (see RipeVision.md). 58 responses × 10 questions.
// Answers are shown as submitted; submission timestamps are intentionally
// excluded from the public table.

export interface Question {
  id: string;
  text: string;
  multi?: boolean;
  footnote?: string;
}

export const QUESTIONS: Question[] = [
    {
      id: 'q1',
      text: "How often do you purchase fresh fruit for your household?" ,

    },
    {
      id: 'q2',
      text: "On average, what percentage of the fresh fruit you buy ends up being thrown away?" ,

    },
    {
      id: 'q3',
      text: "Have you ever thrown away fruit specifically because it went from \"unripe\" to \"spoiled/rotten\" faster than you expected?" ,

    },
    {
      id: 'q4',
      text: "Which of the following scenarios has caused you to throw away fruit?" ,

    },
    {
      id: 'q5',
      text: "Which fruits do you most frequently misjudge the ripening time for, leading to waste?" ,
      multi: true,
      footnote: "This question allows multiple fruit selections, so totals can exceed the number of respondents."
    },
    {
      id: 'q6',
      text: "How confident are you in your ability to predict exactly which day a piece of unripe fruit will be ready to eat?" ,

    },
    {
      id: 'q7',
      text: "Before today, were you aware of the difference between \"climacteric\" fruits (which keep ripening after harvest, like bananas) and \"non-climacteric\" fruits (which do not ripen after harvest, like strawberries)?" ,

    },
    {
      id: 'q8',
      text: "How do you typically feel when you have to throw away fruit because you missed the ripening window? (Rate from 1 to 5, where 1 is \"Indifferent\" and 5 is \"Highly Frustrated/Guilty\")" ,

    },
    {
      id: 'q9',
      text: "When shopping, do you actively look for fruit that is already perfectly ripe, or do you prefer to buy it unripe so it lasts longer?" ,

    },
    {
      id: 'q10',
      text: "Would you pay a small premium (e.g., 5-10% more) for fruit that features technology (like smart scanning or specialized packaging) ensuring a predictable, guaranteed ripening window?" ,

    }
];

export const ROWS: string[][] = [
    ["Multiple times a week","11% – 25%","Yes, occasionally","It felt hard/unripe when I checked it, but it was already rotten on the inside.","Avocados, Bananas, Mangoes, Melons (eg., Muskmelon, Watermelon, etc)","Somewhat confident","No, I did not know this.","3","I prefer buying a mix of ripe and unripe fruit.","Yes, absolutely"],
    ["Once a week","1% – 10%","Yes, occasionally","I intentionally waited for it to ripen, but the window of \"perfect ripeness\" was too short.","Bananas","Somewhat confident","No, I did not know this.","5","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],
    ["Multiple times a week","1% – 10%","Yes, occasionally","I intentionally waited for it to ripen, but the window of \"perfect ripeness\" was too short.","Avocados, Bananas, Peaches/ Plums/Nectarines, Pears","Somewhat confident","No, I did not know this.","3","I always look for perfectly ripe, ready-to-eat fruit.","Yes, if it is a fruit I waste often (like bananas)"],
    ["Multiple times a week","1% – 10%","Yes, occasionally","None of the above","Bananas","Not very confident","No, I did not know this.","4","I always look for perfectly ripe, ready-to-eat fruit.","No, I would not pay more"],
    ["Once a week","1% – 10%","Yes, but very rarely","I bought it unripe, forgot about it, and it rotted on the counter.","Bananas, Mangoes, Pears, Melons (eg., Muskmelon, Watermelon, etc), Berries(eg.,Raspberry, Blueberry,etc), Apple","Somewhat confident","No, I did not know this.","5","I prefer buying a mix of ripe and unripe fruit.","Yes, absolutely"],
    ["Once a week","1% – 10%","Yes, frequently","I bought it unripe expecting it to sweeten, but it just spoiled instead (e.g., berries, citrus).","Bananas","Somewhat confident","No, I did not know this.","3","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],
    ["Multiple times a week","1% – 10%","Yes, occasionally","I bought it unripe expecting it to sweeten, but it just spoiled instead (e.g., berries, citrus).","Avocados","Somewhat confident","I had heard of it, but wasn't entirely sure.","5","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],
    ["Once a week","0% (I never waste fruit)","Yes, but very rarely","None of the above","Bananas","Somewhat confident","I had heard of it, but wasn't entirely sure.","3","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],
    ["Multiple times a week","26% – 50%","Yes, frequently","I bought it unripe, forgot about it, and it rotted on the counter.","Avocados, Bananas, Apples","Not very confident","I had heard of it, but wasn't entirely sure.","3","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],
    ["Multiple times a week","1% – 10%","Yes, but very rarely","I bought it unripe, forgot about it, and it rotted on the counter.","Bananas","Somewhat confident","Yes, I knew the difference.","4","I prefer buying a mix of ripe and unripe fruit.","Yes, absolutely"],
    ["Once a week","1% – 10%","Yes, frequently","I bought it unripe, forgot about it, and it rotted on the counter.","Avocados, Bananas, Mangoes, Peaches/ Plums/Nectarines, Pears, Melons (eg., Muskmelon, Watermelon, etc), Berries(eg.,Raspberry, Blueberry,etc)","Extremely confident","Yes, I knew the difference.","5","I prefer buying a mix of ripe and unripe fruit.","Yes, absolutely"],
    ["Once a week","1% – 10%","Yes, occasionally","I bought it unripe expecting it to sweeten, but it just spoiled instead (e.g., berries, citrus).","Avocados, Bananas, Mangoes, Peaches/ Plums/Nectarines, Pears, Melons (eg., Muskmelon, Watermelon, etc), Berries(eg.,Raspberry, Blueberry,etc)","Not very confident","I had heard of it, but wasn't entirely sure.","5","I prefer buying a mix of ripe and unripe fruit.","Yes, absolutely"],
    ["Multiple times a week","1% – 10%","Yes, but very rarely","I bought it unripe, forgot about it, and it rotted on the counter.","Avocados, Bananas, Mangoes","Somewhat confident","No, I did not know this.","3","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],
    ["Multiple times a week","11% – 25%","Yes, but very rarely","I bought it unripe expecting it to sweeten, but it just spoiled instead (e.g., berries, citrus).","Bananas, Mangoes","Not very confident","No, I did not know this.","4","I always look for perfectly ripe, ready-to-eat fruit.","Yes, absolutely"],
    ["Multiple times a week","0% (I never waste fruit)","Yes, but very rarely","None of the above","Bananas, Mangoes","Extremely confident","No, I did not know this.","5","I prefer buying a mix of ripe and unripe fruit.","Yes, absolutely"],
    ["Every two weeks","1% – 10%","Yes, but very rarely","It felt hard/unripe when I checked it, but it was already rotten on the inside.","Avocados, Bananas, Melons (eg., Muskmelon, Watermelon, etc)","Somewhat confident","No, I did not know this.","4","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],
    ["Multiple times a week","0% (I never waste fruit)","Yes, but very rarely","It felt hard/unripe when I checked it, but it was already rotten on the inside.","Avocados, Bananas, Mangoes, Berries(eg.,Raspberry, Blueberry,etc)","Not confident at all","No, I did not know this.","2","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],
    ["Multiple times a week","11% – 25%","Yes, frequently","It felt hard/unripe when I checked it, but it was already rotten on the inside.","Avocados","Somewhat confident","I had heard of it, but wasn't entirely sure.","5","I prefer buying a mix of ripe and unripe fruit.","Yes, absolutely"],
    ["Once a week","26% – 50%","Yes, frequently","I bought it unripe, forgot about it, and it rotted on the counter.","Bananas, Peaches/ Plums/Nectarines, Melons (eg., Muskmelon, Watermelon, etc), Berries(eg.,Raspberry, Blueberry,etc)","Not very confident","No, I did not know this.","3","I always look for perfectly ripe, ready-to-eat fruit.","No, I would not pay more"],
    ["Once a week","0% (I never waste fruit)","Yes, frequently","I bought it unripe, forgot about it, and it rotted on the counter.","Bananas, Mangoes","Somewhat confident","I had heard of it, but wasn't entirely sure.","5","I purposefully buy unripe fruit to prevent it from spoiling too quickly.","No, I would not pay more"],
    ["Once a week","1% – 10%","Yes, frequently","I bought it unripe expecting it to sweeten, but it just spoiled instead (e.g., berries, citrus).","Avocados, Bananas, Mangoes, Peaches/ Plums/Nectarines, Pears, Melons (eg., Muskmelon, Watermelon, etc), Berries(eg.,Raspberry, Blueberry,etc)","Somewhat confident","No, I did not know this.","4","I always look for perfectly ripe, ready-to-eat fruit.","Yes, if it is a fruit I waste often (like bananas)"],
    ["Once a week","1% – 10%","Yes, occasionally","I bought it unripe, forgot about it, and it rotted on the counter.","Bananas, Mangoes, Berries(eg.,Raspberry, Blueberry,etc), Apples","Somewhat confident","Yes, I knew the difference.","4","I purposefully buy unripe fruit to prevent it from spoiling too quickly.","Yes, if it is a fruit I waste often (like bananas)"],
    ["Once a week","11% – 25%","Yes, occasionally","I bought it unripe, forgot about it, and it rotted on the counter.","Bananas, Mangoes","Not very confident","No, I did not know this.","5","I purposefully buy unripe fruit to prevent it from spoiling too quickly.","Yes, absolutely"],
    ["Once a week","11% – 25%","Yes, occasionally","I bought it unripe, forgot about it, and it rotted on the counter.","Bananas","Not very confident","No, I did not know this.","4","I always look for perfectly ripe, ready-to-eat fruit.","Yes, absolutely"],
    ["Every two weeks","0% (I never waste fruit)","Yes, occasionally","I bought it unripe expecting it to sweeten, but it just spoiled instead (e.g., berries, citrus).","Bananas","Not very confident","No, I did not know this.","2","I always look for perfectly ripe, ready-to-eat fruit.","No, I would not pay more"],
    ["Once a week","1% – 10%","Yes, but very rarely","It felt hard/unripe when I checked it, but it was already rotten on the inside.","Bananas, Melons (eg., Muskmelon, Watermelon, etc)","Somewhat confident","I had heard of it, but wasn't entirely sure.","3","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],
    ["Multiple times a week","26% – 50%","Yes, frequently","I bought it unripe expecting it to sweeten, but it just spoiled instead (e.g., berries, citrus).","Avocados, Bananas, Mangoes, Peaches/ Plums/Nectarines, Pears, Melons (eg., Muskmelon, Watermelon, etc)","Not very confident","No, I did not know this.","2","I always look for perfectly ripe, ready-to-eat fruit.","Yes, absolutely"],
    ["Multiple times a week","11% – 25%","Yes, occasionally","I bought it unripe, forgot about it, and it rotted on the counter.","Bananas","Somewhat confident","I had heard of it, but wasn't entirely sure.","4","I prefer buying a mix of ripe and unripe fruit.","Yes, absolutely"],
    ["Multiple times a week","11% – 25%","Yes, occasionally","I intentionally waited for it to ripen, but the window of \"perfect ripeness\" was too short.","Bananas, Mangoes","Somewhat confident","Yes, I knew the difference.","4","I prefer buying a mix of ripe and unripe fruit.","Yes, absolutely"],
    ["Multiple times a week","1% – 10%","Yes, but very rarely","I bought it unripe expecting it to sweeten, but it just spoiled instead (e.g., berries, citrus).","Avocados, Bananas, Mangoes, Pears","Somewhat confident","No, I did not know this.","2","I prefer buying a mix of ripe and unripe fruit.","Yes, absolutely"],
    ["Multiple times a week","1% – 10%","Yes, but very rarely","I bought it unripe expecting it to sweeten, but it just spoiled instead (e.g., berries, citrus).","Bananas","Not very confident","Yes, I knew the difference.","4","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],
    ["Once a week","1% – 10%","Yes, frequently","I bought it unripe, forgot about it, and it rotted on the counter.","Avocados, Bananas, Peaches/ Plums/Nectarines","Somewhat confident","I had heard of it, but wasn't entirely sure.","4","I prefer buying a mix of ripe and unripe fruit.","Yes, absolutely"],
    ["Multiple times a week","26% – 50%","Yes, occasionally","It felt hard/unripe when I checked it, but it was already rotten on the inside.","Avocados, Bananas, Mangoes, Pears, Melons (eg., Muskmelon, Watermelon, etc)","Somewhat confident","I had heard of it, but wasn't entirely sure.","4","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],
    ["Multiple times a week","0% (I never waste fruit)","Yes, but very rarely","I bought it unripe expecting it to sweeten, but it just spoiled instead (e.g., berries, citrus).","Mangoes,","Somewhat confident","I had heard of it, but wasn't entirely sure.","5","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],
    ["Multiple times a week","11% – 25%","Yes, frequently","I bought it unripe, forgot about it, and it rotted on the counter.","Avocados, Bananas, Mangoes, Peaches/ Plums/Nectarines, Pears, Melons (eg., Muskmelon, Watermelon, etc), Berries(eg.,Raspberry, Blueberry,etc)","Extremely confident","I had heard of it, but wasn't entirely sure.","4","I always look for perfectly ripe, ready-to-eat fruit.","Yes, absolutely"],
    ["Multiple times a week","1% – 10%","Yes, but very rarely","I bought it unripe, forgot about it, and it rotted on the counter.","Bananas, Melons (eg., Muskmelon, Watermelon, etc)","Somewhat confident","Yes, I knew the difference.","4","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],
    ["Once a week","1% – 10%","Yes, occasionally","It felt hard/unripe when I checked it, but it was already rotten on the inside.","Bananas, Mangoes,","Somewhat confident","I had heard of it, but wasn't entirely sure.","5","I prefer buying a mix of ripe and unripe fruit.","Yes, absolutely"],
    ["Multiple times a week","11% – 25%","Yes, frequently","I bought it unripe, forgot about it, and it rotted on the counter.","Avocados","Somewhat confident","No, I did not know this.","4","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],
    ["Once a week","1% – 10%","Yes, but very rarely","It felt hard/unripe when I checked it, but it was already rotten on the inside.","Mangoes","Not very confident","No, I did not know this.","3","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],
    ["Multiple times a week","11% – 25%","Yes, frequently","I bought it unripe, forgot about it, and it rotted on the counter.","Mangoes","Not very confident","No, I did not know this.","5","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],
    ["Multiple times a week","1% – 10%","Yes, but very rarely","I bought it unripe expecting it to sweeten, but it just spoiled instead (e.g., berries, citrus).","Bananas, Mangoes","Somewhat confident","I had heard of it, but wasn't entirely sure.","5","I prefer buying a mix of ripe and unripe fruit.","No, I would not pay more"],
    ["Multiple times a week","1% – 10%","Yes, but very rarely","It felt hard/unripe when I checked it, but it was already rotten on the inside.","Avocados, Bananas, Melons (eg., Muskmelon, Watermelon, etc), Berries(eg.,Raspberry, Blueberry,etc)","Somewhat confident","Yes, I knew the difference.","3","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],
    ["Multiple times a week","26% – 50%","Yes, occasionally","It felt hard/unripe when I checked it, but it was already rotten on the inside.","Mangoes, Melons (eg., Muskmelon, Watermelon, etc)","Not very confident","I had heard of it, but wasn't entirely sure.","3","I purposefully buy unripe fruit to prevent it from spoiling too quickly.","Yes, absolutely"],
    ["Multiple times a week","1% – 10%","Yes, but very rarely","I bought it unripe, forgot about it, and it rotted on the counter.","Peaches/ Plums/Nectarines, Apples and oranges 🍎🍊","Somewhat confident","I had heard of it, but wasn't entirely sure.","3","I prefer buying a mix of ripe and unripe fruit.","Yes, absolutely"],
    ["Multiple times a week","0% (I never waste fruit)","Yes, but very rarely","None of the above","Berries(eg.,Raspberry, Blueberry,etc)","Not very confident","No, I did not know this.","5","I prefer buying a mix of ripe and unripe fruit.","Yes, absolutely"],
    ["Once a week","26% – 50%","Yes, frequently","I bought it unripe, forgot about it, and it rotted on the counter.","Bananas, Pears, Melons (eg., Muskmelon, Watermelon, etc)","Somewhat confident","No, I did not know this.","4","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],
    ["Multiple times a week","0% (I never waste fruit)","Yes, but very rarely","None of the above","Avocados, Bananas, Peaches/ Plums/Nectarines, Berries(eg.,Raspberry, Blueberry,etc)","Somewhat confident","I had heard of it, but wasn't entirely sure.","3","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],
    ["Once a week","1% – 10%","Yes, occasionally","It felt hard/unripe when I checked it, but it was already rotten on the inside.","Bananas, Orange, Sweet lime","Somewhat confident","No, I did not know this.","4","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],
    ["Rarely / Never","11% – 25%","Yes, frequently","I bought it unripe, forgot about it, and it rotted on the counter.","Bananas","Somewhat confident","I had heard of it, but wasn't entirely sure.","3","I always look for perfectly ripe, ready-to-eat fruit.","Yes, if it is a fruit I waste often (like bananas)"],
    ["Multiple times a week","1% – 10%","Yes, occasionally","It felt hard/unripe when I checked it, but it was already rotten on the inside.","Avocados, Bananas, Mangoes, Peaches/ Plums/Nectarines, Pears, Melons (eg., Muskmelon, Watermelon, etc), Berries(eg.,Raspberry, Blueberry,etc)","Somewhat confident","No, I did not know this.","5","I purposefully buy unripe fruit to prevent it from spoiling too quickly.","Yes, absolutely"],
    ["Multiple times a week","11% – 25%","Yes, occasionally","I bought it unripe, forgot about it, and it rotted on the counter.","Bananas","Somewhat confident","No, I did not know this.","4","I always look for perfectly ripe, ready-to-eat fruit.","Yes, if it is a fruit I waste often (like bananas)"],
    ["Multiple times a week","1% – 10%","Yes, occasionally","It felt hard/unripe when I checked it, but it was already rotten on the inside.","Avocados, Peaches/ Plums/Nectarines, Melons (eg., Muskmelon, Watermelon, etc)","Somewhat confident","Yes, I knew the difference.","4","I prefer buying a mix of ripe and unripe fruit.","Yes, absolutely"],
    ["Once a week","1% – 10%","Yes, occasionally","I intentionally waited for it to ripen, but the window of \"perfect ripeness\" was too short.","Bananas, Peaches/ Plums/Nectarines, custard apple","Somewhat confident","No, I did not know this.","5","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],
    ["Every two weeks","1% – 10%","Yes, but very rarely","None of the above","Bananas, Mangoes, Pears","Not very confident","No, I did not know this.","3","I always look for perfectly ripe, ready-to-eat fruit.","Yes, if it is a fruit I waste often (like bananas)"],
    ["Multiple times a week","11% – 25%","Yes, occasionally","It felt hard/unripe when I checked it, but it was already rotten on the inside.","Bananas, Mangoes,","Not very confident","I had heard of it, but wasn't entirely sure.","5","I prefer buying a mix of ripe and unripe fruit.","Yes, absolutely"],
    ["Once a week","11% – 25%","Yes, frequently","It felt hard/unripe when I checked it, but it was already rotten on the inside.","Bananas","Somewhat confident","I had heard of it, but wasn't entirely sure.","3","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],
    ["Multiple times a week","11% – 25%","Yes, occasionally","I intentionally waited for it to ripen, but the window of \"perfect ripeness\" was too short.","Avocados, Bananas","Not very confident","Yes, I knew the difference.","5","I prefer buying a mix of ripe and unripe fruit.","Yes, if it is a fruit I waste often (like bananas)"],
    ["Multiple times a week","0% (I never waste fruit)","Yes, frequently","I bought it unripe, forgot about it, and it rotted on the counter.","Avocados, Bananas, Mangoes, Peaches/ Plums/Nectarines, Pears, Berries(eg.,Raspberry, Blueberry,etc)","Extremely confident","Yes, I knew the difference.","5","I prefer buying a mix of ripe and unripe fruit.","Yes, absolutely"]
];

export const COUNT = ROWS.length;
