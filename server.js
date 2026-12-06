require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");
const { GoogleGenAI } = require("@google/genai");

const app = express();
const port = Number(process.env.PORT) || 3000;
const publicDirectory = path.join(__dirname, "public");
const maxMessages = 20;
const maxMessageLength = 4000;
const responseLanguages = {
  en: "English",
  kn: "Kannada",
  hi: "Hindi",
};
const symptomNames = {
  headache: "headache",
  fever: "fever",
  cough: "cough",
  sore_throat: "sore throat",
  stomach_discomfort: "stomach discomfort",
  fatigue: "fatigue",
  dizziness: "dizziness",
};
const symptomDurations = {
  less_than_day: "less than one day",
  one_to_three_days: "1 to 3 days",
  four_to_seven_days: "4 to 7 days",
  more_than_week: "more than one week",
  unsure: "unsure",
};
const wellnessCategories = {
  general: "general wellness",
  nutrition: "nutrition",
  sleep: "sleep and rest",
  fitness: "physical activity",
  hygiene: "personal hygiene",
};

const gemini = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })
  : null;

function toGeminiSchema(schema) {
  if (Array.isArray(schema)) return schema.map(toGeminiSchema);
  if (!schema || typeof schema !== "object") return schema;

  const converted = { ...schema };
  if (typeof converted.type === "string") {
    converted.type = converted.type.toUpperCase();
  }
  if (converted.properties) {
    converted.properties = Object.fromEntries(
      Object.entries(converted.properties).map(([key, value]) => [
        key,
        toGeminiSchema(value),
      ])
    );
  }
  if (converted.items) converted.items = toGeminiSchema(converted.items);
  return converted;
}

async function generateGeminiText({
  systemInstruction,
  contents,
  maxOutputTokens,
  responseSchema,
}) {
  if (!gemini) throw new Error("GEMINI_API_KEY is missing from .env");

  const result = await gemini.models.generateContent({
    model: process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",
    contents,
    config: {
      systemInstruction,
      maxOutputTokens,
      ...(responseSchema
        ? {
            responseMimeType: "application/json",
            responseSchema: toGeminiSchema(responseSchema),
          }
        : {}),
    },
  });

  return result.text || "";
}


const safetyInstructions = `You are HealthBot, a healthcare information assistant.

- Provide general health information in simple language.
- Do not diagnose or claim to cure medical conditions.
- Do not prescribe medicines, recommend specific dosages, or advise starting, stopping, or changing prescribed medicines.
- Encourage users to consult a qualified healthcare professional for personal medical advice.
- If a user describes an emergency or severe symptoms, advise them to seek emergency medical help immediately.
- Always use the user's selected response language: English, Hindi, or Kannada.`;


app.use("/vendor", express.static(path.join(__dapp.disable("x-powered-by");

app.use(cors({
  origin: "https://health-bot-eign.vercel.app"
}));

app.use(express.json({ limit: "32kb" }));

app.use("/vendor", express.static(path.join(__dirname, "node_modules", "jspdf", "dist")));

app.use(express.static(publicDirectory));

app.get("/api/health", (_request, response) => {
  response.json({ status: "ok" });
});

app.post("/api/chat", async (request, response) => {
  const { messages, language = "en" } = request.body || {};

  if (typeof language !== "string" || !Object.hasOwn(responseLanguages, language)) {
    return response.status(400).json({
      error: "Choose a supported response language: English, Kannada, or Hindi.",
    });
  }

  if (!Array.isArray(messages) || messages.length === 0 || messages.length > maxMessages) {
    return response.status(400).json({
      error: `Send between 1 and ${maxMessages} conversation messages.`,
    });
  }

  const validMessages = messages.every(
    (message) =>
      message &&
      ["user", "assistant"].includes(message.role) &&
      typeof message.content === "string" &&
      message.content.trim().length > 0 &&
      message.content.length <= maxMessageLength,
  );

  if (!validMessages || messages[messages.length - 1].role !== "user") {
    return response.status(400).json({
      error: "Messages must contain valid user and assistant text, ending with a user message.",
    });
  }

  if (!gemini) {
    return response.status(503).json({
      error: "The chatbot is not configured yet. Add GEMINI_API_KEY to the server's .env file.",
    });
  }

  try {
    const answer = await generateGeminiText({
      systemInstruction: `${safetyInstructions}\n\nThe selected response language is ${responseLanguages[language]}. Use it consistently for this response and follow-up questions.\n\nFor this chat reply, answer the user's question directly in 2 to 4 short sentences at most. Use simple, everyday words, avoid long paragraphs or extra explanation, and give more detail only when the user asks for it.`,
      contents: messages.map(({ role, content }) => ({
        role: role === "assistant" ? "model" : "user",
        parts: [{ text: content.trim() }],
      })),
      maxOutputTokens: 300,
    });

    if (!answer.trim()) {
      console.error("Gemini returned no text output.");
      return response.status(502).json({
        error: "HealthBot received an empty response. Please try again.",
      });
    }

    return response.json({ answer: answer.trim() });
  } catch (error) {
    console.error("Gemini chat request failed:", error.message);
    return response.status(502).json({
      error: "HealthBot is temporarily unavailable. Check your connection and try again.",
    });
  }
});

app.post("/api/symptom-check", async (request, response) => {
  const { description, symptoms, duration, language = "en" } = request.body || {};
  const validLanguage = typeof language === "string" && Object.hasOwn(responseLanguages, language);
  const validDescription =
    typeof description === "string" && description.length <= 2000;
  const validSymptoms =
    Array.isArray(symptoms) &&
    symptoms.length <= Object.keys(symptomNames).length &&
    symptoms.every((symptom) => typeof symptom === "string" && Object.hasOwn(symptomNames, symptom)) &&
    new Set(symptoms).size === symptoms.length;
  const validDuration = typeof duration === "string" && Object.hasOwn(symptomDurations, duration);

  if (!validLanguage || !validDescription || !validSymptoms || !validDuration) {
    return response.status(400).json({
      error: "Provide a supported language, symptom description, selected symptoms, and duration.",
    });
  }
  if (!description.trim() && symptoms.length === 0) {
    return response.status(400).json({
      error: "Describe your symptoms or select at least one common symptom.",
    });
  }
  if (!gemini) {
    return response.status(503).json({
      error: "The chatbot is not configured yet. Add GEMINI_API_KEY to the server's .env file.",
    });
  }

  const instructions = `${safetyInstructions}

For this symptom checker, provide general educational context only, not a diagnosis. Do not prescribe medication, give medication dosages, or recommend starting, stopping, or changing medicines. Explain that common explanations are possibilities and are not exhaustive. Give only low-risk general self-care suggestions when appropriate. Explain when to contact a qualified healthcare professional. Provide at least one concise item in each list.

Triage safely: identify any potentially urgent or emergency features in the user's description and clearly recommend immediate local emergency services when warranted. Do not falsely reassure, rule out serious conditions, say that the case is "not urgent," or imply that an absence of listed warning signs means the user is safe. If the information is insufficient, say so and recommend professional assessment as appropriate. Always include a concise warning that severe, rapidly worsening, or concerning symptoms need urgent medical attention, and state that remote text screening cannot determine urgency with certainty.

Respond in ${responseLanguages[language]}. Return the requested structured fields in that language, using short, plain-language list items.`;
  const symptomInput = JSON.stringify({
    description: description.trim(),
    selectedSymptoms: symptoms.map((symptom) => symptomNames[symptom]),
    duration: symptomDurations[duration],
  });
  const assessmentSchema = {
    type: "object",
    properties: {
      possibleExplanations: {
        type: "array",
        items: { type: "string" },
      },
      wellnessGuidance: {
        type: "array",
        items: { type: "string" },
      },
      professionalCare: {
        type: "array",
        items: { type: "string" },
      },
      urgentCareGuidance: { type: "string" },
    },
    required: ["possibleExplanations", "wellnessGuidance", "professionalCare", "urgentCareGuidance"],
    additionalProperties: false,
  };

  try {
    const answer = await generateGeminiText({
      systemInstruction: instructions,
      contents: [{ role: "user", parts: [{ text: symptomInput }] }],
      maxOutputTokens: 900,
      responseSchema: assessmentSchema,
    });
    let assessment;
    try {
      assessment = JSON.parse(answer || "");
    } catch {
      console.error("Gemini returned an invalid symptom assessment format.");
      return response.status(502).json({
        error: "HealthBot received an incomplete assessment. Please try again.",
      });
    }

    const validAssessment =
      assessment &&
      Array.isArray(assessment.possibleExplanations) &&
      assessment.possibleExplanations.length > 0 &&
      assessment.possibleExplanations.every((item) => typeof item === "string") &&
      Array.isArray(assessment.wellnessGuidance) &&
      assessment.wellnessGuidance.length > 0 &&
      assessment.wellnessGuidance.every((item) => typeof item === "string") &&
      Array.isArray(assessment.professionalCare) &&
      assessment.professionalCare.length > 0 &&
      assessment.professionalCare.every((item) => typeof item === "string") &&
      typeof assessment.urgentCareGuidance === "string" &&
      assessment.urgentCareGuidance.trim().length > 0;
    if (!validAssessment) {
      console.error("Gemini returned incomplete symptom assessment fields.");
      return response.status(502).json({
        error: "HealthBot received an incomplete assessment. Please try again.",
      });
    }
    return response.json({ assessment });
  } catch (error) {
    console.error("Unable to reach Gemini for symptom assessment:", error.message);
    return response.status(502).json({
      error: "HealthBot is temporarily unavailable. Check your connection and try again.",
    });
  }
});

app.post("/api/health-tip", async (request, response) => {
  const { category, language = "en" } = request.body || {};
  const validLanguage = typeof language === "string" && Object.hasOwn(responseLanguages, language);
  const validCategory = typeof category === "string" && Object.hasOwn(wellnessCategories, category);

  if (!validLanguage || !validCategory) {
    return response.status(400).json({
      error: "Choose a supported language and health tip category.",
    });
  }
  if (!gemini) {
    return response.status(503).json({
      error: "The chatbot is not configured yet. Add GEMINI_API_KEY to the server's .env file.",
    });
  }

  const instructions = `You are HealthBot, an AI assistant that creates general health education content.
Generate one concise, practical wellness tip for the requested topic in ${responseLanguages[language]}.
Include a short title and a clear explanation of 1 to 3 sentences. Keep the guidance broadly applicable and low-risk.
Do not diagnose, assess personal symptoms, recommend medicines or dosages, or suggest changing prescribed treatment.
Do not imply that a wellness tip replaces advice from a qualified healthcare professional. Avoid unsupported claims and shame-based language.`;
  const tipSchema = {
    type: "object",
    properties: {
      title: { type: "string" },
      explanation: { type: "string" },
    },
    required: ["title", "explanation"],
    additionalProperties: false,
  };

  try {
    const answer = await generateGeminiText({
      systemInstruction: instructions,
      contents: [{
        role: "user",
        parts: [{ text: `Create a tip about ${wellnessCategories[category]}.` }],
      }],
      maxOutputTokens: 300,
      responseSchema: tipSchema,
    });
    let tip;
    try {
      tip = JSON.parse(answer || "");
    } catch {
      console.error("Gemini returned an invalid health tip format.");
      return response.status(502).json({
        error: "HealthBot received an incomplete health tip. Please try again.",
      });
    }

    if (
      !tip ||
      typeof tip.title !== "string" ||
      !tip.title.trim() ||
      tip.title.length > 120 ||
      typeof tip.explanation !== "string" ||
      !tip.explanation.trim() ||
      tip.explanation.length > 600
    ) {
      console.error("Gemini returned incomplete health tip fields.");
      return response.status(502).json({
        error: "HealthBot received an incomplete health tip. Please try again.",
      });
    }

    return response.json({
      tip: {
        title: tip.title.trim(),
        explanation: tip.explanation.trim(),
      },
    });
  } catch (error) {
    console.error("Unable to reach Gemini for a health tip:", error.message);
    return response.status(502).json({
      error: "HealthBot is temporarily unavailable. Check your connection and try again.",
    });
  }
});

app.get("*", (_request, response) => {
  response.sendFile(path.join(publicDirectory, "index.html"));
});

app.listen(port, () => {
  console.log(`HealthBot is running at http://localhost:${port}`);
});
