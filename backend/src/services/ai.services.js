const { GoogleGenAI } = require("@google/genai");
const z = require("zod");
const client = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GENAI_API_KEY,
});

const questionSchema = {
  type: "object",
  properties: {
    question: {
      type: "string",
      description: "interview question from candidate resume ",
    },
    intention: {
      type: "string",
      description: "Why the interviewer asks this question",
    },
    answer: {
      type: "string",
      description: "A strong sample answer",
    },
  },
  required: ["question", "intention", "answer"],
};
const skillGapSchema = {
  type: "object",
  properties: {
    skill: {
      type: "string",
      description: "The missing or weak skill identified in the resume.",
    },
    severity: {
      type: "string",
      description: "How important this skill gap is.",
      enum: ["low", "medium", "high"],
    },
  },
  required: ["skill", "severity"],
};

const preparationPlanSchema = {
  type: "object",
  properties: {
    day: {
      type: "integer",
      description: "which day i should lern this",
    },
    focus: {
      type: "string",
      description: "which topic i should focus",
    },
    task: {
      type: "array",
      description: "A list of tasks to complete on this day",
      items: {
        type: "string",
      },
    },
  },
  required: ["day", "focus", "task"],
};

const resumereportSchema = {
  type: "object",
  properties: {
    matchScore: {
      type: "number",
      description:
        "A score from 0 to 100 indicating how well the candidate's resume matches the job description.",
    },
    technicalQuestions: {
      type: "array",
      description:
        "A list of technical interview questions generated from the candidate's resume",
      items: questionSchema,
    },
    behavioralQuestions: {
      type: "array",
      description:
        "A list of behavioral interview questions generated from the candidate's resume",
      items: questionSchema,
    },
    skillGap: {
      type: "array",
      description:
        "A skill that the candidate is missing or needs to improve for the target job",
      items: skillGapSchema,
    },
    preparationPlan: {
      type: "array",
      description:
        "A step-by-step plan to help the candidate improve their skills and prepare for interviews.",
      items: preparationPlanSchema,
    },
  },
  required: [
    "matchScore",
    "technicalQuestions",
    "behavioralQuestions",
    "preparationPlan",
    "skillGap",
  ],
};
const resumereportZodSchema=z.fromJSONSchema(resumereportSchema)
async function genarateInterviewReport({
  resume,
  selfDescription,
  jobDescription,
}) {
  const prompt = `genarate a candidate report with this flowing details:
                Resume${resume}
                selfdescription${selfDescription}
                job description:${jobDescription}
`;
  // const response = await ai.models.generateContent({
  //   model: "gemini-3.5-flash",
  //   contents: prompt,
  //   config: {
  //     responseMimeType: "application/json",
  //     responseSchema: resumereportSchema,
  //   },
  // });
  // console.log(response.text);

  // const report = JSON.parse(response.text);

  // console.log(report);
  const interaction = await client.interactions.create({
    model:"gemini-3.6-flash",
    input:prompt,
    response_format: {
    type: 'text',
    mime_type: 'application/json',
    schema: resumereportSchema
  },
  })

  const report = resumereportZodSchema.parse(JSON.parse(interaction.output_text));
  return report
// console.log(recipe);

}
module.exports = genarateInterviewReport;
