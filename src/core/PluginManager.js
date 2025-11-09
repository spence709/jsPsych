/**
 * Manages plugin registration and lifecycle
 */
export class PluginManager {
  constructor() {
    this.plugins = new Map();
  }

  register(name, PluginClass) {
    if (this.plugins.has(name)) {
      console.warn(`Plugin "${name}" is already registered. Overwriting...`);
    }
    this.plugins.set(name, PluginClass);
  }

  unregister(name) {
    return this.plugins.delete(name);
  }

  get(name) {
    return this.plugins.get(name);
  }

  has(name) {
    return this.plugins.has(name);
  }

  list() {
    return Array.from(this.plugins.keys());
  }

  createInstance(name, jsPsych) {
    const PluginClass = this.get(name);
    if (!PluginClass) {
      throw new Error(`Plugin "${name}" not found. Available plugins: ${this.list().join(', ')}`);
    }
    return new PluginClass(jsPsych);
  }
}

export const pluginManager = new PluginManager();
