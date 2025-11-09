import { PluginBase } from '../core/PluginBase.js';

/**
 * Reaction time task plugin
 */
export class ReactionTimePlugin extends PluginBase {
  constructor(jsPsych) {
    super(jsPsych);
    this.info = {
      name: 'reaction-time-plugin',
      parameters: {
        stimulus: {
          type: 'string',
          required: true
        },
        choices: {
          type: 'object',
          required: true
        },
        stimulus_duration: {
          type: 'number',
          required: false
        },
        trial_duration: {
          type: 'number',
          required: false
        },
        response_ends_trial: {
          type: 'boolean',
          required: false
        }
      }
    };
  }

  trial(display_element, trial) {
    const errors = this.validateParameters(trial);
    if (errors.length > 0) {
      console.error('Parameter validation errors:', errors);
      return;
    }

    const responseEndsTrial = trial.response_ends_trial !== false;
    const startTime = performance.now();
    let response = {
      rt: null,
      key: null
    };

    const html = `
      <div class="reaction-time-container" style="text-align: center; padding: 50px;">
        <div class="stimulus" style="font-size: 3em; margin: 50px 0;">
          ${trial.stimulus}
        </div>
        <div class="instructions" style="margin-top: 30px; color: #666;">
          Press one of the following keys: ${trial.choices.join(', ')}
        </div>
      </div>
    `;

    display_element.innerHTML = html;

    const keyboardListener = (e) => {
      if (trial.choices.includes(e.key)) {
        response.rt = performance.now() - startTime;
        response.key = e.key;
        
        if (responseEndsTrial) {
          endTrial();
        }
      }
    };

    const endTrial = () => {
      this.jsPsych.pluginAPI.cancelAllKeyboardResponses();
      
      if (stimulusTimeout) {
        clearTimeout(stimulusTimeout);
      }
      if (trialTimeout) {
        clearTimeout(trialTimeout);
      }

      const data = this.createDataObject(trial, {
        rt: response.rt,
        response: response.key,
        stimulus: trial.stimulus,
        correct: trial.correct_response ? response.key === trial.correct_response : null
      });

      display_element.innerHTML = '';
      this.endTrial(data);
    };

    this.jsPsych.pluginAPI.getKeyboardResponse({
      callback_function: keyboardListener,
      valid_responses: trial.choices,
      persist: false
    });

    let stimulusTimeout = null;
    if (trial.stimulus_duration) {
      stimulusTimeout = setTimeout(() => {
        display_element.querySelector('.stimulus').style.visibility = 'hidden';
      }, trial.stimulus_duration);
    }

    let trialTimeout = null;
    if (trial.trial_duration) {
      trialTimeout = setTimeout(() => {
        endTrial();
      }, trial.trial_duration);
    }
  }
}
