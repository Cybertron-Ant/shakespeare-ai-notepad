# Contributing to Shakespeare AI Notepad

We love your input! We want to make contributing to Shakespeare AI Notepad as easy and transparent as possible, whether it's:

- Reporting a bug
- Discussing the current state of the code
- Submitting a fix
- Proposing new features
- Becoming a maintainer

## Development Process

We use GitHub to host code, to track issues and feature requests, as well as accept pull requests.

### Pull Request Process

1. Fork the repo and create your branch from `main`
2. If you've added code that should be tested, add tests
3. If you've changed APIs, update the documentation
4. Ensure the test suite passes
5. Make sure your code lints
6. Issue that pull request!

### Branch Naming Convention

- `feature/description` - for new features
- `fix/description` - for bug fixes
- `docs/description` - for documentation updates
- `refactor/description` - for code refactoring
- `test/description` - for adding tests

## Code of Conduct

### Our Pledge

We pledge to make participation in our project a harassment-free experience for everyone, regardless of age, body size, disability, ethnicity, gender identity and expression, level of experience, nationality, personal appearance, race, religion, or sexual identity and orientation.

### Our Standards

Examples of behavior that contributes to creating a positive environment include:

- Using welcoming and inclusive language
- Being respectful of differing viewpoints and experiences
- Gracefully accepting constructive criticism
- Focusing on what is best for the community
- Showing empathy towards other community members

## Getting Started

1. **Fork the repository** on GitHub
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/your-username/shakespeare-ai-notepad.git
   cd shakespeare-ai-notepad
   ```
3. **Install dependencies**:
   ```bash
   npm install
   ```
4. **Set up your environment** following the [Getting Started guide](./docs/getting-started.md)
5. **Create a branch** for your feature:
   ```bash
   git checkout -b feature/amazing-feature
   ```

## Making Changes

### Code Style

- Follow the [Code Standards](./docs/code-standards.md)
- Use TypeScript for all new code
- Write meaningful commit messages following [Conventional Commits](https://www.conventionalcommits.org/)
- Add tests for new functionality
- Update documentation as needed

### Commit Message Format

```
type(scope): description

[optional body]

[optional footer]
```

Types:
- `feat`: A new feature
- `fix`: A bug fix
- `docs`: Documentation only changes
- `style`: Changes that don't affect code meaning (formatting, etc.)
- `refactor`: Code change that neither fixes a bug nor adds a feature
- `test`: Adding missing tests or correcting existing tests
- `chore`: Changes to build process or auxiliary tools

Examples:
```
feat(notes): add auto-save functionality
fix(auth): resolve login redirect issue
docs(api): update authentication endpoints
```

## Testing

### Running Tests

```bash
# Unit tests
npm test

# Watch mode
npm run test:watch

# Coverage
npm run test:coverage

# E2E tests
npm run test:e2e
```

### Writing Tests

- Write tests for all new features
- Maintain or improve test coverage
- Use descriptive test names
- Follow the testing patterns in existing tests

Example test structure:
```typescript
describe('Feature Name', () => {
  beforeEach(() => {
    // Setup
  })

  it('should do something specific', () => {
    // Test implementation
  })

  it('should handle error cases', () => {
    // Error handling test
  })
})
```

## Issue Reporting

### Bug Reports

When filing a bug report, please include:

1. **Summary**: A clear, concise summary of the bug
2. **Steps to reproduce**: Detailed steps to reproduce the issue
3. **Expected behavior**: What you expected to happen
4. **Actual behavior**: What actually happened
5. **Environment**: OS, browser, Node.js version, etc.
6. **Screenshots**: If applicable, add screenshots

Use the bug report template when creating issues.

### Feature Requests

For feature requests, please include:

1. **Problem statement**: What problem does this solve?
2. **Proposed solution**: How should this feature work?
3. **Alternatives considered**: What other approaches did you consider?
4. **Additional context**: Any other relevant information

## Documentation

### Writing Documentation

- Use clear, concise language
- Include code examples where appropriate
- Update relevant documentation when making changes
- Follow the existing documentation structure

### Documentation Types

- **API Documentation**: Document all public APIs
- **User Guides**: Step-by-step instructions for users
- **Developer Guides**: Technical documentation for contributors
- **Architecture Docs**: High-level system design

## Review Process

### Pull Request Review

All submissions require review. We use GitHub pull requests for this purpose.

#### Review Criteria

- **Functionality**: Does the code work as intended?
- **Code Quality**: Is the code clean, readable, and maintainable?
- **Tests**: Are there appropriate tests with good coverage?
- **Documentation**: Is documentation updated as needed?
- **Performance**: Are there any performance implications?
- **Security**: Are there any security concerns?

#### Review Timeline

- Initial review within 2-3 business days
- Follow-up reviews within 1-2 business days
- Maintainers may request changes or approve

### Merging

- All checks must pass (tests, linting, etc.)
- At least one maintainer approval required
- Use "Squash and merge" for feature branches
- Use "Merge commit" for release branches

## Release Process

### Version Numbering

We follow [Semantic Versioning](https://semver.org/):

- **MAJOR**: Incompatible API changes
- **MINOR**: Backwards-compatible functionality additions
- **PATCH**: Backwards-compatible bug fixes

### Release Schedule

- **Major releases**: Quarterly
- **Minor releases**: Monthly
- **Patch releases**: As needed for critical fixes

## Community

### Communication Channels

- **GitHub Issues**: Bug reports and feature requests
- **GitHub Discussions**: General questions and ideas
- **Discord**: Real-time chat and community support
- **Email**: security@intelligentnotepad.com for security issues

### Getting Help

- Check existing issues and documentation first
- Use GitHub Discussions for questions
- Join our Discord for real-time help
- Be patient and respectful

## Recognition

Contributors will be recognized in:

- README.md contributors section
- Release notes for significant contributions
- Special recognition for major features or fixes

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

## Questions?

Don't hesitate to ask! We're here to help:

- Open a GitHub Discussion
- Join our Discord server
- Email us at contribute@intelligentnotepad.com

Thank you for contributing to Shakespeare AI Notepad! 🎉