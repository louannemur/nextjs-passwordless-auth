# Contributing to Next.js Passwordless Auth

Thank you for your interest in contributing! This guide will help you get started.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/nextjs-passwordless-auth.git`
3. Install dependencies: `npm install`
4. Copy `.env.example` to `.env` and configure your environment variables
5. Run database migrations: `npx prisma migrate dev`
6. Start the development server: `npm run dev`

## Development Setup

### Prerequisites
- Node.js 18+
- PostgreSQL database (or use hosted options like Neon/Supabase)
- Email service account (Resend recommended for development)

### Environment Configuration
Make sure all required environment variables in `.env.example` are properly set in your local `.env` file.

## Code Style

- This project uses ESLint and TypeScript for code quality
- Run `npm run lint` before committing to catch issues
- Use TypeScript strict mode - all code should be properly typed
- Follow the existing code structure and naming conventions
- Add JSDoc comments for exported functions and components

## Making Changes

### Branch Naming
- Feature: `feature/description`
- Bug fix: `fix/description`
- Documentation: `docs/description`

### Commit Messages
- Use clear, descriptive commit messages
- Start with a verb: "Add", "Fix", "Update", "Remove"
- Example: "Add email rate limiting to prevent abuse"

### Pull Request Process

1. Create a new branch from `main`
2. Make your changes
3. Test your changes thoroughly
4. Run `npm run lint` to ensure code quality
5. Run `npm run build` to verify the build succeeds
6. Push to your fork
7. Open a pull request with a clear description of your changes

### Pull Request Guidelines
- Describe what your PR does and why
- Reference any related issues
- Include screenshots for UI changes
- Ensure all checks pass
- Keep PRs focused - one feature/fix per PR

## Testing

While this project doesn't currently have automated tests, please manually test:
- Registration flow with valid/invalid emails
- Login code verification
- Protected route access
- Error handling scenarios

If you'd like to contribute automated tests, that would be greatly appreciated!

## Reporting Bugs

When reporting bugs, please include:
- Steps to reproduce
- Expected behavior
- Actual behavior
- Environment details (OS, Node version, browser)
- Relevant error messages or screenshots

Open an issue with the "bug" label and provide as much detail as possible.

## Suggesting Features

Feature suggestions are welcome! Please:
- Check existing issues to avoid duplicates
- Clearly describe the feature and its use case
- Explain why this would benefit the project
- Consider implementation complexity

## Code Review

All submissions require review. We'll:
- Review code quality and adherence to project standards
- Test functionality
- Provide constructive feedback
- Work with you to address any concerns

## Questions?

Feel free to open an issue for questions or join discussions in existing issues.

Thank you for contributing!
