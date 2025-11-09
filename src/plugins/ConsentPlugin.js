import { PluginBase } from '../core/PluginBase.js';
import { DataPrivacy } from '../core/DataPrivacy.js';

/**
 * Consent form plugin with privacy features
 */
export class ConsentPlugin extends PluginBase {
  constructor(jsPsych) {
    super(jsPsych);
    this.info = {
      name: 'consent-plugin',
      parameters: {
        consent_text: {
          type: 'string',
          required: true
        },
        consent_version: {
          type: 'string',
          required: false
        },
        required_checkboxes: {
          type: 'object',
          required: false
        },
        button_text_accept: {
          type: 'string',
          required: false
        },
        button_text_decline: {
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

    const acceptText = trial.button_text_accept || 'I Agree';
    const declineText = trial.button_text_decline || 'I Decline';
    const startTime = performance.now();

    let html = `
      <div class="consent-container" style="max-width: 800px; margin: 30px auto; padding: 20px;">
        <h2 style="text-align: center; margin-bottom: 20px;">Informed Consent</h2>
        <div class="consent-text" style="border: 1px solid #ccc; padding: 20px; height: 400px; overflow-y: scroll; margin-bottom: 20px; background: #f9f9f9;">
          ${trial.consent_text}
        </div>
    `;

    if (trial.required_checkboxes && trial.required_checkboxes.length > 0) {
      html += '<div class="consent-checkboxes" style="margin-bottom: 20px;">';
      trial.required_checkboxes.forEach((checkbox, index) => {
        html += `
          <div style="margin: 10px 0;">
            <input type="checkbox" id="consent-check-${index}" name="consent-check-${index}" required>
            <label for="consent-check-${index}" style="margin-left: 5px;">${checkbox}</label>
          </div>
        `;
      });
      html += '</div>';
    }

    html += `
        <div class="consent-buttons" style="text-align: center;">
          <button id="consent-accept" class="jspsych-btn" style="margin: 10px; padding: 12px 30px; background: #4CAF50; color: white;" disabled>
            ${acceptText}
          </button>
          <button id="consent-decline" class="jspsych-btn" style="margin: 10px; padding: 12px 30px; background: #f44336; color: white;">
            ${declineText}
          </button>
        </div>
      </div>
    `;

    display_element.innerHTML = html;

    const acceptButton = display_element.querySelector('#consent-accept');
    const checkboxes = display_element.querySelectorAll('input[type="checkbox"]');

    const validateCheckboxes = () => {
      const allChecked = Array.from(checkboxes).every(cb => cb.checked);
      acceptButton.disabled = !allChecked;
    };

    if (checkboxes.length === 0) {
      acceptButton.disabled = false;
    } else {
      checkboxes.forEach(cb => {
        cb.addEventListener('change', validateCheckboxes);
      });
    }

    const handleResponse = (consentGiven) => {
      const endTime = performance.now();
      const rt = endTime - startTime;

      const participantId = this.jsPsych.data.get().values()[0]?.participant_id || 
                            DataPrivacy.generateAnonymousId();

      const consentRecord = DataPrivacy.createConsentRecord(
        participantId,
        consentGiven,
        { version: trial.consent_version || '1.0' }
      );

      const data = this.createDataObject(trial, {
        rt: rt,
        consent_given: consentGiven,
        consent_record: consentRecord
      });

      display_element.innerHTML = '';
      this.endTrial(data);
    };

    acceptButton.addEventListener('click', () => handleResponse(true));
    display_element.querySelector('#consent-decline').addEventListener('click', () => handleResponse(false));
  }
}
