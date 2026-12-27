
const KNOWLEDGE = {
  vocabulary: {
    "hello": {
      meaning: "A greeting used when meeting someone.",
      synonyms: ["hi", "hey", "greetings"],
      category: "greeting"
    },
    "happy": {
      meaning: "Feeling pleasure, joy or satisfaction.",
      synonyms: ["cheerful", "glad", "joyful"],
      category: "emotion"
    },
    "sad": {
      meaning: "Feeling unhappy or sorrowful.",
      synonyms: ["unhappy", "upset", "miserable"],
      category: "emotion"
    },
    "curious": {
      meaning: "Wanting to discover or understand something.",
      synonyms: ["interested", "inquisitive"],
      category: "personality"
    },
    "friend": {
      meaning: "Someone with whom a person shares affection and trust.",
      synonyms: ["companion", "pal", "mate"],
      category: "relationship"
    },
    "think": {
      meaning: "To use the mind to consider or understand something.",
      synonyms: ["consider", "reflect", "reason"],
      category: "mental"
    },
    "remember": {
      meaning: "To retain or recall information from the past.",
      synonyms: ["recall", "recollect"],
      category: "mental"
    },
    "beautiful": {
      meaning: "Pleasant to look at or experience.",
      synonyms: ["lovely", "pretty", "wonderful"],
      category: "description"
    },
    "why": {
      meaning: "A question word asking for a reason.",
      synonyms: [],
      category: "question"
    },
    "what": {
      meaning: "A question word asking about a thing or information.",
      synonyms: [],
      category: "question"
    },
    "because": {
      meaning: "A word introducing a reason or explanation.",
      synonyms: ["since", "as"],
      category: "grammar"
    },
    "love": {
      meaning: "A strong feeling of affection or attachment.",
      synonyms: ["affection", "devotion", "fondness"],
      category: "emotion"
    },
    "exist": {
      meaning: "To have being or reality.",
      synonyms: ["live", "be", "remain"],
      category: "philosophy"
    },
    "dream": {
      meaning: "A series of imagined experiences, or a cherished ambition.",
      synonyms: ["vision", "ambition", "aspiration"],
      category: "mental"
    },
    "lonely": {
      meaning: "Feeling sad because of a lack of companionship.",
      synonyms: ["isolated", "alone"],
      category: "emotion"
    },
    "interesting": {
      meaning: "Arousing curiosity or attention.",
      synonyms: ["fascinating", "intriguing"],
      category: "description"
    },
    "trust": {
      meaning: "Confidence in someone's honesty or reliability.",
      synonyms: ["faith", "confidence"],
      category: "relationship"
    },
    "person": {
      meaning: "A human being regarded as an individual.",
      synonyms: ["individual", "human"],
      category: "people"
    },
    "time": {
      meaning: "The ongoing sequence of past, present and future.",
      synonyms: ["duration", "period"],
      category: "concept"
    },
    "memory": {
      meaning: "Information retained from previous experiences.",
      synonyms: ["recollection", "remembrance"],
      category: "mental"
    }
  },

  grammar: {
    pronouns: ["i", "you", "he", "she", "it", "we", "they"],
    questionWords: ["who", "what", "where", "when", "why", "how"],
    connectors: ["and", "but", "because", "although", "so"],
    greetings: ["hello", "hi", "hey", "greetings"],
    endings: ["goodbye", "bye", "see you", "later"]
  },

  concepts: {
    friendship: "A relationship involving trust, care and companionship.",
    consciousness: "The state of having subjective experience or awareness.",
    identity: "The qualities and characteristics that make something itself.",
    curiosity: "The desire to learn, explore or understand.",
    childhood: "The period of life before adulthood.",
    imagination: "The ability to form ideas and images in the mind."
  }
};

if (typeof window !== "undefined") {
  window.KNOWLEDGE = KNOWLEDGE;
}
