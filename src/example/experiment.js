import { initJsPsych } from 'jspsych';
import { pluginManager } from '../core/PluginManager.js';
import { WelcomePlugin } from '../plugins/WelcomePlugin.js';
import { ConsentPlugin } from '../plugins/ConsentPlugin.js';
import { SurveyPlugin } from '../plugins/SurveyPlugin.js';
import { ReactionTimePlugin } from '../plugins/ReactionTimePlugin.js';
import { DataPrivacy } from '../core/DataPrivacy.js';

pluginManager.register('welcome', WelcomePlugin);
pluginManager.register('consent', ConsentPlugin);
pluginManager.register('survey', SurveyPlugin);
pluginManager.register('reaction-time', ReactionTimePlugin);

const jsPsych = initJsPsych({
  on_finish: function() {
    const data = jsPsych.data.get().values();
    console.log('Experiment completed!');
    console.log('Data:', data);
    jsPsych.data.displayData('json');
  }
});

const participantId = DataPrivacy.generateAnonymousId();
jsPsych.data.addProperties({ participant_id: participantId });

const timeline = [];

const welcome = {
  type: pluginManager.createInstance('welcome', jsPsych),
  title: 'Welcome to the Experiment',
  message: 'Thank you for participating in this study. This experiment will take approximately 10 minutes to complete. You will be asked to complete a series of tasks and answer some questions.',
  button_text: 'Start'
};
timeline.push(welcome);

const consent = {
  type: pluginManager.createInstance('consent', jsPsych),
  consent_text: `
    <h3>Study Information</h3>
    <p>You are being invited to participate in a research study. Please read this consent form carefully.</p>
    
    <h4>Purpose of the Study</h4>
    <p>This study aims to understand cognitive processes and response patterns in experimental tasks.</p>
    
    <h4>Procedures</h4>
    <p>If you agree to participate, you will complete several tasks that will take approximately 10 minutes.</p>
    
    <h4>Privacy and Confidentiality</h4>
    <p>Your responses will be kept confidential and anonymous. We will not collect any personally identifiable information.</p>
    
    <h4>Voluntary Participation</h4>
    <p>Your participation is completely voluntary. You may withdraw at any time without penalty.</p>
  `,
  consent_version: '1.0',
  required_checkboxes: [
    'I am 18 years of age or older',
    'I have read and understood the information above',
    'I voluntarily agree to participate in this study'
  ]
};
timeline.push(consent);

const demographics = {
  type: pluginManager.createInstance('survey', jsPsych),
  preamble: '<h3>Demographics</h3><p>Please provide some basic information about yourself.</p>',
  questions: [
    {
      prompt: 'What is your age range?',
      type: 'radio',
      options: ['18-24', '25-34', '35-44', '45-54', '55-64', '65+'],
      required: true
    },
    {
      prompt: 'What is your gender?',
      type: 'radio',
      options: ['Male', 'Female', 'Non-binary', 'Prefer not to say'],
      required: true
    },
    {
      prompt: 'What is your primary language?',
      type: 'text',
      required: true
    }
  ]
};
timeline.push(demographics);

const reactionTimeInstructions = {
  type: pluginManager.createInstance('welcome', jsPsych),
  title: 'Reaction Time Task',
  message: 'In this task, you will see arrows on the screen. Press the key corresponding to the direction the arrow is pointing. Try to respond as quickly and accurately as possible.',
  button_text: 'Continue'
};
timeline.push(reactionTimeInstructions);

const stimuli = [
  { stimulus: '←', correct_response: 'ArrowLeft' },
  { stimulus: '→', correct_response: 'ArrowRight' },
  { stimulus: '↑', correct_response: 'ArrowUp' },
  { stimulus: '↓', correct_response: 'ArrowDown' }
];

for (let i = 0; i < 12; i++) {
  const stim = stimuli[Math.floor(Math.random() * stimuli.length)];
  const trial = {
    type: pluginManager.createInstance('reaction-time', jsPsych),
    stimulus: stim.stimulus,
    choices: ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'],
    correct_response: stim.correct_response,
    trial_duration: 3000
  };
  timeline.push(trial);
}

const feedback = {
  type: pluginManager.createInstance('survey', jsPsych),
  preamble: '<h3>Feedback</h3><p>Thank you for completing the tasks. We would appreciate your feedback.</p>',
  questions: [
    {
      prompt: 'How difficult did you find the reaction time task?',
      type: 'radio',
      options: ['Very Easy', 'Easy', 'Moderate', 'Difficult', 'Very Difficult'],
      required: true
    },
    {
      prompt: 'Do you have any comments or suggestions?',
      type: 'textarea',
      required: false
    }
  ]
};
timeline.push(feedback);

const thanks = {
  type: pluginManager.createInstance('welcome', jsPsych),
  title: 'Thank You!',
  message: 'You have completed the experiment. Your responses have been recorded. You may now close this window.',
  button_text: 'Finish'
};
timeline.push(thanks);

jsPsych.run(timeline);
