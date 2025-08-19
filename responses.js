// Collection of witty decline responses for sales emails
const FUNNY_RESPONSES = [
  // Classic joke formats
  "Thanks for the offer, but I'm so busy right now I can't even finish my... Wait, what was I saying?",
  "I appreciate you thinking of me, but I'm currently in a committed relationship with my todo list. It's complicated.",
  "Sorry, I can't accept your proposal. I asked my Magic 8 Ball and it said 'Why don't you ask again when pigs fly?'",
  "Thanks for reaching out! Unfortunately, I'm currently training my cat to do my taxes, so I'm all booked up.",
  "I must decline - I'm following my fortune cookie's advice to 'avoid all sales pitches until the next solar eclipse.'",
  
  // Playful excuses
  "I'd love to help, but I'm currently enrolled in a correspondence course on how to say 'no' professionally. This is my final exam!",
  "Thanks for thinking of me! Sadly, my psychic advisor says Mercury is in microwave, so all business decisions are on hold.",
  "I appreciate the opportunity, but I'm currently participating in a witness protection program... from my own bad decisions.",
  "Sorry, but my life coach says I need to focus on more important things, like figuring out why hot dogs come in packs of 10 but buns come in packs of 8.",
  "I must respectfully decline. My horoscope said to avoid all partnerships until I master the art of folding fitted sheets.",
  
  // Pop culture references
  "Thanks for the pitch! Unfortunately, I'm following the Gandalf approach: 'You shall not pass... my spam filter.'",
  "I appreciate you reaching out, but as Yoda would say: 'Do or do not accept sales pitches, there is no try.' I choose do not.",
  "Sorry, but I'm channeling my inner Elsa here: Let it go, let it go, can't hold back this 'no' anymore!",
  "Thanks for thinking of me! But as they say in The Matrix: 'There is no spoon... or budget for this right now.'",
  "I must decline like a superhero declining their secret identity reveal - with great power comes great responsibility to say no.",
  
  // Absurdist humor
  "I'd love to help, but I'm currently busy teaching my goldfish advanced calculus. We're making great progress!",
  "Thanks for reaching out! Unfortunately, I'm in the middle of negotiating a peace treaty between my left and right socks.",
  "I appreciate the opportunity, but I'm currently serving as an unofficial ambassador to the squirrels in my backyard. Diplomatic immunity and all.",
  "Sorry, I can't accept right now. I'm participating in a staring contest with my houseplants, and I think I'm winning.",
  "I must decline - I'm currently working on inventing a new color that's somewhere between purple and the sound of jazz.",
  
  // Puns and wordplay
  "Thanks for the proposal, but I'm going to have to 'pasta' on this opportunity. It's not you, it's meatball.",
  "I appreciate you reaching out, but this deal doesn't 'moose' me. I'm going to have to 'deer' say no.",
  "Sorry, but I can't 'taco' 'bout business right now. I'm nacho average customer anyway!",
  "Thanks for thinking of me, but I'm 'otterly' swamped right now. This proposal doesn't float my boat.",
  "I must decline - this opportunity is 'bear-y' nice, but I can't 'paws' my current projects right now."
];

// Categories for user preferences
const RESPONSE_CATEGORIES = {
  classic: "Classic Jokes",
  excuses: "Playful Excuses", 
  popculture: "Pop Culture References",
  absurd: "Absurdist Humor",
  puns: "Puns & Wordplay"
};

// Map responses to categories
const RESPONSE_MAP = {
  classic: FUNNY_RESPONSES.slice(0, 5),
  excuses: FUNNY_RESPONSES.slice(5, 10),
  popculture: FUNNY_RESPONSES.slice(10, 15),
  absurd: FUNNY_RESPONSES.slice(15, 20),
  puns: FUNNY_RESPONSES.slice(20, 25)
};

// Sales email detection keywords
const SALES_KEYWORDS = [
  'opportunity', 'partnership', 'sales', 'proposal', 'reaching out',
  'interested in', 'quick call', 'demo', 'solution', 'increase',
  'revenue', 'growth', 'marketing', 'lead', 'prospect',
  'offer', 'deal', 'discount', 'free trial', 'limited time',
  'book a call', 'schedule', 'connect', 'discuss', 'explore'
];

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { FUNNY_RESPONSES, RESPONSE_CATEGORIES, RESPONSE_MAP, SALES_KEYWORDS };
}