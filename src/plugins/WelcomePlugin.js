import { PluginBase } from '../core/PluginBase.js';

/**
 * Welcome screen plugin with customizable content
 */
export class WelcomePlugin extends PluginBase {
  constructor(jsPsych) {
    super(jsPsych);
    this.info = {
      name: 'welcome-plugin',
      parameters: {
        title: {
          type: 'string',
          required: true
        },
        message: {
          type: 'string',
          required: true
        },
        button_text: {
          type: 'string',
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

    const buttonText = trial.button_text || 'Continue';
    const startTime = performance.now();

    const html = `
      <div class="welcome-container" style="max-width: 800px; margin: 50px auto; text-align: center; padding: 20px;">
        <h1 style="font-size: 2.5em; margin-bottom: 20px; color: #333;">${trial.title}</h1>
        <p style="font-size: 1.2em; line-height: 1.6; margin-bottom: 30px; color: #666;">${trial.message}</p>
        <button id="welcome-continue-btn" class="jspsych-btn" style="font-size: 1.1em; padding: 15px 40px;">
          ${buttonText}
        </button>
      </div>
    `;

    display_element.innerHTML = html;

    display_element.querySelector('#welcome-continue-btn').addEventListener('click', () => {
      const endTime = performance.now();
      const rt = endTime - startTime;

      const data = this.createDataObject(trial, {
        rt: rt,
        title: trial.title
      });

      display_element.innerHTML = '';
      this.endTrial(data);
    });
  }
}
