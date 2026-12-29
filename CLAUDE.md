This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Building and Testing

To check the code inside frontend directory, run:

cd frontend && npm run check

Code Architecture and Structure

The project is a monorepo, containing frontend and backend directories.

The frontend codebase is organized into the following main directories:

- src/app: Contains the source code for the application.
- src/assets: Contains the assets such as svg icons.
- public/: Static assets like images and favicons.

The frontend codebase is following FSD architecture.

The backend codebase is organized into the following main directories:

- api: Contains the api routes for the application
- llm/prompts: Contains the prompts for the LLM calling
- llm: Contains classes and funcs to handle the LLM calls
- models: contains data schemas
- services: Contains pipelines used in the api routes

Additional Notes

- The CLAUDE.md file itself is a guide for Claude Code.
- Do not apply any changes in code unless explicitly asked. Print your suggestions/corrections in the output terminal.
- When executing code review, do not check lint and stylelint.
- If you have any specific instructions or rules for development in this repository, they can be found in the .claude/rules/ directory.
- If you have any skill instructions, they can be found in the .claude/skills/ directory.