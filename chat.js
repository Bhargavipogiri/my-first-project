const knowledgeBase = {

  Mathematics: {
    "Addition": {
      definition: "Addition is the process of combining numbers.",
      explanation: "Addition is used to find the total when two or more numbers are put together.",
      example: "Example: 4 + 5 = 9",
      keyPoints: [
        "Uses + symbol",
        "Order does not matter",
        "Result is called sum"
      ]
    },

    "Subtraction": {
      definition: "Subtraction is the process of finding the difference between numbers.",
      explanation: "It tells how much one number is greater or smaller than another.",
      example: "Example: 9 − 4 = 5",
      keyPoints: [
        "Uses − symbol",
        "Order matters",
        "Result is called difference"
      ]
    },

    "Multiplication": {
      definition: "Multiplication is repeated addition.",
      explanation: "It is used to add the same number multiple times.",
      example: "Example: 3 × 4 = 12",
      keyPoints: [
        "Uses × symbol",
        "Order does not matter",
        "Result is called product"
      ]
    },

    "Division": {
      definition: "Division is sharing equally.",
      explanation: "It splits a number into equal parts.",
      example: "Example: 12 ÷ 3 = 4",
      keyPoints: [
        "Uses ÷ symbol",
        "Cannot divide by zero",
        "Result is called quotient"
      ]
    },

    "Fractions": {
      definition: "A fraction represents a part of a whole.",
      explanation: "It has numerator (top) and denominator (bottom).",
      example: "Example: 1/2 means one part out of two equal parts.",
      keyPoints: [
        "Proper fraction",
        "Improper fraction",
        "Mixed fraction"
      ]
    }
  },

  English: {
    "Noun": {
      definition: "A noun is a naming word.",
      explanation: "It names a person, place, animal, or thing.",
      example: "Example: boy, city, dog, book",
      keyPoints: [
        "Common noun",
        "Proper noun",
        "Collective noun",
        "Abstract noun"
      ]
    },

    "Verb": {
      definition: "A verb shows action or state.",
      explanation: "It tells what the subject is doing.",
      example: "Example: She runs fast.",
      keyPoints: [
        "Action verb",
        "Helping verb",
        "Main verb"
      ]
    },

    "Tenses": {
      definition: "Tense shows time of action.",
      explanation: "It tells whether action is past, present, or future.",
      example: "Example: I play, I played, I will play",
      keyPoints: [
        "Present tense",
        "Past tense",
        "Future tense"
      ]
    }
  },

  Science: {
    "Force": {
      definition: "Force is a push or pull.",
      explanation: "It can change the shape or motion of an object.",
      example: "Example: Pushing a door",
      keyPoints: [
        "Contact force",
        "Non-contact force",
        "Measured in Newtons"
      ]
    },

    "Motion": {
      definition: "Motion is change in position.",
      explanation: "An object is in motion when its position changes over time.",
      example: "Example: Moving car",
      keyPoints: [
        "Speed",
        "Velocity",
        "Acceleration"
      ]
    },

    "Photosynthesis": {
      definition: "Photosynthesis is the process by which plants make food.",
      explanation: "Plants use sunlight, carbon dioxide, and water.",
      example: "Occurs in green plants",
      keyPoints: [
        "Needs sunlight",
        "Produces oxygen",
        "Occurs in leaves"
      ]
    }
  },

  Social: {
    "History": {
      definition: "History is the study of past events.",
      explanation: "It helps us understand how people lived earlier.",
      example: "Example: Ancient civilizations",
      keyPoints: [
        "Written records",
        "Archaeology",
        "Timelines"
      ]
    },

    "Democracy": {
      definition: "Democracy is government by the people.",
      explanation: "People elect their representatives.",
      example: "Example: India",
      keyPoints: [
        "Voting",
        "Equality",
        "Rights"
      ]
    },

    "Geography": {
      definition: "Geography studies Earth and its features.",
      explanation: "It includes landforms, climate, and population.",
      example: "Example: Mountains, rivers",
      keyPoints: [
        "Physical geography",
        "Human geography",
        "Maps"
      ]
    }
  }
};


function sendMessage() {
    const input = document.getElementById("userInput");
    const message = input.value.trim();
    if (!message) return;

    addMessage(message, "user");
    input.value = "";

    const reply = getAnswer(message.toLowerCase());
    setTimeout(() => addMessage(reply, "bot"), 500);
}

function getAnswer(question) {
    question = question.toLowerCase();

    for (let subject in knowledgeBase) {
        for (let topic in knowledgeBase[subject]) {
            if (question.includes(topic.toLowerCase())) {
                const data = knowledgeBase[subject][topic];
                return `
${topic}
Definition: ${data.definition}

Explanation: ${data.explanation}

Example: ${data.example}

Key Points:
- ${data.keyPoints.join("\n- ")}
`;
            }
        }
    }

    return "I can explain Maths, English, Science, and Social topics. Please mention the topic name clearly.";
}


function addMessage(text, type) {
    const chat = document.getElementById("chatMessages");
    const div = document.createElement("div");
    div.className = `message ${type}`;
    div.textContent = text;
    chat.appendChild(div);
    chat.scrollTop = chat.scrollHeight;
}

function goBack() {
    window.location.href = "trail.html";
}
