# 🕸️ AgentWeave

**Intelligent Agent Coordination Analysis — Map, Diagnose and Optimize.**

AgentWeave is a local-first diagnostic application designed to analyze multi-agent AI workflows, identify coordination failures, visualize dependencies and evaluate workflow health.

## ✨ Features

- JSON-based workflow import
- Interactive geometric agent network visualization
- Clickable agent and handoff inspectors
- Graph zoom, pan and fit controls
- Failed handoff detection
- Missing output detection
- Circular dependency analysis
- Execution bottleneck identification
- Rule-based workflow health scoring
- Interactive execution timeline
- Diagnostic report export
- Swiss Crimson interface with floating navigation
- No paid APIs or external dependencies

## 📸 Screenshots

### Welcome Screen
![Welcome Screen](screenshots/welcome.png)

### Workflow Map
![Workflow Map](screenshots/workflow-map.png)

### Agent Inspector
![Agent Inspector](screenshots/agent-inspector.png)

### Workflow Runbook
![Runbook](screenshots/runbook.png)

### Issue Diagnostics
![Diagnostics](screenshots/diagnostics.png)

### Report Export
![Export](screenshots/export.png)

## 🛠️ Technology Stack

- HTML5
- CSS3
- JavaScript
- SVG Network Visualization
- Tarjan's Strongly Connected Components Algorithm
- Node.js for Automated Testing

## 🚀 Getting Started

1. Clone the repository:

   ```bash
   git clone https://github.com/Mukund-VSB/agentweave.git
   ```

2. Open the project folder.
3. Launch `index.html` using a browser or VS Code Live Server.
4. Import a workflow JSON file.
5. Explore the agent network and diagnostic results.

No external dependencies or installation required.

## 📄 Supported JSON Format

```json
{
  "name": "Example Workflow",
  "agents": [
    {
      "id": "A1",
      "name": "Research",
      "role": "research",
      "status": "success"
    },
    {
      "id": "A2",
      "name": "Review",
      "role": "review",
      "status": "success"
    }
  ],
  "handoffs": [
    {
      "from": "A1",
      "to": "A2",
      "status": "success",
      "start": 0,
      "duration": 8.5
    }
  ]
}
```

A complete sample workflow is included for demonstration.

## 🧪 Testing

Run the automated diagnostic engine tests:

```bash
node test.js
```

Run the interface rendering tests:

```bash
node test_ui.js
```

## 🌐 Real-World Applications

- Multi-agent AI workflow diagnostics
- AgentOps and AI observability
- Dependency analysis
- AI execution failure investigation
- Workflow performance analysis
- AI system reliability engineering

## 📚 Industry Motivation

Inspired by Microsoft Research's discussions of coordination challenges in multi-agent AI systems in the New Future of Work Report 2026.

## 📌 Limitations

AgentWeave performs offline analysis of imported workflow records. It does not directly execute or control AI agents.

The health score is a rule-based heuristic, and detected circular dependencies may represent intentional feedback loops.

## 👨‍💻 Developer

**Mukund B**

[GitHub Profile](https://github.com/Mukund-VSB)

---

Built to make every agent connection count.