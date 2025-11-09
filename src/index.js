export { PluginBase } from './core/PluginBase.js';
export { PluginManager, pluginManager } from './core/PluginManager.js';
export { DataPrivacy } from './core/DataPrivacy.js';
export { FirebaseConfig } from './firebase/FirebaseConfig.js';

export { WelcomePlugin } from './plugins/WelcomePlugin.js';
export { SurveyPlugin } from './plugins/SurveyPlugin.js';
export { ReactionTimePlugin } from './plugins/ReactionTimePlugin.js';
export { ConsentPlugin } from './plugins/ConsentPlugin.js';

import { pluginManager } from './core/PluginManager.js';
import { WelcomePlugin } from './plugins/WelcomePlugin.js';
import { SurveyPlugin } from './plugins/SurveyPlugin.js';
import { ReactionTimePlugin } from './plugins/ReactionTimePlugin.js';
import { ConsentPlugin } from './plugins/ConsentPlugin.js';

pluginManager.register('welcome', WelcomePlugin);
pluginManager.register('survey', SurveyPlugin);
pluginManager.register('reaction-time', ReactionTimePlugin);
pluginManager.register('consent', ConsentPlugin);
