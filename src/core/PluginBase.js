/**
 * Base class for all jsPsych plugins in the modular system
 */
export class PluginBase {
  constructor(jsPsych) {
    this.jsPsych = jsPsych;
    this.info = {
      name: 'base-plugin',
      parameters: {},
      data: {}
    };
  }

  trial(display_element, trial) {
    throw new Error('Trial method must be implemented by plugin subclass');
  }

  validateParameters(trial) {
    const errors = [];
    for (const [param, config] of Object.entries(this.info.parameters)) {
      if (config.required && !(param in trial)) {
        errors.push(`Required parameter "${param}" is missing`);
      }
      if (param in trial && config.type) {
        const value = trial[param];
        const type = typeof value;
        if (config.type !== type && value !== null) {
          errors.push(`Parameter "${param}" should be of type ${config.type}, got ${type}`);
        }
      }
    }
    return errors;
  }

  createDataObject(trial, additionalData = {}) {
    return {
      plugin_name: this.info.name,
      trial_index: this.jsPsych.getProgress().current_trial_global,
      time_elapsed: this.jsPsych.getTotalTime(),
      ...additionalData
    };
  }

  endTrial(data) {
    this.jsPsych.finishTrial(data);
  }
}
