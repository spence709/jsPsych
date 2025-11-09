# Quick Start Guide

Get your jsPsych experiment running in 5 minutes!

## Step 1: Install Dependencies (2 minutes)

```bash
cd "./jsPsych"
npm install
```

This installs jsPsych, Firebase, Vite, and all development tools.

## Step 2: Start the Demo (30 seconds)

```bash
npm run dev
```

Open http://localhost:3000 in your browser to see the example experiment with:
- Consent form
- Demographics survey
- Reaction time task
- Feedback collection

## Step 3: Customize Your Experiment (1-2 minutes)

Edit `src/example/experiment.js` to modify:

### Change Welcome Message
```javascript
const welcome = {
  type: pluginManager.createInstance('welcome', jsPsych),
  title: 'Your Study Title Here',
  message: 'Your custom welcome message...',
  button_text: 'Start'
};
```

### Modify Survey Questions
```javascript
const demographics = {
  type: pluginManager.createInstance('survey', jsPsych),
  questions: [
    {
      prompt: 'Your question here?',
      type: 'radio',
      options: ['Option 1', 'Option 2', 'Option 3'],
      required: true
    }
  ]
};
```

### Adjust Reaction Time Task
```javascript
const trial = {
  type: pluginManager.createInstance('reaction-time', jsPsych),
  stimulus: '→',
  choices: ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'],
  trial_duration: 3000
};
```

## Step 4: Test Your Changes

The dev server automatically reloads when you save changes. Just refresh your browser!

## Step 5: Build for Production (30 seconds)

```bash
npm run build
```

Your production files will be in the `dist/` folder.

## Optional: Firebase Setup (5 minutes)

To save data to Firebase:

1. **Create Firebase project**: https://console.firebase.google.com
2. **Copy `.env.example` to `.env`**
3. **Add Firebase credentials to `.env`**:
   ```env
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_PROJECT_ID=your_project_id
   # ... other credentials
   ```
4. **Use Firebase in your experiment**:
   ```javascript
   import { FirebaseConfig } from './firebase/FirebaseConfig.js';
   
   const firebase = new FirebaseConfig({
     apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
     projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
     // ... other config
   });
   
   // Save data
   await firebase.saveExperimentData('study-1', participantId, data);
   ```

## Common Tasks

### Run Tests
```bash
npm test
```

### Check Code Quality
```bash
npm run lint
```

### Fix Linting Issues
```bash
npm run lint:fix
```

### Type Check
```bash
npm run typecheck
```

## Creating Your First Custom Plugin

1. **Create plugin file**: `src/plugins/MyPlugin.js`
   ```javascript
   import { PluginBase } from '../core/PluginBase.js';
   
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
       display_element.innerHTML = `<p>${trial.message}</p>`;
       setTimeout(() => {
         this.endTrial(this.createDataObject(trial));
       }, 2000);
     }
   }
   ```

2. **Register plugin**:
   ```javascript
   import { MyPlugin } from './plugins/MyPlugin.js';
   pluginManager.register('my-plugin', MyPlugin);
   ```

3. **Use in experiment**:
   ```javascript
   const trial = {
     type: pluginManager.createInstance('my-plugin', jsPsych),
     message: 'Hello, World!'
   };
   timeline.push(trial);
   ```

## Need Help?

- **Full documentation**: See `README.md`
- **Plugin development**: See `PLUGIN_DEVELOPMENT_GUIDE.md`
- **Contributing**: See `CONTRIBUTING.md`
- **Project overview**: See `PROJECT_SETUP.md`

## Project Structure at a Glance

```
src/
├── core/              # Framework core (PluginBase, PluginManager, DataPrivacy)
├── firebase/          # Firebase integration
├── plugins/           # Built-in plugins (Welcome, Consent, Survey, ReactionTime)
├── example/           # Example experiment (start here!)
└── index.js           # Main exports

index.html             # Demo page (loads example experiment)
package.json           # Dependencies and scripts
```

## Available Built-in Plugins

1. **welcome**: Welcome/instruction screens
2. **consent**: Informed consent forms
3. **survey**: Multi-question surveys
4. **reaction-time**: RT tasks with keyboard responses

## Next Steps

1. ✅ Run the demo
2. ✅ Modify the example experiment
3. ✅ Create your own plugin (optional)
4. ✅ Set up Firebase (optional)
5. ✅ Build for production
6. ✅ Deploy!

That's it! You're ready to create psychological experiments with jsPsych!
