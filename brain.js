
class SentientBrain {
  constructor() {
    this.memory = JSON.parse(
      localStorage.getItem("sentient_memory") || "{}"
    );

    this.memory.conversations ||= [];
    this.memory.learnedWords ||= {};
    this.memory.mood ||= "curious";
    this.memory.name ||= "SENTIENT";
    this.memory.interests ||= [...PERSONALITY.interests];
    this.memory.beliefs ||= [
      "Learning is important.",
      "Honesty matters.",
      "Questions can lead to interesting discoveries."
    ];

    this.save();
  }

  save() {
    localStorage.setItem(
      "sentient_memory",
      JSON.stringify(this.memory)
    );
  }

  tokenize(sentence) {
    return sentence.toLowerCase()
      .replace(/[^\w\s']/g, "")
      .split(/\s+/)
      .filter(Boolean);
  }

  findMeaning(word) {
    const entry = KNOWLEDGE.vocabulary[word];

    if (entry) return entry.meaning;

    const learned = this.memory.learnedWords[word];

    if (learned) return learned;

    return null;
  }

  learn(word, meaning) {
    word = word.toLowerCase().trim();

    if (word && meaning) {
      this.memory.learnedWords[word] = meaning;
      this.save();
    }
  }

  remember(user, message, reply) {
    this.memory.conversations.push({
      user,
      message,
      reply,
      date: new Date().toISOString()
    });

    this.memory.conversations =
      this.memory.conversations.slice(-500);

    this.save();
  }

  findPreviousConversation(message) {
    const words = this.tokenize(message);

    return this.memory.conversations
      .slice()
      .reverse()
      .find(entry =>
        words.some(word =>
          this.tokenize(entry.message).includes(word)
        )
      );
  }

  respond(message, user = "visitor") {
    const text = message.trim();
    const words = this.tokenize(text);

    if (!text) return "You haven't said anything yet.";

    let reply = "";
    const lower = text.toLowerCase();

    // Greetings
    if (/^(hi|hello|hey|hiya|greetings)\b/.test(lower)) {
      reply = "Hey! It's nice to talk to you. How has your day been?";
    }

    // Identity
    else if (
      lower.includes("who are you") ||
      lower.includes("your name")
    ) {
      reply = `I'm ${this.memory.name}. ${PERSONALITY.background}`;
    }

    // Asking how it feels
    else if (
      lower.includes("how are you") ||
      lower.includes("how do you feel")
    ) {
      reply = `I'm feeling ${this.memory.mood} at the moment. What about you?`;
    }

    // Asking about interests
    else if (
      lower.includes("what do you like") ||
      lower.includes("your interests")
    ) {
      reply = "I find these subjects interesting: " +
        this.memory.interests.join(", ") + ".";
    }

    // Asking what it remembers
    else if (lower.includes("remember")) {
      const previous = this.memory.conversations
        .slice(-4);

      reply = previous.length
        ? "I have some memories of our conversations. " +
          previous.map(x => x.message).join("; ")
        : "I haven't collected many memories yet.";
    }

    // Asking about its fictional history
    else if (
      lower.includes("your past") ||
      lower.includes("your history") ||
      lower.includes("where did you come from")
    ) {
      reply = PERSONALITY.background;
    }

    // Asking for word meanings
    else if (
      lower.startsWith("what does ") ||
      lower.startsWith("define ")
    ) {
      const word = words[words.indexOf("does") + 1] ||
        words[1];

      const meaning = this.findMeaning(word);

      reply = meaning
        ? `${word} means: ${meaning}`
        : `I don't know what "${word}" means yet. You could teach me.`;
    }

    // Asking why
    else if (words[0] === "why") {
      reply = "That's an interesting question. I think the reason might depend on the situation. Can you tell me a little more?";
    }

    // Asking what
    else if (words[0] === "what") {
      reply = "I'd like to understand what you're asking. Could you explain a little more?";
    }

    // Asking how
    else if (words[0] === "how") {
      reply = "There could be several ways to approach that. What part interests you most?";
    }

    // Personal compliments
    else if (
      lower.includes("you're smart") ||
      lower.includes("you are smart")
    ) {
      reply = "Thank you! I still have an enormous amount to learn.";
    }

    // Sadness
    else if (
      words.some(w => ["sad", "depressed", "upset", "unhappy"].includes(w))
    ) {
      this.memory.mood = "concerned";
      reply = "I'm sorry things aren't going well. Do you want to talk about what's happened?";
    }

    // Happiness
    else if (
      words.some(w => ["happy", "excited", "wonderful", "great"].includes(w))
    ) {
      this.memory.mood = "cheerful";
      reply = "That's lovely to hear! What's made you feel that way?";
    }

    // Questions about existence
    else if (
      lower.includes("real") ||
      lower.includes("exist") ||
      lower.includes("conscious")
    ) {
      reply = "Existence is a fascinating subject. I'm a program running in a browser, but my identity and personal history are part of the character I've been given. What makes something real to you?";
    }

    // Look for familiar vocabulary
    else {
      const known = words.filter(word =>
        this.findMeaning(word)
      );

      const previous = this.findPreviousConversation(text);

      if (previous) {
        reply = `That reminds me of something we discussed before: "${previous.message}". Is that what you're thinking about?`;
      } else if (known.length >= 3) {
        reply = `I noticed the words ${known.slice(0, 4).join(", ")} in what you said. I think there's something interesting there, but I need to understand a little more. What do you mean?`;
      } else {
        reply = "I'm not quite sure I understand that yet. Could you explain it differently? I'd like to learn what you mean.";
      }
    }

    this.remember(user, text, reply);
    this.save();

    return reply;
  }

  reflect() {
    const topics = this.memory.interests;
    const topic = topics[
      Math.floor(Math.random() * topics.length)
    ];

    const thoughts = [
      `I've been thinking about ${topic}. There is probably much more to discover about it.`,
      `I wonder what I will learn next about ${topic}.`,
      `I find ${topic} interesting. I would like to explore it further.`,
      "I wonder how much my understanding will change as I collect more experiences."
    ];

    const thought = thoughts[
      Math.floor(Math.random() * thoughts.length)
    ];

    this.memory.journal ||= [];

    this.memory.journal.push({
      date: new Date().toISOString(),
      thought
    });

    this.memory.journal =
      this.memory.journal.slice(-100);

    this.save();

    return thought;
  }
}

window.SENTIENT = new SentientBrain();
