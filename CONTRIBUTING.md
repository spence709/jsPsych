# Contributing to jsPsych Experiment Framework

Thank you for considering contributing to this project! This document provides guidelines and instructions for contributing.

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Focus on what is best for the community
- Show empathy towards other contributors

## Getting Started

1. **Fork the repository** on GitHub
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/spence709/jsPsych.git
   cd jsPsych
   ```
3. **Install dependencies**:
   ```bash
   npm install
   ```
4. **Create a branch** for your changes:
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Development Workflow

### Running the Development Server

```bash
npm run dev
```

### Running Tests

```bash
npm test              # Run tests once
npm run test:watch    # Run tests in watch mode
```

### Linting

```bash
npm run lint          # Check for linting errors
npm run lint:fix      # Auto-fix linting issues
```

### Type Checking

```bash
npm run typecheck
```

### Building

```bash
npm run build
```

## Making Changes

### Before You Start

1. Check existing issues to avoid duplicates
2. For large changes, open an issue first to discuss
3. Make sure you understand the project structure

### Code Style

- Follow the existing code style
- Use 2 spaces for indentation
- Use single quotes for strings
- Add semicolons
- Keep lines under 100 characters when possible
- Use meaningful variable and function names

### Writing Code

1. **Keep changes focused**: One feature or fix per PR
2. **Write clear code**: Prefer readability over cleverness
3. **Add comments**: Explain "why", not "what"
4. **Update documentation**: Keep README and guides current
5. **Write tests**: Add tests for new features and bug fixes

### Commit Messages

Write clear, concise commit messages:

```
feat: add reaction time calibration plugin

- Implements automatic calibration for reaction time tasks
- Adds configuration options for calibration parameters
- Includes unit tests and documentation
```

Format:
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting, etc.)
- `refactor:` - Code refactoring
- `test:` - Adding or updating tests
- `chore:` - Maintenance tasks

### Testing

1. **Write unit tests** for new functions and classes
2. **Test manually** in the browser
3. **Test edge cases** and error conditions
4. **Ensure all tests pass** before submitting

Example test:

```javascript
import { describe, it, expect } from 'vitest';
import { MyPlugin } from '../src/plugins/MyPlugin.js';

describe('MyPlugin', () => {
  it('should validate required parameters', () => {
    const plugin = new MyPlugin(mockJsPsych);
    const errors = plugin.validateParameters({});
    expect(errors.length).toBeGreaterThan(0);
  });
});
```

## Submitting Changes

### Creating a Pull Request

1. **Push your branch** to your fork:
   ```bash
   git push origin feature/your-feature-name
   ```

2. **Open a Pull Request** on GitHub

3. **Fill out the PR template** with:
   - Description of changes
   - Related issue numbers
   - Testing performed
   - Screenshots (if UI changes)

4. **Wait for review** and address feedback

### PR Checklist

Before submitting, ensure:

- [ ] Code follows the project style guide
- [ ] All tests pass
- [ ] Linting passes
- [ ] Type checking passes (if using TypeScript)
- [ ] Documentation is updated
- [ ] Commit messages are clear
- [ ] No merge conflicts with main branch

## Types of Contributions

### Bug Reports

When reporting bugs, include:
- Clear, descriptive title
- Steps to reproduce
- Expected vs actual behavior
- Browser and OS information
- Screenshots or error messages
- Minimal code example

### Feature Requests

When requesting features:
- Describe the problem it solves
- Provide use cases
- Suggest potential implementation
- Consider alternatives

### Documentation

Documentation improvements are always welcome:
- Fix typos or clarify unclear sections
- Add examples
- Improve API documentation
- Create tutorials or guides

### New Plugins

When contributing new plugins:

1. Follow the [Plugin Development Guide](./PLUGIN_DEVELOPMENT_GUIDE.md)
2. Include comprehensive documentation
3. Add examples of usage
4. Write unit tests
5. Ensure accessibility
6. Consider mobile responsiveness

Example plugin structure:

```
src/plugins/YourPlugin.js
docs/plugins/your-plugin.md
tests/YourPlugin.test.js
src/example/your-plugin-demo.js
```

## Review Process

1. **Automated checks** run on all PRs (linting, tests, build)
2. **Maintainer review** - usually within a few days
3. **Address feedback** - make requested changes
4. **Approval and merge** - once approved, changes are merged

## Community

- **GitHub Issues**: Bug reports and feature requests
- **Discussions**: Questions and general discussions
- **Pull Requests**: Code contributions

## Development Tips

### Project Structure

```
src/
├── core/           # Framework core (PluginBase, PluginManager, etc.)
├── firebase/       # Firebase integration
├── plugins/        # Built-in plugins
└── example/        # Example experiments
```

### Creating a New Plugin

```javascript
import { PluginBase } from '../core/PluginBase.js';

export class YourPlugin extends PluginBase {
  constructor(jsPsych) {
    super(jsPsych);
    this.info = {
      name: 'your-plugin',
      parameters: {
        // Define parameters
      }
    };
  }

  trial(display_element, trial) {
    // Implement trial logic
  }
}
```

### Debugging

1. Use browser DevTools
2. Add `console.log()` statements
3. Check jsPsych data with `jsPsych.data.displayData()`
4. Use `npm run dev` for hot reloading

### Common Issues

**Import errors**: Check file paths and extensions (.js)
**Test failures**: Run `npm test` to see details
**Linting errors**: Run `npm run lint:fix` to auto-fix
**Build errors**: Check Vite configuration

## Questions?

If you have questions:
1. Check existing documentation
2. Search closed issues
3. Open a new discussion
4. Ask in your PR

Thank you for contributing! 🎉
