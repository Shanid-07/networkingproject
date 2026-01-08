// engine/response.js
function buildResponse(topic, payload) {
  return {
    Summary: `${topic} response generated`,
    Commands: payload,
    Verification: [],
    Troubleshooting: [],
    CommonMistakes: [],
    InterviewNotes: []
  };
}

module.exports = { buildResponse };
