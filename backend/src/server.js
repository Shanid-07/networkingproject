const express = require('express');
const { detectIntent } = require('./engine/intent');
const { dispatch } = require('./engine/dispatcher');
const { normalizeResponse } = require('./engine/normalizer');
const { runDecisionTree } = require('./engine/decision-tree');
const { runFortiGateGUIEngine } = require('./engine/fortigate-gui');

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ name: 'NetWise', status: 'running' });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.post('/api/assist', (req, res) => {
  const userInput = req.body.input;

  if (!userInput) {
    return res.status(400).json({ error: 'Input is required' });
  }

  const intent = detectIntent(userInput);

  let payload = {};

  // 🔥 FortiGate GUI overrides CLI engines
  if (intent.domain === 'fortigate') {
    payload = runFortiGateGUIEngine(intent, userInput) || {};
  } else {
    payload = dispatch(intent, userInput) || {};
  }

  // Attach decision tree for troubleshooting
  if (intent.mode === 'TROUBLESHOOTING') {
    payload.decision_tree = runDecisionTree(intent);
  }

  const response = normalizeResponse({ intent, payload });
  res.json(response);
});



app.listen(3001, () => {
  console.log('Backend running on http://localhost:3001');
});
