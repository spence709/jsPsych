# jsPsych Experiment Framework

A modern, modular jsPsych framework with plugin system, Firebase integration, and comprehensive CI/CD pipeline.

## Features

- **Modular Plugin System**: Extensible architecture for creating custom experiment plugins
- **Firebase Integration**: Built-in support for data storage and real-time synchronization
- **Data Privacy**: Anonymization, consent management, and GDPR-compliant features
- **Modern Tooling**: Vite for fast development, TypeScript support, ESLint for code quality
- **CI/CD Pipeline**: Automated testing, linting, and deployment with GitHub Actions
- **Example Experiments**: Ready-to-use templates for common experimental paradigms

## Quick Start

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

This will start the development server at `http://localhost:3000`

### Build

```bash
npm run build
```

### Test

```bash
npm test
npm run test:watch  # Watch mode
```

### Lint

```bash
npm run lint
npm run lint:fix    # Auto-fix issues
```

## Project Structure

```
jsPsych/
├── src/
│   ├── core/              # Core framework classes
│   │   ├── PluginBase.js  # Base class for all plugins
│   │   ├── PluginManager.js # Plugin registration system
│   │   └── DataPrivacy.js # Privacy utilities
│   ├── firebase/          # Firebase integration
│   │   └── FirebaseConfig.js
│   ├── plugins/           # Built-in plugins
│   │   ├── WelcomePlugin.js
│   │   ├── ConsentPlugin.js
│   │   ├── SurveyPlugin.js
│   │   └── ReactionTimePlugin.js
│   ├── example/           # Example experiments
│   │   └── experiment.js
│   └── index.js           # Main entry point
├── .github/
│   └── workflows/         # CI/CD pipelines
│       ├── ci.yml
│       └── quality.yml
├── index.html             # Demo page
├── vite.config.js         # Vite configuration
├── tsconfig.json          # TypeScript configuration
├── .eslintrc.json         # ESLint configuration
└── package.json
```

## Core Concepts

### Plugin System

All plugins extend the `PluginBase` class:

```javascript
import { PluginBase } from './core/PluginBase.js';

export class MyPlugin extends PluginBase {
  constructor(jsPsych) {
    super(jsPsych);
    this.info = {
      name: 'my-plugin',
      parameters: {
        message: { type: 'string', required: true }
      }
    };
  }

  trial(display_element, trial) {
    // Your plugin logic here
  }
}
```

### Plugin Registration

Register plugins with the PluginManager:

```javascript
import { pluginManager } from './core/PluginManager.js';
import { MyPlugin } from './plugins/MyPlugin.js';

pluginManager.register('my-plugin', MyPlugin);
```

### Using Plugins in Experiments

```javascript
import { initJsPsych } from 'jspsych';
import { pluginManager } from './core/PluginManager.js';

const jsPsych = initJsPsych();

const timeline = [{
  type: pluginManager.createInstance('my-plugin', jsPsych),
  message: 'Hello, World!'
}];

jsPsych.run(timeline);
```

## Firebase Integration

### Setup

1. Create a Firebase project at https://console.firebase.google.com
2. Get your Firebase configuration
3. Create a `.env` file:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### Usage

```javascript
import { FirebaseConfig } from './firebase/FirebaseConfig.js';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

const firebase = new FirebaseConfig(firebaseConfig);

// Save experiment data
await firebase.saveExperimentData('experiment-1', participantId, data);

// Save trial data
await firebase.saveTrialData('experiment-1', participantId, trialData);

// Save consent
await firebase.saveConsent('experiment-1', participantId, consentRecord);
```

## Data Privacy

The framework includes built-in privacy features:

```javascript
import { DataPrivacy } from './core/DataPrivacy.js';

// Generate anonymous participant ID
const participantId = DataPrivacy.generateAnonymousId();

// Anonymize data
const anonymized = DataPrivacy.anonymizeData(data, ['email', 'ip_address']);

// Hash identifiers
const hashedId = DataPrivacy.hashIdentifier('user@example.com');

// Create consent record
const consent = DataPrivacy.createConsentRecord(participantId, true, {
  version: '1.0'
});

// Validate consent
const isValid = DataPrivacy.validateConsent(consent);
```

## Built-in Plugins

### WelcomePlugin

Display welcome screens with customizable content:

```javascript
{
  type: pluginManager.createInstance('welcome', jsPsych),
  title: 'Welcome',
  message: 'Thank you for participating!',
  button_text: 'Continue'
}
```

### ConsentPlugin

Collect informed consent with checkboxes:

```javascript
{
  type: pluginManager.createInstance('consent', jsPsych),
  consent_text: '<p>Study information...</p>',
  consent_version: '1.0',
  required_checkboxes: [
    'I am 18 years or older',
    'I agree to participate'
  ]
}
```

### SurveyPlugin

Create surveys with multiple question types:

```javascript
{
  type: pluginManager.createInstance('survey', jsPsych),
  preamble: '<h3>Demographics</h3>',
  questions: [
    {
      prompt: 'What is your age?',
      type: 'text',
      required: true
    },
    {
      prompt: 'Select your gender',
      type: 'radio',
      options: ['Male', 'Female', 'Other'],
      required: true
    }
  ]
}
```

### ReactionTimePlugin

Measure reaction times with keyboard responses:

```javascript
{
  type: pluginManager.createInstance('reaction-time', jsPsych),
  stimulus: '→',
  choices: ['ArrowLeft', 'ArrowRight'],
  correct_response: 'ArrowRight',
  trial_duration: 3000
}
```

## CI/CD Pipeline

The project includes GitHub Actions workflows for:

- **Linting**: ESLint checks on every push/PR
- **Type Checking**: TypeScript validation
- **Testing**: Automated test runs
- **Building**: Production builds
- **Deployment**: Automatic deployment to Firebase Hosting (on main branch)

### GitHub Secrets Required

- `FIREBASE_SERVICE_ACCOUNT`: Firebase service account JSON
- `FIREBASE_PROJECT_ID`: Your Firebase project ID

## Development Guidelines

### Code Style

- Use ES6+ features
- Follow ESLint rules (2-space indentation, single quotes)
- Add JSDoc comments for public APIs
- Keep functions small and focused

### Creating New Plugins

1. Extend `PluginBase`
2. Define plugin info (name, parameters)
3. Implement `trial()` method
4. Validate parameters
5. Register with PluginManager
6. Export from `index.js`

### Testing

Write tests for new plugins and utilities using Vitest:

```javascript
import { describe, it, expect } from 'vitest';
import { MyPlugin } from '../src/plugins/MyPlugin.js';

describe('MyPlugin', () => {
  it('should create instance', () => {
    const plugin = new MyPlugin(mockJsPsych);
    expect(plugin).toBeDefined();
  });
});
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

MIT License

## Support

For issues and questions, please open an issue on GitHub.

## Resources

- [jsPsych Documentation](https://www.jspsych.org/latest/)
- [Firebase Documentation](https://firebase.google.com/docs)
- [Vite Documentation](https://vitejs.dev/)
