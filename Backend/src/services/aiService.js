const {GoogleGenAI }= require('@google/genai');
const {z} = require('zod');
const {zodToJsonSchema} = require('zod-to-json-schema');

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY
});


// async function invokeGeminiAi(){
//     const response = await ai.models.generateContent({
//         model: 'gemini-2.5-flash',
//         contents:"Hello gemini ! Explain is ai still required when it is consuming so much fresh water ?"
// })
//     console.log(response.text);
// }
const interviewReportSchema = z.object({  
    matchScore:z.number().describe("A score between 0 and 100 indicating how well the candidate matches the job description."),       // this is for ai to understand what kind of response we want from it, we will convert this schema to json schema and send it to ai as part of prompt
    technicalQuestions: z.array(z.object({
        question: z.string().describe("The technical questions can be asked in the interview"),
        intention: z.string().describe("The intention of interviewer behind asking the question"),
        answer: z.string().describe("How to answer the question, what points to be covered in answer , what is the approach to solve the problem etc.")
    })).describe("Technical questions that can be asked in the interview, along with the intention behind asking the question and how to answer it."),
    behavioralQuestions: z.array(z.object({
        question: z.string().describe("The behavioral questions can be asked in the interview"),
        intention: z.string().describe("The intention of interviewer behind asking the question"),
        answer: z.string().describe("How to answer the question, what points to be covered in answer , what is the approach to solve the problem etc.")
    })).describe("Behavioral questions that can be asked in the interview, along with the intention behind asking the question and how to answer it."),
    skillGaps: z.array(z.object({
        skill: z.string().describe("The skill that the candidate is lacking and needs improvement"),
        severity: z.enum(['low', 'medium', 'high']).describe("The severity of the skill gap, indicating how critical it is for the candidate to improve in that area")
    })).describe("The skill gaps that the candidate has, along with the severity of each gap."),
    preparationPlan: z.array(z.object({
    day: z.number().describe("The day number in the preparation plan, indicating the sequence of the plan"),
    focus: z.string().describe("The main focus or topic for that day in the preparation plan"),
    tasks: z.array(z.string()).describe("The specific tasks or activities that the candidate should undertake on that day to prepare for the interview")
    })).describe("The preparation plan for the candidate, outlining the daily focus and tasks to be completed in order to prepare for the interview.")
});

async function generateInterviewReport({resume,selfDescription,jobDescription}){
    const prompt = ` 
You are an experienced technical interviewer and hiring manager.

Analyze the candidate's profile against the job description and generate a detailed interview preparation report.

## Candidate Information

### Resume
${resume}

### Self Description
${selfDescription}

### Job Description
${jobDescription}

## Instructions

1. Carefully compare the candidate's experience, projects, skills, and achievements with the job requirements.

2. Generate a realistic match score between 0 and 100 based on:
   - Technical skills alignment
   - Relevant work experience
   - Project relevance
   - Domain knowledge
   - Communication and leadership indicators
   - Missing requirements

3. Technical Questions:
   - Generate 10-15 highly probable technical interview questions.
   - Questions should be tailored to the candidate's background and the job description.
   - Include both conceptual and practical questions.
   - If projects are mentioned, generate project-based questions.
   - If backend technologies are mentioned, include system design, API, database, authentication, scalability, and debugging questions where relevant.

4. Behavioral Questions:
   - Generate 5-8 realistic behavioral questions.
   - Focus on teamwork, ownership, communication, conflict resolution, leadership, learning ability, and problem-solving.
   - Questions should reflect what interviewers commonly ask for this role.

5. For every question provide:
   - Question
   - Interviewer's intention
   - Ideal answer approach
   - Key points candidate should cover
   - Common mistakes to avoid

6. Skill Gaps:
   - Identify genuine gaps between the candidate profile and the job requirements.
   - Do not invent gaps.
   - Assign severity:
     - high = critical hiring blocker
     - medium = important but learnable
     - low = nice-to-have improvement

7. Preparation Plan:
   - Create a practical 7-day preparation plan.
   - Prioritize high severity gaps first.
   - Include specific study topics, practice exercises, mock interview tasks, and revision activities.

8. Be objective and realistic.
   - Do not inflate the match score.
   - Do not provide generic questions.
   - Tailor every section to the provided resume and job description.

Generate the response strictly according to the provided JSON schema.
`;
    // Generate JSON schema with proper configuration to avoid "undefined schema" errors
    const jsonSchema = zodToJsonSchema(interviewReportSchema, {
        target: "jsonSchema7",
        topLevel: true
    });

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        generationConfig: {
            responseMimeType: 'application/json',
            responseSchema: jsonSchema
        }
    })

    // Extract JSON from markdown code blocks if present
    let jsonText = response.text;
    const jsonMatch = jsonText.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (jsonMatch) {
        jsonText = jsonMatch[1].trim();
    }

    console.log(JSON.parse(jsonText));
    return JSON.parse(jsonText);
}

module.exports = generateInterviewReport;

