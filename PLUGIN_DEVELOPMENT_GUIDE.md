# Plugin Development Guide

This guide will help you create custom plugins for the jsPsych Experiment Framework.

## Table of Contents

1. [Plugin Architecture](#plugin-architecture)
2. [Creating a Basic Plugin](#creating-a-basic-plugin)
3. [Plugin Parameters](#plugin-parameters)
4. [Data Collection](#data-collection)
5. [Advanced Features](#advanced-features)
6. [Best Practices](#best-practices)
7. [Testing Your Plugin](#testing-your-plugin)

## Plugin Architecture

All plugins in the framework extend the `PluginBase` class, which provides:

- Parameter validation
- Data object creation
- Trial management
- Integration with jsPsych core

### PluginBase Methods

- `constructor(jsPsych)`: Initialize plugin with jsPsych instance
- `trial(display_element, trial)`: Main plugin logic (must be implemented)
- `validateParameters(trial)`: Validate trial parameters
- `createDataObject(trial, additionalData)`: Create standardized data object
- `endTrial(data)`: End the trial and record data

## Creating a Basic Plugin

### Step 1: Create Plugin File

Create a new file in `src/plugins/`:

```javascript
// src/plugins/MyPlugin.js
import { PluginBase } from '../core/PluginBase.js';

export class MyPlugin extends PluginBase {
  constructor(jsPsych) {
    super(jsPsych);
    
    // Define plugin metadata
    this.info = {
      name: 'my-plugin',
      parameters: {
        // Define your parameters here
      },
      data: {
        // Define data properties that will be collected
      }
    };
  }

  trial(display_element, trial) {
    // Validate parameters
    const errors = this.validateParameters(trial);
    if (errors.length > 0) {
      console.error('Parameter validation errors:', errors);
      return;
    }

    // Your plugin logic here
    
    // End the trial
    const data = this.createDataObject(trial, {
      // Your custom data
    });
    this.endTrial(data);
  }
}
```

### Step 2: Register Plugin

```javascript
// In src/index.js or your experiment file
import { pluginManager } from './core/PluginManager.js';
import { MyPlugin } from './plugins/MyPlugin.js';

pluginManager.register('my-plugin', MyPlugin);
```

### Step 3: Use Plugin in Experiment

```javascript
import { initJsPsych } from 'jspsych';

const jsPsych = initJsPsych();

const timeline = [{
  type: pluginManager.createInstance('my-plugin', jsPsych),
  // Your parameters
}];

jsPsych.run(timeline);
```

## Plugin Parameters

Define parameters in the `info.parameters` object:

```javascript
this.info = {
  name: 'my-plugin',
  parameters: {
    message: {
      type: 'string',
      required: true
    },
    duration: {
      type: 'number',
      required: false
    },
    show_button: {
      type: 'boolean',
      required: false
    },
    options: {
      type: 'object',
      required: false
    }
  }
};
```

### Parameter Types

- `'string'`: Text values
- `'number'`: Numeric values
- `'boolean'`: True/false values
- `'object'`: Arrays or objects
- `'function'`: Function callbacks

### Parameter Validation

The `validateParameters()` method automatically checks:
- Required parameters are present
- Parameter types match definitions

```javascript
trial(display_element, trial) {
  const errors = this.validateParameters(trial);
  if (errors.length > 0) {
    console.error('Validation errors:', errors);
    return;
  }
  // Continue with trial
}
```

## Data Collection

### Basic Data Collection

Use `createDataObject()` to standardize data:

```javascript
const data = this.createDataObject(trial, {
  response: userResponse,
  rt: reactionTime,
  correct: isCorrect
});

this.endTrial(data);
```

This automatically includes:
- `plugin_name`: Name of the plugin
- `trial_index`: Current trial index
- `time_elapsed`: Total experiment time

### Timing Data

Track response times:

```javascript
trial(display_element, trial) {
  const startTime = performance.now();
  
  // Wait for response...
  
  const endTime = performance.now();
  const rt = endTime - startTime;
  
  const data = this.createDataObject(trial, { rt });
  this.endTrial(data);
}
```

## Advanced Features

### HTML Rendering

```javascript
trial(display_element, trial) {
  const html = `
    <div class="my-plugin-container">
      <h2>${trial.title}</h2>
      <p>${trial.message}</p>
      <button id="continue-btn">Continue</button>
    </div>
  `;
  
  display_element.innerHTML = html;
  
  display_element.querySelector('#continue-btn')
    .addEventListener('click', () => {
      this.endTrial(this.createDataObject(trial));
    });
}
```

### Keyboard Input

Use jsPsych's keyboard API:

```javascript
trial(display_element, trial) {
  const startTime = performance.now();
  
  const keyboardListener = (e) => {
    if (trial.valid_keys.includes(e.key)) {
      const rt = performance.now() - startTime;
      const data = this.createDataObject(trial, {
        response: e.key,
        rt: rt
      });
      this.endTrial(data);
    }
  };
  
  this.jsPsych.pluginAPI.getKeyboardResponse({
    callback_function: keyboardListener,
    valid_responses: trial.valid_keys,
    persist: false
  });
}
```

### Timeouts

```javascript
trial(display_element, trial) {
  let responded = false;
  
  const endTrial = () => {
    if (responded) return;
    responded = true;
    
    this.jsPsych.pluginAPI.cancelAllKeyboardResponses();
    clearTimeout(timeout);
    
    const data = this.createDataObject(trial, {
      response: null,
      timed_out: true
    });
    this.endTrial(data);
  };
  
  let timeout = null;
  if (trial.trial_duration) {
    timeout = setTimeout(endTrial, trial.trial_duration);
  }
}
```

### Media (Images, Audio, Video)

```javascript
trial(display_element, trial) {
  const html = `
    <img src="${trial.stimulus}" id="stimulus" style="max-width: 80%;">
    <div><button id="response-btn">Respond</button></div>
  `;
  
  display_element.innerHTML = html;
  
  // Wait for image to load
  const img = display_element.querySelector('#stimulus');
  img.onload = () => {
    // Show response button after image loads
    display_element.querySelector('#response-btn').style.display = 'block';
  };
}
```

## Best Practices

### 1. Clear Parameter Names

```javascript
// Good
{
  stimulus_text: 'Hello',
  response_timeout: 5000,
  show_feedback: true
}

// Avoid
{
  txt: 'Hello',
  time: 5000,
  fb: true
}
```

### 2. Provide Defaults

```javascript
trial(display_element, trial) {
  const buttonText = trial.button_text || 'Continue';
  const timeout = trial.timeout || 5000;
  const showFeedback = trial.show_feedback !== false;
}
```

### 3. Clean Up Resources

```javascript
trial(display_element, trial) {
  let timeout;
  
  const cleanup = () => {
    if (timeout) clearTimeout(timeout);
    this.jsPsych.pluginAPI.cancelAllKeyboardResponses();
    display_element.innerHTML = '';
  };
  
  const endTrial = () => {
    cleanup();
    this.endTrial(data);
  };
}
```

### 4. Responsive Design

```javascript
const html = `
  <div style="max-width: 800px; margin: 0 auto; padding: 20px;">
    <!-- Your content -->
  </div>
`;
```

### 5. Accessibility

```javascript
const html = `
  <button 
    id="response-btn"
    aria-label="Submit response"
    tabindex="0">
    Continue
  </button>
`;
```

### 6. Error Handling

```javascript
trial(display_element, trial) {
  try {
    // Plugin logic
  } catch (error) {
    console.error('Error in plugin:', error);
    this.endTrial(this.createDataObject(trial, {
      error: error.message
    }));
  }
}
```

## Testing Your Plugin

Create tests using Vitest:

```javascript
// tests/MyPlugin.test.js
import { describe, it, expect, vi } from 'vitest';
import { MyPlugin } from '../src/plugins/MyPlugin.js';

describe('MyPlugin', () => {
  const mockJsPsych = {
    finishTrial: vi.fn(),
    getProgress: () => ({ current_trial_global: 0 }),
    getTotalTime: () => 1000
  };
  
  it('should create instance', () => {
    const plugin = new MyPlugin(mockJsPsych);
    expect(plugin).toBeDefined();
    expect(plugin.info.name).toBe('my-plugin');
  });
  
  it('should validate required parameters', () => {
    const plugin = new MyPlugin(mockJsPsych);
    const errors = plugin.validateParameters({});
    expect(errors.length).toBeGreaterThan(0);
  });
  
  it('should accept valid parameters', () => {
    const plugin = new MyPlugin(mockJsPsych);
    const errors = plugin.validateParameters({
      message: 'Test message'
    });
    expect(errors.length).toBe(0);
  });
});
```

Run tests:

```bash
npm test
npm run test:watch  # Watch mode
```

## Example: Complete Custom Plugin

Here's a complete example of a custom rating scale plugin:

```javascript
// src/plugins/RatingScalePlugin.js
import { PluginBase } from '../core/PluginBase.js';

export class RatingScalePlugin extends PluginBase {
  constructor(jsPsych) {
    super(jsPsych);
    this.info = {
      name: 'rating-scale',
      parameters: {
        question: { type: 'string', required: true },
        min: { type: 'number', required: false },
        max: { type: 'number', required: false },
        min_label: { type: 'string', required: false },
        max_label: { type: 'string', required: false },
        step: { type: 'number', required: false }
      }
    };
  }

  trial(display_element, trial) {
    const errors = this.validateParameters(trial);
    if (errors.length > 0) {
      console.error('Parameter validation errors:', errors);
      return;
    }

    const min = trial.min || 0;
    const max = trial.max || 10;
    const step = trial.step || 1;
    const minLabel = trial.min_label || '';
    const maxLabel = trial.max_label || '';
    
    const startTime = performance.now();

    const html = `
      <div class="rating-scale-container" style="max-width: 600px; margin: 50px auto; padding: 20px;">
        <p class="rating-question" style="font-size: 1.2em; margin-bottom: 30px; text-align: center;">
          ${trial.question}
        </p>
        <div class="rating-labels" style="display: flex; justify-content: space-between; margin-bottom: 10px;">
          <span>${minLabel}</span>
          <span>${maxLabel}</span>
        </div>
        <input type="range" id="rating-slider" 
          min="${min}" max="${max}" step="${step}" 
          value="${(min + max) / 2}"
          style="width: 100%; height: 30px; margin-bottom: 20px;">
        <div id="rating-value" style="text-align: center; font-size: 1.5em; margin-bottom: 20px;">
          ${(min + max) / 2}
        </div>
        <button id="submit-rating" class="jspsych-btn" style="display: block; margin: 0 auto; padding: 12px 40px;">
          Submit
        </button>
      </div>
    `;

    display_element.innerHTML = html;

    const slider = display_element.querySelector('#rating-slider');
    const valueDisplay = display_element.querySelector('#rating-value');

    slider.addEventListener('input', (e) => {
      valueDisplay.textContent = e.target.value;
    });

    display_element.querySelector('#submit-rating').addEventListener('click', () => {
      const endTime = performance.now();
      const rt = endTime - startTime;
      const rating = parseFloat(slider.value);

      const data = this.createDataObject(trial, {
        question: trial.question,
        rating: rating,
        rt: rt
      });

      display_element.innerHTML = '';
      this.endTrial(data);
    });
  }
}
```

Register and use:

```javascript
import { pluginManager } from './core/PluginManager.js';
import { RatingScalePlugin } from './plugins/RatingScalePlugin.js';

pluginManager.register('rating-scale', RatingScalePlugin);

const timeline = [{
  type: pluginManager.createInstance('rating-scale', jsPsych),
  question: 'How confident are you in your answer?',
  min: 1,
  max: 7,
  min_label: 'Not at all confident',
  max_label: 'Very confident'
}];
```

## Next Steps

1. Study the built-in plugins for more examples
2. Check the jsPsych documentation for core API features
3. Test your plugin thoroughly
4. Share your plugin with the community!

## Resources

- [jsPsych Plugin Documentation](https://www.jspsych.org/latest/developers/plugin-development/)
- [jsPsych API Reference](https://www.jspsych.org/latest/reference/jspsych/)
- [Framework README](./README.md)
