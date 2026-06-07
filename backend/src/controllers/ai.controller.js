const openai = require("../config/openai");

// AI CHAT
exports.chatWithAI = async (req, res) => {
  try {
    const { message } = req.body;

    const completion = await openai.chat.completions.create({
      model: "gpt-4.1-mini",
      messages: [
        {
          role: "system",
          content: `
                You are an AI career assistant
                for a job platform.

                Help users with:
                - careers
                - resumes
                - interviews
                - jobs
                - salary guidance
                - professional advice
                `,
        },

        {
          role: "user",
          content: message,
        },
      ],
    });

    const reply = completion.choices[0].message.content;

    res.json({reply});
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "AI request failed",
    });
  }
};
