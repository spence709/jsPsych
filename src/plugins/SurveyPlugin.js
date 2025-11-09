import { PluginBase } from '../core/PluginBase.js';

/**
 * Survey plugin for collecting participant responses
 */
export class SurveyPlugin extends PluginBase {
  constructor(jsPsych) {
    super(jsPsych);
    this.info = {
      name: 'survey-plugin',
      parameters: {
        questions: {
          type: 'object',
          required: true
        },
        preamble: {
          type: 'string',
          required: false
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

    const buttonText = trial.button_text || 'Submit';
    const startTime = performance.now();

    let html = '<div class="survey-container" style="max-width: 800px; margin: 30px auto; padding: 20px;">';
    
    if (trial.preamble) {
      html += `<div class="survey-preamble" style="margin-bottom: 30px; font-size: 1.1em;">${trial.preamble}</div>`;
    }

    html += '<form id="survey-form">';
    
    trial.questions.forEach((question, index) => {
      html += `<div class="survey-question" style="margin-bottom: 25px;">`;
      html += `<label style="display: block; margin-bottom: 10px; font-weight: bold;">${question.prompt}</label>`;
      
      if (question.type === 'text') {
        html += `<input type="text" name="q${index}" class="survey-input" style="width: 100%; padding: 8px; font-size: 1em;" ${question.required ? 'required' : ''}>`;
      } else if (question.type === 'textarea') {
        html += `<textarea name="q${index}" rows="4" class="survey-input" style="width: 100%; padding: 8px; font-size: 1em;" ${question.required ? 'required' : ''}></textarea>`;
      } else if (question.type === 'radio') {
        question.options.forEach((option, optIndex) => {
          html += `
            <div style="margin: 5px 0;">
              <input type="radio" name="q${index}" value="${option}" id="q${index}_${optIndex}" ${question.required ? 'required' : ''}>
              <label for="q${index}_${optIndex}" style="margin-left: 5px;">${option}</label>
            </div>
          `;
        });
      } else if (question.type === 'checkbox') {
        question.options.forEach((option, optIndex) => {
          html += `
            <div style="margin: 5px 0;">
              <input type="checkbox" name="q${index}" value="${option}" id="q${index}_${optIndex}">
              <label for="q${index}_${optIndex}" style="margin-left: 5px;">${option}</label>
            </div>
          `;
        });
      }
      
      html += '</div>';
    });

    html += `<button type="submit" class="jspsych-btn" style="font-size: 1.1em; padding: 12px 30px; margin-top: 20px;">${buttonText}</button>`;
    html += '</form></div>';

    display_element.innerHTML = html;

    display_element.querySelector('#survey-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const endTime = performance.now();
      const rt = endTime - startTime;

      const responses = {};
      const formData = new FormData(e.target);
      
      trial.questions.forEach((question, index) => {
        if (question.type === 'checkbox') {
          responses[`q${index}`] = formData.getAll(`q${index}`);
        } else {
          responses[`q${index}`] = formData.get(`q${index}`);
        }
      });

      const data = this.createDataObject(trial, {
        rt: rt,
        responses: responses
      });

      display_element.innerHTML = '';
      this.endTrial(data);
    });
  }
}
