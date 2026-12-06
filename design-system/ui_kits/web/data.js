// Generated from the checked-in catalog and repository snapshots.
window.USECLIS_DATA = {
  "tools": [
    {
      "slug": "github-cli",
      "name": "GitHub CLI",
      "repo": "cli/cli",
      "category": "Git & collaboration",
      "command": "gh",
      "useCase": "GitHub workflows",
      "description": "Inspect repositories, issues, and pull requests from the terminal.",
      "agentUse": "Use GitHub commands and structured output to work with repository metadata and review workflows.",
      "features": [
        "Repository inspection",
        "Pull requests and issues",
        "JSON output"
      ],
      "example": "gh repo view --json name,description,stargazerCount",
      "featured": true,
      "website": "https://github.com/cli/cli#readme",
      "docs": "https://cli.github.com/manual/",
      "stars": 47552,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:01.412Z"
    },
    {
      "slug": "agent-browser",
      "name": "agent-browser",
      "repo": "vercel-labs/agent-browser",
      "category": "Browser automation",
      "command": "agent-browser",
      "useCase": "Browser interaction",
      "description": "Control a browser through a CLI designed for AI agents.",
      "agentUse": "Give an agent browser actions and accessibility snapshots with element references.",
      "features": [
        "Browser navigation",
        "Accessibility snapshots",
        "Screenshots"
      ],
      "example": "agent-browser --help",
      "featured": true,
      "website": "https://github.com/vercel-labs/agent-browser#readme",
      "docs": "https://github.com/vercel-labs/agent-browser#readme",
      "stars": 55725,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:01.919Z"
    },
    {
      "slug": "ripgrep",
      "name": "ripgrep",
      "repo": "BurntSushi/ripgrep",
      "category": "Code search",
      "command": "rg",
      "useCase": "Search source code",
      "description": "Search files and source code quickly with regular expressions.",
      "agentUse": "Find relevant code and return line matches or JSON events to an agent.",
      "features": [
        "Recursive search",
        "Regular expressions",
        "JSON output"
      ],
      "example": "rg --json \"TODO\" src",
      "featured": true,
      "website": "https://github.com/BurntSushi/ripgrep#readme",
      "docs": "https://github.com/BurntSushi/ripgrep#readme",
      "stars": 70835,
      "license": "Unlicense",
      "checkedAt": "2026-12-06T15:38:02.165Z"
    },
    {
      "slug": "jq",
      "name": "jq",
      "repo": "jqlang/jq",
      "category": "Data & APIs",
      "command": "jq",
      "useCase": "Process JSON",
      "description": "Filter, transform, and extract values from JSON on the command line.",
      "agentUse": "Turn API responses into small structured results that an agent can consume.",
      "features": [
        "JSON filtering",
        "Data transformation",
        "Shell pipelines"
      ],
      "example": "jq '.name' package.json",
      "featured": true,
      "website": "https://github.com/jqlang/jq#readme",
      "docs": "https://jqlang.org/manual/",
      "stars": 36638,
      "license": null,
      "checkedAt": "2026-12-06T15:38:02.599Z"
    },
    {
      "slug": "codex",
      "name": "Codex CLI",
      "repo": "openai/codex",
      "category": "Agents & models",
      "command": "codex",
      "useCase": "Coding agent",
      "description": "Run a coding agent from the terminal against a local codebase.",
      "agentUse": "Use a terminal coding agent to inspect a project and carry out coding tasks.",
      "features": [
        "Terminal coding agent",
        "Codebase workflows",
        "Command-line interface"
      ],
      "example": "codex --help",
      "featured": false,
      "website": "https://github.com/openai/codex#readme",
      "docs": "https://github.com/openai/codex#readme",
      "stars": 137458,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:03.038Z"
    },
    {
      "slug": "gemini-cli",
      "name": "Gemini CLI",
      "repo": "google-gemini/gemini-cli",
      "category": "Agents & models",
      "command": "gemini",
      "useCase": "Coding agent",
      "description": "Work with Gemini in the terminal for coding and development tasks.",
      "agentUse": "Run model-assisted development workflows from a command-line entry point.",
      "features": [
        "Terminal agent",
        "Development workflows",
        "Command-line interface"
      ],
      "example": "gemini --help",
      "featured": false,
      "website": "https://github.com/google-gemini/gemini-cli#readme",
      "docs": "https://github.com/google-gemini/gemini-cli#readme",
      "stars": 109688,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:03.553Z"
    },
    {
      "slug": "aider",
      "name": "Aider",
      "repo": "Aider-AI/aider",
      "category": "Agents & models",
      "command": "aider",
      "useCase": "AI pair programming",
      "description": "Edit a local codebase with a terminal-based AI pair programmer.",
      "agentUse": "Pair model-driven changes with a Git-based development workflow.",
      "features": [
        "AI code editing",
        "Git integration",
        "Terminal workflow"
      ],
      "example": "aider --help",
      "featured": false,
      "website": "https://github.com/Aider-AI/aider#readme",
      "docs": "https://github.com/Aider-AI/aider#readme",
      "stars": 50381,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:03.861Z"
    },
    {
      "slug": "opencode",
      "name": "OpenCode",
      "repo": "anomalyco/opencode",
      "category": "Agents & models",
      "command": "opencode",
      "useCase": "Coding agent",
      "description": "Use a terminal coding agent with support for multiple model providers.",
      "agentUse": "Choose a coding-agent runtime for working on a repository from the terminal.",
      "features": [
        "Terminal coding agent",
        "Model providers",
        "Repository workflows"
      ],
      "example": "opencode --help",
      "featured": false,
      "website": "https://github.com/anomalyco/opencode#readme",
      "docs": "https://github.com/anomalyco/opencode#readme",
      "stars": 231354,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:04.326Z"
    },
    {
      "slug": "llm",
      "name": "LLM",
      "repo": "simonw/llm",
      "category": "Agents & models",
      "command": "llm",
      "useCase": "Model access",
      "description": "Call language models and manage prompts from the command line.",
      "agentUse": "Connect shell pipelines to model calls through a scriptable CLI.",
      "features": [
        "Model prompts",
        "CLI pipelines",
        "Model plugins"
      ],
      "example": "llm --help",
      "featured": false,
      "website": "https://github.com/simonw/llm#readme",
      "docs": "https://github.com/simonw/llm#readme",
      "stars": 12958,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:04.566Z"
    },
    {
      "slug": "playwright-cli",
      "name": "Playwright CLI",
      "repo": "microsoft/playwright-cli",
      "category": "Browser automation",
      "command": "playwright-cli",
      "useCase": "Browser testing",
      "description": "Run browser actions, inspect pages, and take screenshots from the terminal.",
      "agentUse": "Give coding agents a CLI for browser interactions and test-oriented page inspection.",
      "features": [
        "Browser actions",
        "Page inspection",
        "Screenshots"
      ],
      "example": "playwright-cli --help",
      "featured": false,
      "website": "https://github.com/microsoft/playwright-cli#readme",
      "docs": "https://github.com/microsoft/playwright-cli#readme",
      "stars": 15677,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:04.784Z"
    },
    {
      "slug": "browser-harness",
      "name": "Browser Harness",
      "repo": "browser-use/browser-harness",
      "category": "Browser automation",
      "command": "browser-harness",
      "useCase": "Browser agents",
      "description": "Give an existing agent browser access through a command-line harness.",
      "agentUse": "Connect an agent to browser workflows through the dedicated Browser Use CLI repository.",
      "features": [
        "Browser access",
        "Agent workflow helpers",
        "Command-line interface"
      ],
      "example": "browser-harness --help",
      "featured": false,
      "website": "https://github.com/browser-use/browser-harness#readme",
      "docs": "https://github.com/browser-use/browser-harness#readme",
      "stars": 19394,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:05.315Z"
    },
    {
      "slug": "git",
      "name": "Git",
      "repo": "git/git",
      "category": "Git & collaboration",
      "command": "git",
      "useCase": "Version control",
      "description": "Inspect changes, history, branches, and repository state from the terminal.",
      "agentUse": "Use stable Git commands to understand working-tree changes and repository history.",
      "features": [
        "Version control",
        "Diff inspection",
        "Repository history"
      ],
      "example": "git status --short",
      "featured": false,
      "website": "https://github.com/git/git#readme",
      "docs": "https://github.com/git/git#readme",
      "stars": 64650,
      "license": null,
      "checkedAt": "2026-12-06T15:38:05.574Z"
    },
    {
      "slug": "git-town",
      "name": "Git Town",
      "repo": "git-town/git-town",
      "category": "Git & collaboration",
      "command": "git town",
      "useCase": "Branch workflows",
      "description": "Manage development branches and contribution workflows through Git commands.",
      "agentUse": "Use a CLI for repeatable branch workflows, following the project’s documented commands.",
      "features": [
        "Branch workflows",
        "Git integration",
        "Contribution workflows"
      ],
      "example": "git town --help",
      "featured": false,
      "website": "https://github.com/git-town/git-town#readme",
      "docs": "https://github.com/git-town/git-town#readme",
      "stars": 3407,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:06.015Z"
    },
    {
      "slug": "wrangler",
      "name": "Wrangler",
      "repo": "cloudflare/workers-sdk",
      "category": "Cloud & deployment",
      "command": "wrangler",
      "useCase": "Cloudflare projects",
      "description": "Develop and manage Cloudflare Workers projects from the terminal.",
      "agentUse": "Give an agent a command-line interface for Cloudflare development and deployment tasks.",
      "features": [
        "Workers development",
        "Local development",
        "Deployment commands"
      ],
      "example": "npx wrangler --help",
      "featured": false,
      "website": "https://github.com/cloudflare/workers-sdk#readme",
      "docs": "https://developers.cloudflare.com/workers/wrangler/",
      "stars": 4785,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:06.551Z"
    },
    {
      "slug": "vercel-cli",
      "name": "Vercel CLI",
      "repo": "vercel/vercel",
      "category": "Cloud & deployment",
      "command": "vercel",
      "useCase": "Vercel projects",
      "description": "Manage Vercel projects and deployment workflows from the command line.",
      "agentUse": "Use the CLI to inspect a Vercel project and run documented platform workflows.",
      "features": [
        "Project commands",
        "Deployment workflows",
        "Local development"
      ],
      "example": "vercel --help",
      "featured": false,
      "website": "https://github.com/vercel/vercel#readme",
      "docs": "https://github.com/vercel/vercel#readme",
      "stars": 16731,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:06.797Z"
    },
    {
      "slug": "supabase-cli",
      "name": "Supabase CLI",
      "repo": "supabase/cli",
      "category": "Cloud & deployment",
      "command": "supabase",
      "useCase": "Supabase projects",
      "description": "Manage local Supabase development and database workflows from the terminal.",
      "agentUse": "Use project commands and database tooling within an agent’s development workflow.",
      "features": [
        "Local development",
        "Database migrations",
        "Project management"
      ],
      "example": "supabase --help",
      "featured": false,
      "website": "https://github.com/supabase/cli#readme",
      "docs": "https://github.com/supabase/cli#readme",
      "stars": 2477,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:07.306Z"
    },
    {
      "slug": "docker-cli",
      "name": "Docker CLI",
      "repo": "docker/cli",
      "category": "Cloud & deployment",
      "command": "docker",
      "useCase": "Containers",
      "description": "Inspect and manage containers, images, and Docker environments.",
      "agentUse": "Let an agent query container state and use the documented Docker command interface.",
      "features": [
        "Container commands",
        "Image management",
        "Environment inspection"
      ],
      "example": "docker ps --format json",
      "featured": false,
      "website": "https://github.com/docker/cli#readme",
      "docs": "https://docs.docker.com/reference/cli/docker/",
      "stars": 6162,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:07.667Z"
    },
    {
      "slug": "kubectl",
      "name": "kubectl",
      "repo": "kubernetes/kubectl",
      "category": "Cloud & deployment",
      "command": "kubectl",
      "useCase": "Kubernetes clusters",
      "description": "Inspect and manage Kubernetes resources through the command line.",
      "agentUse": "Read cluster resources in structured formats and use Kubernetes command workflows.",
      "features": [
        "Resource inspection",
        "JSON and YAML output",
        "Kubernetes commands"
      ],
      "example": "kubectl get pods -o json",
      "featured": false,
      "website": "https://github.com/kubernetes/kubectl#readme",
      "docs": "https://github.com/kubernetes/kubectl#readme",
      "stars": 3380,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:08.122Z"
    },
    {
      "slug": "fd",
      "name": "fd",
      "repo": "sharkdp/fd",
      "category": "Code search",
      "command": "fd",
      "useCase": "Find files",
      "description": "Find files and directories with a concise command-line interface.",
      "agentUse": "Locate files by name, extension, or path before an agent reads their contents.",
      "features": [
        "File discovery",
        "Pattern matching",
        "Directory search"
      ],
      "example": "fd --help",
      "featured": false,
      "website": "https://github.com/sharkdp/fd#readme",
      "docs": "https://github.com/sharkdp/fd#readme",
      "stars": 45441,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:08.489Z"
    },
    {
      "slug": "ast-grep",
      "name": "ast-grep",
      "repo": "ast-grep/ast-grep",
      "category": "Code search",
      "command": "ast-grep",
      "useCase": "Structural code search",
      "description": "Search and rewrite code using syntax-aware patterns.",
      "agentUse": "Find code structures through an AST-based command-line interface.",
      "features": [
        "AST search",
        "Structural patterns",
        "Code rewriting"
      ],
      "example": "ast-grep --help",
      "featured": false,
      "website": "https://github.com/ast-grep/ast-grep#readme",
      "docs": "https://github.com/ast-grep/ast-grep#readme",
      "stars": 16926,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:08.708Z"
    },
    {
      "slug": "scc",
      "name": "scc",
      "repo": "boyter/scc",
      "category": "Code search",
      "command": "scc",
      "useCase": "Codebase statistics",
      "description": "Count lines of code and summarize language usage in a repository.",
      "agentUse": "Give an agent a quick inventory of a codebase before planning work.",
      "features": [
        "Language statistics",
        "Line counts",
        "Repository summaries"
      ],
      "example": "scc --help",
      "featured": false,
      "website": "https://github.com/boyter/scc#readme",
      "docs": "https://github.com/boyter/scc#readme",
      "stars": 8927,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:08.901Z"
    },
    {
      "slug": "yq",
      "name": "yq",
      "repo": "mikefarah/yq",
      "category": "Data & APIs",
      "command": "yq",
      "useCase": "Process YAML",
      "description": "Query and transform YAML and other structured data from the terminal.",
      "agentUse": "Read configuration values and transform structured files in shell workflows.",
      "features": [
        "YAML queries",
        "Data transformation",
        "Configuration processing"
      ],
      "example": "yq --help",
      "featured": false,
      "website": "https://github.com/mikefarah/yq#readme",
      "docs": "https://github.com/mikefarah/yq#readme",
      "stars": 16469,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:09.246Z"
    },
    {
      "slug": "httpie",
      "name": "HTTPie",
      "repo": "httpie/cli",
      "category": "Data & APIs",
      "command": "http",
      "useCase": "HTTP requests",
      "description": "Send HTTP requests and inspect responses from the terminal.",
      "agentUse": "Use a readable request CLI for API exploration and response inspection.",
      "features": [
        "HTTP requests",
        "API inspection",
        "JSON requests"
      ],
      "example": "http --help",
      "featured": false,
      "website": "https://github.com/httpie/cli#readme",
      "docs": "https://github.com/httpie/cli#readme",
      "stars": 38831,
      "license": "BSD-3-Clause",
      "checkedAt": "2026-12-06T15:38:09.519Z"
    },
    {
      "slug": "curl",
      "name": "curl",
      "repo": "curl/curl",
      "category": "Data & APIs",
      "command": "curl",
      "useCase": "Transfer data",
      "description": "Transfer data and inspect network responses through a command-line client.",
      "agentUse": "Call HTTP endpoints and handle responses in an agent’s shell workflow.",
      "features": [
        "HTTP requests",
        "Data transfer",
        "Response headers"
      ],
      "example": "curl --head https://example.com",
      "featured": false,
      "website": "https://github.com/curl/curl#readme",
      "docs": "https://github.com/curl/curl#readme",
      "stars": 43842,
      "license": null,
      "checkedAt": "2026-12-06T15:38:10.206Z"
    },
    {
      "slug": "uv",
      "name": "uv",
      "repo": "astral-sh/uv",
      "category": "Packages & environments",
      "command": "uv",
      "useCase": "Python environments",
      "description": "Manage Python packages, projects, tools, and environments with one CLI.",
      "agentUse": "Create reproducible Python environments and run project commands from the terminal.",
      "features": [
        "Python packages",
        "Virtual environments",
        "Tool execution"
      ],
      "example": "uv --help",
      "featured": false,
      "website": "https://github.com/astral-sh/uv#readme",
      "docs": "https://github.com/astral-sh/uv#readme",
      "stars": 93082,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:10.597Z"
    },
    {
      "slug": "pnpm",
      "name": "pnpm",
      "repo": "pnpm/pnpm",
      "category": "Packages & environments",
      "command": "pnpm",
      "useCase": "JavaScript packages",
      "description": "Manage JavaScript dependencies and workspace scripts.",
      "agentUse": "Run package and workspace operations as part of an agent’s development workflow.",
      "features": [
        "Dependency management",
        "Workspace support",
        "Package scripts"
      ],
      "example": "pnpm --help",
      "featured": false,
      "website": "https://github.com/pnpm/pnpm#readme",
      "docs": "https://github.com/pnpm/pnpm#readme",
      "stars": 37222,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:11.010Z"
    },
    {
      "slug": "bun",
      "name": "Bun",
      "repo": "oven-sh/bun",
      "category": "Packages & environments",
      "command": "bun",
      "useCase": "JavaScript tooling",
      "description": "Run JavaScript and TypeScript with a runtime and integrated command-line tools.",
      "agentUse": "Use the runtime, package manager, and test commands for JavaScript projects.",
      "features": [
        "JavaScript runtime",
        "Package management",
        "Test runner"
      ],
      "example": "bun --help",
      "featured": false,
      "website": "https://github.com/oven-sh/bun#readme",
      "docs": "https://github.com/oven-sh/bun#readme",
      "stars": 97281,
      "license": null,
      "checkedAt": "2026-12-06T15:38:11.504Z"
    },
    {
      "slug": "mise",
      "name": "mise",
      "repo": "jdx/mise",
      "category": "Packages & environments",
      "command": "mise",
      "useCase": "Development environments",
      "description": "Manage development tool versions, environment variables, and project tasks.",
      "agentUse": "Give an agent a consistent toolchain and documented project task commands.",
      "features": [
        "Tool versions",
        "Environment management",
        "Task execution"
      ],
      "example": "mise --help",
      "featured": false,
      "website": "https://github.com/jdx/mise#readme",
      "docs": "https://github.com/jdx/mise#readme",
      "stars": 36830,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:11.966Z"
    },
    {
      "slug": "ruff",
      "name": "Ruff",
      "repo": "astral-sh/ruff",
      "category": "Testing & quality",
      "command": "ruff",
      "useCase": "Python quality",
      "description": "Lint and format Python code from the command line.",
      "agentUse": "Return actionable Python diagnostics and apply documented formatting workflows.",
      "features": [
        "Python linting",
        "Code formatting",
        "Machine-readable diagnostics"
      ],
      "example": "ruff check --output-format json .",
      "featured": false,
      "website": "https://github.com/astral-sh/ruff#readme",
      "docs": "https://docs.astral.sh/ruff/",
      "stars": 51871,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:12.505Z"
    },
    {
      "slug": "biome",
      "name": "Biome",
      "repo": "biomejs/biome",
      "category": "Testing & quality",
      "command": "biome",
      "useCase": "JavaScript quality",
      "description": "Format and lint web-project code with an integrated toolchain.",
      "agentUse": "Check code quality through a CLI that fits automated development workflows.",
      "features": [
        "Code formatting",
        "Lint diagnostics",
        "Project checks"
      ],
      "example": "biome --help",
      "featured": false,
      "website": "https://github.com/biomejs/biome#readme",
      "docs": "https://github.com/biomejs/biome#readme",
      "stars": 26374,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:12.926Z"
    },
    {
      "slug": "semgrep",
      "name": "Semgrep",
      "repo": "semgrep/semgrep",
      "category": "Testing & quality",
      "command": "semgrep",
      "useCase": "Static analysis",
      "description": "Scan code for patterns and potential security issues with configurable rules.",
      "agentUse": "Run rule-based code checks and inspect findings through command-line workflows.",
      "features": [
        "Static analysis",
        "Code patterns",
        "Rule-based scanning"
      ],
      "example": "semgrep --help",
      "featured": false,
      "website": "https://github.com/semgrep/semgrep#readme",
      "docs": "https://github.com/semgrep/semgrep#readme",
      "stars": 18217,
      "license": "LGPL-2.1",
      "checkedAt": "2026-12-06T15:38:13.152Z"
    },
    {
      "slug": "gitleaks",
      "name": "Gitleaks",
      "repo": "gitleaks/gitleaks",
      "category": "Testing & quality",
      "command": "gitleaks",
      "useCase": "Secret detection",
      "description": "Scan source code and Git history for potential leaked credentials.",
      "agentUse": "Add a command-line secret scan to an agent’s code-review workflow.",
      "features": [
        "Secret scanning",
        "Git history scanning",
        "Scan reports"
      ],
      "example": "gitleaks --help",
      "featured": false,
      "website": "https://github.com/gitleaks/gitleaks#readme",
      "docs": "https://github.com/gitleaks/gitleaks#readme",
      "stars": 31594,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:13.467Z"
    },
    {
      "slug": "rclone",
      "name": "rclone",
      "repo": "rclone/rclone",
      "category": "Files & documents",
      "command": "rclone",
      "useCase": "Remote files",
      "description": "Manage files across local storage and supported remote storage providers.",
      "agentUse": "Use documented file commands to inspect storage and automate file workflows.",
      "features": [
        "Remote storage",
        "File listing",
        "File transfers"
      ],
      "example": "rclone --help",
      "featured": false,
      "website": "https://github.com/rclone/rclone#readme",
      "docs": "https://github.com/rclone/rclone#readme",
      "stars": 61577,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:13.897Z"
    },
    {
      "slug": "pandoc",
      "name": "Pandoc",
      "repo": "jgm/pandoc",
      "category": "Files & documents",
      "command": "pandoc",
      "useCase": "Convert documents",
      "description": "Convert documents between Markdown, HTML, and other supported formats.",
      "agentUse": "Transform source documents into formats needed by an agent’s publishing workflow.",
      "features": [
        "Document conversion",
        "Markdown processing",
        "Format support"
      ],
      "example": "pandoc --list-input-formats",
      "featured": false,
      "website": "https://github.com/jgm/pandoc#readme",
      "docs": "https://github.com/jgm/pandoc#readme",
      "stars": 47247,
      "license": "GPL-2.0",
      "checkedAt": "2026-12-06T15:38:14.323Z"
    },
    {
      "slug": "bat",
      "name": "bat",
      "repo": "sharkdp/bat",
      "category": "Files & documents",
      "command": "bat",
      "useCase": "Read source files",
      "description": "Read source files in the terminal with optional syntax highlighting.",
      "agentUse": "Use plain, unpaged output when passing file contents through an automated workflow.",
      "features": [
        "File viewing",
        "Syntax highlighting",
        "Plain output"
      ],
      "example": "bat --style=plain --paging=never README.md",
      "featured": false,
      "website": "https://github.com/sharkdp/bat#readme",
      "docs": "https://github.com/sharkdp/bat#readme",
      "stars": 61820,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:14.801Z"
    },
    {
      "slug": "glow",
      "name": "Glow",
      "repo": "charmbracelet/glow",
      "category": "Files & documents",
      "command": "glow",
      "useCase": "Read Markdown",
      "description": "Render Markdown documents in the terminal.",
      "agentUse": "Inspect project documentation using a terminal Markdown renderer.",
      "features": [
        "Markdown rendering",
        "Terminal output",
        "Local documents"
      ],
      "example": "glow --help",
      "featured": false,
      "website": "https://github.com/charmbracelet/glow#readme",
      "docs": "https://github.com/charmbracelet/glow#readme",
      "stars": 28385,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:15.207Z"
    },
    {
      "slug": "firecrawl-cli",
      "name": "Firecrawl CLI",
      "repo": "firecrawl/cli",
      "category": "Browser automation",
      "command": "firecrawl",
      "useCase": "Web content extraction",
      "description": "Search, scrape, crawl, and extract web content.",
      "agentUse": "Use firecrawl to search, scrape, crawl, and extract web content.",
      "features": [
        "Web search",
        "Website crawling",
        "Content extraction"
      ],
      "example": "firecrawl scrape https://example.com",
      "featured": false,
      "website": "https://github.com/firecrawl/cli#readme",
      "docs": "https://github.com/firecrawl/cli#readme",
      "stars": 710,
      "license": null,
      "checkedAt": "2026-12-06T15:38:15.588Z"
    },
    {
      "slug": "peekaboo",
      "name": "Peekaboo",
      "repo": "openclaw/Peekaboo",
      "category": "Productivity & communication",
      "command": "peekaboo",
      "useCase": "Native macOS automation",
      "description": "Inspect and control native macOS applications.",
      "agentUse": "Use peekaboo to inspect and control native macOS applications.",
      "features": [
        "Screenshots",
        "Accessibility inspection",
        "Application control"
      ],
      "example": "peekaboo see --app Finder --json",
      "featured": false,
      "website": "https://github.com/openclaw/Peekaboo#readme",
      "docs": "https://github.com/openclaw/Peekaboo#readme",
      "stars": 5577,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:16.101Z"
    },
    {
      "slug": "qmd",
      "name": "QMD",
      "repo": "tobi/qmd",
      "category": "Files & documents",
      "command": "qmd",
      "useCase": "Search local knowledge",
      "description": "Search local documents with keyword and semantic search.",
      "agentUse": "Use qmd to search local documents with keyword and semantic search.",
      "features": [
        "Keyword search",
        "Semantic search",
        "Document collections"
      ],
      "example": "qmd search \"authentication\" --json -n 10",
      "featured": false,
      "website": "https://github.com/tobi/qmd#readme",
      "docs": "https://github.com/tobi/qmd#readme",
      "stars": 31885,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:16.517Z"
    },
    {
      "slug": "mcporter",
      "name": "MCPorter",
      "repo": "openclaw/mcporter",
      "category": "Data & APIs",
      "command": "mcporter",
      "useCase": "MCP tool access",
      "description": "Call MCP tools from the terminal and generate CLIs.",
      "agentUse": "Use mcporter to call MCP tools from the terminal and generate CLIs.",
      "features": [
        "Server discovery",
        "MCP tool calls",
        "CLI generation"
      ],
      "example": "mcporter list",
      "featured": false,
      "website": "https://github.com/openclaw/mcporter#readme",
      "docs": "https://github.com/openclaw/mcporter#readme",
      "stars": 5151,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:17.082Z"
    },
    {
      "slug": "repomix",
      "name": "Repomix",
      "repo": "yamadashy/repomix",
      "category": "Files & documents",
      "command": "repomix",
      "useCase": "Repository context packaging",
      "description": "Package repositories into files for LLM context.",
      "agentUse": "Use repomix to package repositories into files for LLM context.",
      "features": [
        "Repository packing",
        "LLM context",
        "File filtering"
      ],
      "example": "repomix --help",
      "featured": false,
      "website": "https://github.com/yamadashy/repomix#readme",
      "docs": "https://github.com/yamadashy/repomix#readme",
      "stars": 29657,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:17.552Z"
    },
    {
      "slug": "summarize",
      "name": "Summarize",
      "repo": "steipete/summarize",
      "category": "Files & documents",
      "command": "summarize",
      "useCase": "Summarize source material",
      "description": "Extract and summarize webpages, videos, podcasts, and files.",
      "agentUse": "Use summarize to extract and summarize webpages, videos, podcasts, and files.",
      "features": [
        "Webpage extraction",
        "Media transcripts",
        "File summaries"
      ],
      "example": "summarize \"https://example.com\" --extract --plain",
      "featured": false,
      "website": "https://github.com/steipete/summarize#readme",
      "docs": "https://github.com/steipete/summarize#readme",
      "stars": 6898,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:18.015Z"
    },
    {
      "slug": "shot-scraper",
      "name": "shot-scraper",
      "repo": "simonw/shot-scraper",
      "category": "Browser automation",
      "command": "shot-scraper",
      "useCase": "Website capture and scraping",
      "description": "Capture website screenshots and scrape using JavaScript.",
      "agentUse": "Use shot-scraper to capture website screenshots and scrape using JavaScript.",
      "features": [
        "Screenshots",
        "JavaScript scraping",
        "Browser automation"
      ],
      "example": "shot-scraper https://example.com/",
      "featured": false,
      "website": "https://github.com/simonw/shot-scraper#readme",
      "docs": "https://github.com/simonw/shot-scraper#readme",
      "stars": 2619,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:18.264Z"
    },
    {
      "slug": "google-workspace-cli",
      "name": "Google Workspace CLI (gws)",
      "repo": "googleworkspace/cli",
      "category": "Productivity & communication",
      "command": "gws",
      "useCase": "Google Workspace automation",
      "description": "Operate Gmail, Drive, Calendar, Docs, and Sheets.",
      "agentUse": "Use gws to operate Gmail, Drive, Calendar, Docs, and Sheets.",
      "features": [
        "Gmail and Calendar",
        "Drive and Docs",
        "Sheets API"
      ],
      "example": "gws drive files list --params '{\"pageSize\": 5}'",
      "featured": false,
      "website": "https://github.com/googleworkspace/cli#readme",
      "docs": "https://github.com/googleworkspace/cli#readme",
      "stars": 32647,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:18.541Z"
    },
    {
      "slug": "gogcli",
      "name": "gogcli (gog)",
      "repo": "openclaw/gogcli",
      "category": "Productivity & communication",
      "command": "gog",
      "useCase": "Google account workflows",
      "description": "Manage Google services with structured output and account routing.",
      "agentUse": "Use gog to manage Google services with structured output and account routing.",
      "features": [
        "Account routing",
        "Structured output",
        "Google services"
      ],
      "example": "gog --readonly gmail search 'is:unread newer_than:7d' --max 10 --json",
      "featured": false,
      "website": "https://github.com/openclaw/gogcli#readme",
      "docs": "https://github.com/openclaw/gogcli#readme",
      "stars": 8634,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:19.252Z"
    },
    {
      "slug": "linear-cli",
      "name": "Linear CLI",
      "repo": "schpet/linear-cli",
      "category": "Git & collaboration",
      "command": "linear",
      "useCase": "Linear issue workflows",
      "description": "Manage Linear issues and associated development workflows.",
      "agentUse": "Use linear to manage Linear issues and associated development workflows.",
      "features": [
        "Issue search",
        "Status updates",
        "Branch workflows"
      ],
      "example": "linear issue query --search \"login bug\"",
      "featured": false,
      "website": "https://github.com/schpet/linear-cli#readme",
      "docs": "https://github.com/schpet/linear-cli#readme",
      "stars": 1072,
      "license": "ISC",
      "checkedAt": "2026-12-06T15:38:19.433Z"
    },
    {
      "slug": "beads",
      "name": "Beads (bd)",
      "repo": "gastownhall/beads",
      "category": "Git & collaboration",
      "command": "bd",
      "useCase": "Task dependency tracking",
      "description": "Track tasks, dependencies, blockers, and project memory.",
      "agentUse": "Use bd to track tasks, dependencies, blockers, and project memory.",
      "features": [
        "Task tracking",
        "Dependency graphs",
        "Project memory"
      ],
      "example": "bd ready --json",
      "featured": false,
      "website": "https://github.com/gastownhall/beads#readme",
      "docs": "https://github.com/gastownhall/beads#readme",
      "stars": 29425,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:19.980Z"
    },
    {
      "slug": "himalaya",
      "name": "Himalaya",
      "repo": "pimalaya/himalaya",
      "category": "Productivity & communication",
      "command": "himalaya",
      "useCase": "Email workflows",
      "description": "Read, search, organize, and send email.",
      "agentUse": "Use himalaya to read, search, organize, and send email.",
      "features": [
        "Mailbox search",
        "Message organization",
        "Email sending"
      ],
      "example": "himalaya envelope list --page 2",
      "featured": false,
      "website": "https://github.com/pimalaya/himalaya#readme",
      "docs": "https://github.com/pimalaya/himalaya#readme",
      "stars": 7788,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:20.428Z"
    },
    {
      "slug": "remindctl",
      "name": "remindctl",
      "repo": "openclaw/remindctl",
      "category": "Productivity & communication",
      "command": "remindctl",
      "useCase": "Apple Reminders workflows",
      "description": "Create, search, update, and complete Apple Reminders.",
      "agentUse": "Use remindctl to create, search, update, and complete Apple Reminders.",
      "features": [
        "Reminder search",
        "Due dates",
        "Task completion"
      ],
      "example": "remindctl search \"project\" --completed --json",
      "featured": false,
      "website": "https://github.com/openclaw/remindctl#readme",
      "docs": "https://github.com/openclaw/remindctl#readme",
      "stars": 432,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:20.862Z"
    },
    {
      "slug": "imsg",
      "name": "imsg",
      "repo": "openclaw/imsg",
      "category": "Productivity & communication",
      "command": "imsg",
      "useCase": "Apple Messages access",
      "description": "Read and send messages through Apple Messages.",
      "agentUse": "Use imsg to read and send messages through Apple Messages.",
      "features": [
        "Chat history",
        "Message watching",
        "Message sending"
      ],
      "example": "imsg chats --limit 10 --json",
      "featured": false,
      "website": "https://github.com/openclaw/imsg#readme",
      "docs": "https://github.com/openclaw/imsg#readme",
      "stars": 1427,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:21.286Z"
    },
    {
      "slug": "wacli",
      "name": "wacli",
      "repo": "openclaw/wacli",
      "category": "Productivity & communication",
      "command": "wacli",
      "useCase": "WhatsApp workflows",
      "description": "Synchronize, search, and send WhatsApp messages.",
      "agentUse": "Use wacli to synchronize, search, and send WhatsApp messages.",
      "features": [
        "Message synchronization",
        "Message search",
        "Message sending"
      ],
      "example": "wacli --read-only --json messages search \"invoice\"",
      "featured": false,
      "website": "https://github.com/openclaw/wacli#readme",
      "docs": "https://github.com/openclaw/wacli#readme",
      "stars": 2972,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:21.718Z"
    },
    {
      "slug": "sonoscli",
      "name": "sonoscli",
      "repo": "steipete/sonoscli",
      "category": "Productivity & communication",
      "command": "sonos",
      "useCase": "Sonos playback control",
      "description": "Control Sonos speakers and playback.",
      "agentUse": "Use sonos to control Sonos speakers and playback.",
      "features": [
        "Speaker discovery",
        "Playback control",
        "Speaker grouping"
      ],
      "example": "sonos --help",
      "featured": false,
      "website": "https://github.com/steipete/sonoscli#readme",
      "docs": "https://github.com/steipete/sonoscli#readme",
      "stars": 195,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:21.925Z"
    },
    {
      "slug": "goplaces",
      "name": "goplaces",
      "repo": "openclaw/goplaces",
      "category": "Data & APIs",
      "command": "goplaces",
      "useCase": "Google Places lookup",
      "description": "Search places and retrieve Google Places information.",
      "agentUse": "Use goplaces to search places and retrieve Google Places information.",
      "features": [
        "Place search",
        "Place details",
        "JSON output"
      ],
      "example": "goplaces search \"coffee near Central Park\" --limit 5 --json",
      "featured": false,
      "website": "https://github.com/openclaw/goplaces#readme",
      "docs": "https://github.com/openclaw/goplaces#readme",
      "stars": 268,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:22.466Z"
    },
    {
      "slug": "railway-cli",
      "name": "Railway CLI",
      "repo": "railwayapp/cli",
      "category": "Cloud & deployment",
      "command": "railway",
      "useCase": "Railway service operations",
      "description": "Operate Railway projects and services.",
      "agentUse": "Use railway to operate Railway projects and services.",
      "features": [
        "Project management",
        "Service deployment",
        "Deployment logs"
      ],
      "example": "railway --help",
      "featured": false,
      "website": "https://github.com/railwayapp/cli#readme",
      "docs": "https://github.com/railwayapp/cli#readme",
      "stars": 634,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:22.735Z"
    },
    {
      "slug": "aws-cli",
      "name": "AWS CLI",
      "repo": "aws/aws-cli",
      "category": "Cloud & deployment",
      "command": "aws",
      "useCase": "AWS resource management",
      "description": "Manage AWS compute, storage, networking, and other services.",
      "agentUse": "Use aws to manage AWS compute, storage, networking, and other services.",
      "features": [
        "Compute resources",
        "Object storage",
        "Service APIs"
      ],
      "example": "aws --version",
      "featured": false,
      "website": "https://github.com/aws/aws-cli#readme",
      "docs": "https://github.com/aws/aws-cli#readme",
      "stars": 17404,
      "license": null,
      "checkedAt": "2026-12-06T15:38:23.289Z"
    },
    {
      "slug": "azure-cli",
      "name": "Azure CLI",
      "repo": "Azure/azure-cli",
      "category": "Cloud & deployment",
      "command": "az",
      "useCase": "Azure resource management",
      "description": "Create and manage Azure resources.",
      "agentUse": "Use az to create and manage Azure resources.",
      "features": [
        "Resource groups",
        "Cloud services",
        "Account management"
      ],
      "example": "az --help",
      "featured": false,
      "website": "https://github.com/Azure/azure-cli#readme",
      "docs": "https://github.com/Azure/azure-cli#readme",
      "stars": 4676,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:23.610Z"
    },
    {
      "slug": "doctl",
      "name": "DigitalOcean (doctl)",
      "repo": "digitalocean/doctl",
      "category": "Cloud & deployment",
      "command": "doctl",
      "useCase": "DigitalOcean operations",
      "description": "Manage droplets, databases, Kubernetes, and other resources.",
      "agentUse": "Use doctl to manage droplets, databases, Kubernetes, and other resources.",
      "features": [
        "Droplets",
        "Managed databases",
        "Kubernetes clusters"
      ],
      "example": "doctl --help",
      "featured": false,
      "website": "https://github.com/digitalocean/doctl#readme",
      "docs": "https://github.com/digitalocean/doctl#readme",
      "stars": 3456,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:23.847Z"
    },
    {
      "slug": "hcloud",
      "name": "Hetzner Cloud (hcloud)",
      "repo": "hetznercloud/cli",
      "category": "Cloud & deployment",
      "command": "hcloud",
      "useCase": "Hetzner Cloud operations",
      "description": "Manage cloud servers, networks, volumes, and load balancers.",
      "agentUse": "Use hcloud to manage cloud servers, networks, volumes, and load balancers.",
      "features": [
        "Cloud servers",
        "Networks and volumes",
        "Load balancers"
      ],
      "example": "hcloud --help",
      "featured": false,
      "website": "https://github.com/hetznercloud/cli#readme",
      "docs": "https://github.com/hetznercloud/cli#readme",
      "stars": 1887,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:24.239Z"
    },
    {
      "slug": "scaleway-cli",
      "name": "Scaleway CLI",
      "repo": "scaleway/scaleway-cli",
      "category": "Cloud & deployment",
      "command": "scw",
      "useCase": "Scaleway resource management",
      "description": "Manage Scaleway cloud resources.",
      "agentUse": "Use scw to manage Scaleway cloud resources.",
      "features": [
        "Compute instances",
        "Cloud resources",
        "Resource listing"
      ],
      "example": "scw instance server list",
      "featured": false,
      "website": "https://github.com/scaleway/scaleway-cli#readme",
      "docs": "https://github.com/scaleway/scaleway-cli#readme",
      "stars": 1033,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:24.701Z"
    },
    {
      "slug": "linode-cli",
      "name": "Linode CLI",
      "repo": "linode/linode-cli",
      "category": "Cloud & deployment",
      "command": "linode-cli",
      "useCase": "Linode infrastructure operations",
      "description": "Operate Linode infrastructure through its API.",
      "agentUse": "Use linode-cli to operate Linode infrastructure through its API.",
      "features": [
        "Compute instances",
        "API access",
        "Resource management"
      ],
      "example": "linode-cli --help",
      "featured": false,
      "website": "https://github.com/linode/linode-cli#readme",
      "docs": "https://github.com/linode/linode-cli#readme",
      "stars": 444,
      "license": "BSD-3-Clause",
      "checkedAt": "2026-12-06T15:38:25.160Z"
    },
    {
      "slug": "ovhcloud-cli",
      "name": "OVHcloud CLI",
      "repo": "ovh/ovhcloud-cli",
      "category": "Cloud & deployment",
      "command": "ovhcloud",
      "useCase": "OVHcloud service operations",
      "description": "Manage OVHcloud services.",
      "agentUse": "Use ovhcloud to manage OVHcloud services.",
      "features": [
        "Cloud services",
        "Resource management",
        "Service APIs"
      ],
      "example": "ovhcloud --help",
      "featured": false,
      "website": "https://github.com/ovh/ovhcloud-cli#readme",
      "docs": "https://github.com/ovh/ovhcloud-cli#readme",
      "stars": 240,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:25.461Z"
    },
    {
      "slug": "netlify-cli",
      "name": "Netlify CLI",
      "repo": "netlify/cli",
      "category": "Cloud & deployment",
      "command": "netlify",
      "useCase": "Netlify development and deployment",
      "description": "Develop locally and deploy Netlify sites.",
      "agentUse": "Use netlify to develop locally and deploy Netlify sites.",
      "features": [
        "Local development",
        "Site deployments",
        "Project management"
      ],
      "example": "netlify --help",
      "featured": false,
      "website": "https://github.com/netlify/cli#readme",
      "docs": "https://github.com/netlify/cli#readme",
      "stars": 1937,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:26.073Z"
    },
    {
      "slug": "render-cli",
      "name": "Render CLI",
      "repo": "render-oss/cli",
      "category": "Cloud & deployment",
      "command": "render",
      "useCase": "Render service operations",
      "description": "Manage Render services and deployments.",
      "agentUse": "Use render to manage Render services and deployments.",
      "features": [
        "Service management",
        "Deployments",
        "Logs"
      ],
      "example": "render --help",
      "featured": false,
      "website": "https://github.com/render-oss/cli#readme",
      "docs": "https://render.com/docs/cli",
      "stars": 143,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:26.278Z"
    },
    {
      "slug": "firebase-cli",
      "name": "Firebase CLI",
      "repo": "firebase/firebase-tools",
      "category": "Cloud & deployment",
      "command": "firebase",
      "useCase": "Firebase project workflows",
      "description": "Deploy Firebase projects and run local emulators.",
      "agentUse": "Use firebase to deploy Firebase projects and run local emulators.",
      "features": [
        "Project deployment",
        "Local emulators",
        "Firebase services"
      ],
      "example": "firebase --help",
      "featured": false,
      "website": "https://github.com/firebase/firebase-tools#readme",
      "docs": "https://github.com/firebase/firebase-tools#readme",
      "stars": 4500,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:26.928Z"
    },
    {
      "slug": "neonctl",
      "name": "Neon CLI (neonctl)",
      "repo": "neondatabase/neonctl",
      "category": "Data & APIs",
      "command": "neonctl",
      "useCase": "Postgres database branching",
      "description": "Manage Postgres projects and database branches.",
      "agentUse": "Use neonctl to manage Postgres projects and database branches.",
      "features": [
        "Project management",
        "Database branches",
        "Connection strings"
      ],
      "example": "neonctl projects list",
      "featured": false,
      "website": "https://github.com/neondatabase/neonctl#readme",
      "docs": "https://github.com/neondatabase/neonctl#readme",
      "stars": 121,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:27.191Z"
    },
    {
      "slug": "ecctl",
      "name": "Elastic Cloud (ecctl)",
      "repo": "elastic/ecctl",
      "category": "Cloud & deployment",
      "command": "ecctl",
      "useCase": "Elastic Cloud operations",
      "description": "Operate Elastic Cloud deployments through its APIs.",
      "agentUse": "Use ecctl to operate Elastic Cloud deployments through its APIs.",
      "features": [
        "Deployment management",
        "Cloud API access",
        "Resource inspection"
      ],
      "example": "ecctl --help",
      "featured": false,
      "website": "https://github.com/elastic/ecctl#readme",
      "docs": "https://github.com/elastic/ecctl#readme",
      "stars": 58,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:27.424Z"
    },
    {
      "slug": "stripe-cli",
      "name": "Stripe CLI",
      "repo": "stripe/stripe-cli",
      "category": "Data & APIs",
      "command": "stripe",
      "useCase": "Stripe API development",
      "description": "Manage API objects, test webhooks, inspect request logs.",
      "agentUse": "Use stripe to manage API objects, test webhooks, inspect request logs.",
      "features": [
        "API objects",
        "Webhook testing",
        "Request logs"
      ],
      "example": "stripe --help",
      "featured": false,
      "website": "https://github.com/stripe/stripe-cli#readme",
      "docs": "https://github.com/stripe/stripe-cli#readme",
      "stars": 2247,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:27.850Z"
    },
    {
      "slug": "wp-cli",
      "name": "WP-CLI",
      "repo": "wp-cli/wp-cli",
      "category": "Data & APIs",
      "command": "wp",
      "useCase": "WordPress administration",
      "description": "Manage WordPress content, plugins, users, and configuration.",
      "agentUse": "Use wp to manage WordPress content, plugins, users, and configuration.",
      "features": [
        "Content management",
        "Plugin management",
        "User administration"
      ],
      "example": "wp help",
      "featured": false,
      "website": "https://github.com/wp-cli/wp-cli#readme",
      "docs": "https://github.com/wp-cli/wp-cli#readme",
      "stars": 5182,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:28.104Z"
    },
    {
      "slug": "shopify-cli",
      "name": "Shopify CLI",
      "repo": "Shopify/cli",
      "category": "Cloud & deployment",
      "command": "shopify",
      "useCase": "Shopify development",
      "description": "Build and deploy Shopify apps, themes, and storefronts.",
      "agentUse": "Use shopify to build and deploy Shopify apps, themes, and storefronts.",
      "features": [
        "App development",
        "Theme workflows",
        "Storefront deployment"
      ],
      "example": "shopify --help",
      "featured": false,
      "website": "https://github.com/Shopify/cli#readme",
      "docs": "https://github.com/Shopify/cli#readme",
      "stars": 786,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:28.457Z"
    },
    {
      "slug": "salesforce-cli",
      "name": "Salesforce CLI (sf)",
      "repo": "salesforcecli/cli",
      "category": "Cloud & deployment",
      "command": "sf",
      "useCase": "Salesforce development",
      "description": "Develop, test, and deploy Salesforce projects.",
      "agentUse": "Use sf to develop, test, and deploy Salesforce projects.",
      "features": [
        "Project development",
        "Test execution",
        "Deployment workflows"
      ],
      "example": "sf --help",
      "featured": false,
      "website": "https://github.com/salesforcecli/cli#readme",
      "docs": "https://github.com/salesforcecli/cli#readme",
      "stars": 189,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:28.936Z"
    },
    {
      "slug": "microsoft-365-cli",
      "name": "CLI for Microsoft 365",
      "repo": "pnp/cli-microsoft365",
      "category": "Productivity & communication",
      "command": "m365",
      "useCase": "Microsoft 365 administration",
      "description": "Manage Microsoft 365 and SharePoint resources.",
      "agentUse": "Use m365 to manage Microsoft 365 and SharePoint resources.",
      "features": [
        "SharePoint sites",
        "Microsoft 365 resources",
        "Structured output"
      ],
      "example": "m365 spo site get --help",
      "featured": false,
      "website": "https://github.com/pnp/cli-microsoft365#readme",
      "docs": "https://github.com/pnp/cli-microsoft365#readme",
      "stars": 1495,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:29.378Z"
    },
    {
      "slug": "twilio-cli",
      "name": "Twilio CLI",
      "repo": "twilio/twilio-cli",
      "category": "Data & APIs",
      "command": "twilio",
      "useCase": "Twilio API workflows",
      "description": "Operate Twilio APIs and communications resources.",
      "agentUse": "Use twilio to operate Twilio APIs and communications resources.",
      "features": [
        "API access",
        "Communications resources",
        "Account workflows"
      ],
      "example": "twilio --help",
      "featured": false,
      "website": "https://github.com/twilio/twilio-cli#readme",
      "docs": "https://github.com/twilio/twilio-cli#readme",
      "stars": 194,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:29.589Z"
    },
    {
      "slug": "algolia-cli",
      "name": "Algolia CLI",
      "repo": "algolia/cli",
      "category": "Data & APIs",
      "command": "algolia",
      "useCase": "Search index management",
      "description": "Manage search indices, records, and configuration.",
      "agentUse": "Use algolia to manage search indices, records, and configuration.",
      "features": [
        "Search indices",
        "Record management",
        "Index configuration"
      ],
      "example": "algolia --help",
      "featured": false,
      "website": "https://github.com/algolia/cli#readme",
      "docs": "https://github.com/algolia/cli#readme",
      "stars": 110,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:30.197Z"
    },
    {
      "slug": "contentful-cli",
      "name": "Contentful CLI",
      "repo": "contentful/contentful-cli",
      "category": "Data & APIs",
      "command": "contentful",
      "useCase": "Contentful content operations",
      "description": "Manage spaces and import, export, or migrate content.",
      "agentUse": "Use contentful to manage spaces and import, export, or migrate content.",
      "features": [
        "Space management",
        "Content import and export",
        "Content migration"
      ],
      "example": "contentful space --help",
      "featured": false,
      "website": "https://github.com/contentful/contentful-cli#readme",
      "docs": "https://github.com/contentful/contentful-cli#readme",
      "stars": 361,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:30.614Z"
    },
    {
      "slug": "sanity-cli",
      "name": "Sanity CLI",
      "repo": "sanity-io/cli",
      "category": "Data & APIs",
      "command": "sanity",
      "useCase": "Sanity project management",
      "description": "Manage datasets, validate schemas, and deploy projects.",
      "agentUse": "Use sanity to manage datasets, validate schemas, and deploy projects.",
      "features": [
        "Dataset management",
        "Schema validation",
        "Project deployment"
      ],
      "example": "sanity --help",
      "featured": false,
      "website": "https://github.com/sanity-io/cli#readme",
      "docs": "https://github.com/sanity-io/cli#readme",
      "stars": 11,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:31.083Z"
    },
    {
      "slug": "podman",
      "name": "Podman",
      "repo": "podman-container-tools/podman",
      "category": "Cloud & deployment",
      "command": "podman",
      "useCase": "Container and pod management",
      "description": "Build and manage containers and pods.",
      "agentUse": "Use podman to build and manage containers and pods.",
      "features": [
        "Container images",
        "Container execution",
        "Pod management"
      ],
      "example": "podman --help",
      "featured": false,
      "website": "https://github.com/podman-container-tools/podman#readme",
      "docs": "https://github.com/podman-container-tools/podman#readme",
      "stars": 33472,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:31.669Z"
    },
    {
      "slug": "helm",
      "name": "Helm",
      "repo": "helm/helm",
      "category": "Cloud & deployment",
      "command": "helm",
      "useCase": "Kubernetes package management",
      "description": "Install, upgrade, and manage Kubernetes applications.",
      "agentUse": "Use helm to install, upgrade, and manage Kubernetes applications.",
      "features": [
        "Chart installation",
        "Release upgrades",
        "Application management"
      ],
      "example": "helm --help",
      "featured": false,
      "website": "https://github.com/helm/helm#readme",
      "docs": "https://github.com/helm/helm#readme",
      "stars": 30606,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:31.897Z"
    },
    {
      "slug": "opentofu",
      "name": "OpenTofu",
      "repo": "opentofu/opentofu",
      "category": "Cloud & deployment",
      "command": "tofu",
      "useCase": "Infrastructure provisioning",
      "description": "Plan and provision infrastructure from configuration.",
      "agentUse": "Use tofu to plan and provision infrastructure from configuration.",
      "features": [
        "Infrastructure plans",
        "Resource provisioning",
        "Configuration workflows"
      ],
      "example": "tofu --help",
      "featured": false,
      "website": "https://github.com/opentofu/opentofu#readme",
      "docs": "https://github.com/opentofu/opentofu#readme",
      "stars": 31093,
      "license": "MPL-2.0",
      "checkedAt": "2026-12-06T15:38:32.136Z"
    },
    {
      "slug": "pulumi",
      "name": "Pulumi",
      "repo": "pulumi/pulumi",
      "category": "Cloud & deployment",
      "command": "pulumi",
      "useCase": "Infrastructure as code",
      "description": "Provision infrastructure using programming languages.",
      "agentUse": "Use pulumi to provision infrastructure using programming languages.",
      "features": [
        "Programming language support",
        "Infrastructure previews",
        "Resource provisioning"
      ],
      "example": "pulumi --help",
      "featured": false,
      "website": "https://github.com/pulumi/pulumi#readme",
      "docs": "https://github.com/pulumi/pulumi#readme",
      "stars": 25982,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:32.595Z"
    },
    {
      "slug": "ansible",
      "name": "Ansible",
      "repo": "ansible/ansible",
      "category": "Cloud & deployment",
      "command": "ansible",
      "useCase": "Server configuration automation",
      "description": "Configure servers and execute deployment playbooks.",
      "agentUse": "Use ansible to configure servers and execute deployment playbooks.",
      "features": [
        "Server configuration",
        "Inventory management",
        "Deployment playbooks"
      ],
      "example": "ansible --help",
      "featured": false,
      "website": "https://github.com/ansible/ansible#readme",
      "docs": "https://github.com/ansible/ansible#readme",
      "stars": 71806,
      "license": "GPL-3.0",
      "checkedAt": "2026-12-06T15:38:32.811Z"
    },
    {
      "slug": "argocd",
      "name": "Argo CD CLI",
      "repo": "argoproj/argo-cd",
      "category": "Cloud & deployment",
      "command": "argocd",
      "useCase": "Kubernetes deployment synchronization",
      "description": "Synchronize and manage Kubernetes application deployments.",
      "agentUse": "Use argocd to synchronize and manage Kubernetes application deployments.",
      "features": [
        "Application synchronization",
        "Deployment status",
        "GitOps workflows"
      ],
      "example": "argocd --help",
      "featured": false,
      "website": "https://github.com/argoproj/argo-cd#readme",
      "docs": "https://github.com/argoproj/argo-cd#readme",
      "stars": 24768,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:33.282Z"
    },
    {
      "slug": "flux-cli",
      "name": "Flux CLI",
      "repo": "fluxcd/flux2",
      "category": "Cloud & deployment",
      "command": "flux",
      "useCase": "GitOps delivery management",
      "description": "Bootstrap and manage GitOps delivery workflows.",
      "agentUse": "Use flux to bootstrap and manage GitOps delivery workflows.",
      "features": [
        "Cluster bootstrap",
        "Delivery reconciliation",
        "GitOps resources"
      ],
      "example": "flux --help",
      "featured": false,
      "website": "https://github.com/fluxcd/flux2#readme",
      "docs": "https://github.com/fluxcd/flux2#readme",
      "stars": 8581,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:33.616Z"
    },
    {
      "slug": "kind",
      "name": "kind",
      "repo": "kubernetes-sigs/kind",
      "category": "Cloud & deployment",
      "command": "kind",
      "useCase": "Disposable Kubernetes clusters",
      "description": "Create disposable Kubernetes clusters for testing.",
      "agentUse": "Use kind to create disposable Kubernetes clusters for testing.",
      "features": [
        "Local clusters",
        "Container-based nodes",
        "Test environments"
      ],
      "example": "kind --help",
      "featured": false,
      "website": "https://github.com/kubernetes-sigs/kind#readme",
      "docs": "https://github.com/kubernetes-sigs/kind#readme",
      "stars": 15671,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:33.830Z"
    },
    {
      "slug": "minikube",
      "name": "minikube",
      "repo": "kubernetes/minikube",
      "category": "Cloud & deployment",
      "command": "minikube",
      "useCase": "Local Kubernetes environments",
      "description": "Run and manage local Kubernetes environments.",
      "agentUse": "Use minikube to run and manage local Kubernetes environments.",
      "features": [
        "Local clusters",
        "Cluster management",
        "Development environments"
      ],
      "example": "minikube --help",
      "featured": false,
      "website": "https://github.com/kubernetes/minikube#readme",
      "docs": "https://github.com/kubernetes/minikube#readme",
      "stars": 32288,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:34.278Z"
    },
    {
      "slug": "sops",
      "name": "SOPS",
      "repo": "getsops/sops",
      "category": "Security & secrets",
      "command": "sops",
      "useCase": "Encrypted configuration",
      "description": "Encrypt and decrypt configuration and secret files.",
      "agentUse": "Use sops to encrypt and decrypt configuration and secret files.",
      "features": [
        "Configuration encryption",
        "Secret file editing",
        "Decryption"
      ],
      "example": "sops --help",
      "featured": false,
      "website": "https://github.com/getsops/sops#readme",
      "docs": "https://github.com/getsops/sops#readme",
      "stars": 23978,
      "license": "MPL-2.0",
      "checkedAt": "2026-12-06T15:38:34.482Z"
    },
    {
      "slug": "age",
      "name": "age",
      "repo": "FiloSottile/age",
      "category": "Security & secrets",
      "command": "age",
      "useCase": "File encryption",
      "description": "Encrypt and decrypt files in shell workflows.",
      "agentUse": "Use age to encrypt and decrypt files in shell workflows.",
      "features": [
        "File encryption",
        "File decryption",
        "Shell workflows"
      ],
      "example": "age --help",
      "featured": false,
      "website": "https://github.com/FiloSottile/age#readme",
      "docs": "https://github.com/FiloSottile/age#readme",
      "stars": 24782,
      "license": "BSD-3-Clause",
      "checkedAt": "2026-12-06T15:38:34.904Z"
    },
    {
      "slug": "bitwarden-cli",
      "name": "Bitwarden CLI",
      "repo": "bitwarden/clients",
      "category": "Security & secrets",
      "command": "bw",
      "useCase": "Password vault automation",
      "description": "Access and manage vault items programmatically.",
      "agentUse": "Use bw to access and manage vault items programmatically.",
      "features": [
        "Vault item access",
        "Vault synchronization",
        "Item management"
      ],
      "example": "bw --help",
      "featured": false,
      "website": "https://github.com/bitwarden/clients#readme",
      "docs": "https://bitwarden.com/help/cli/",
      "stars": 14391,
      "license": null,
      "checkedAt": "2026-12-06T15:38:35.347Z"
    },
    {
      "slug": "doppler-cli",
      "name": "Doppler CLI",
      "repo": "DopplerHQ/cli",
      "category": "Security & secrets",
      "command": "doppler",
      "useCase": "Application secret delivery",
      "description": "Retrieve and inject secrets into applications.",
      "agentUse": "Use doppler to retrieve and inject secrets into applications.",
      "features": [
        "Secret retrieval",
        "Environment injection",
        "Project configuration"
      ],
      "example": "doppler --help",
      "featured": false,
      "website": "https://github.com/DopplerHQ/cli#readme",
      "docs": "https://github.com/DopplerHQ/cli#readme",
      "stars": 408,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:35.625Z"
    },
    {
      "slug": "infisical-cli",
      "name": "Infisical CLI",
      "repo": "Infisical/cli",
      "category": "Security & secrets",
      "command": "infisical",
      "useCase": "Application secrets management",
      "description": "Inject, export, and manage application secrets.",
      "agentUse": "Use infisical to inject, export, and manage application secrets.",
      "features": [
        "Secret injection",
        "Secret export",
        "Environment management"
      ],
      "example": "infisical --help",
      "featured": false,
      "website": "https://github.com/Infisical/cli#readme",
      "docs": "https://github.com/Infisical/cli#readme",
      "stars": 107,
      "license": null,
      "checkedAt": "2026-12-06T15:38:35.869Z"
    },
    {
      "slug": "trivy",
      "name": "Trivy",
      "repo": "aquasecurity/trivy",
      "category": "Testing & quality",
      "command": "trivy",
      "useCase": "Container and repository security",
      "description": "Scan containers and repositories for security issues.",
      "agentUse": "Use trivy to scan containers and repositories for security issues.",
      "features": [
        "Vulnerability scanning",
        "Misconfiguration checks",
        "Repository scanning"
      ],
      "example": "trivy --help",
      "featured": false,
      "website": "https://github.com/aquasecurity/trivy#readme",
      "docs": "https://github.com/aquasecurity/trivy#readme",
      "stars": 40055,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:36.108Z"
    },
    {
      "slug": "syft",
      "name": "Syft",
      "repo": "anchore/syft",
      "category": "Testing & quality",
      "command": "syft",
      "useCase": "Software inventory generation",
      "description": "Generate software bills of materials.",
      "agentUse": "Use syft to generate software bills of materials.",
      "features": [
        "SBOM generation",
        "Image analysis",
        "Filesystem analysis"
      ],
      "example": "syft --help",
      "featured": false,
      "website": "https://github.com/anchore/syft#readme",
      "docs": "https://github.com/anchore/syft#readme",
      "stars": 10028,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:36.464Z"
    },
    {
      "slug": "grype",
      "name": "Grype",
      "repo": "anchore/grype",
      "category": "Testing & quality",
      "command": "grype",
      "useCase": "Vulnerability detection",
      "description": "Find vulnerabilities in images and filesystems.",
      "agentUse": "Use grype to find vulnerabilities in images and filesystems.",
      "features": [
        "Image scanning",
        "Filesystem scanning",
        "Vulnerability reports"
      ],
      "example": "grype --help",
      "featured": false,
      "website": "https://github.com/anchore/grype#readme",
      "docs": "https://github.com/anchore/grype#readme",
      "stars": 13412,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:36.754Z"
    },
    {
      "slug": "trufflehog",
      "name": "TruffleHog",
      "repo": "trufflesecurity/trufflehog",
      "category": "Testing & quality",
      "command": "trufflehog",
      "useCase": "Exposed credential detection",
      "description": "Find and verify exposed credentials.",
      "agentUse": "Use trufflehog to find and verify exposed credentials.",
      "features": [
        "Credential discovery",
        "Secret verification",
        "Repository scanning"
      ],
      "example": "trufflehog --help",
      "featured": false,
      "website": "https://github.com/trufflesecurity/trufflehog#readme",
      "docs": "https://github.com/trufflesecurity/trufflehog#readme",
      "stars": 29887,
      "license": "AGPL-3.0",
      "checkedAt": "2026-12-06T15:38:37.207Z"
    },
    {
      "slug": "cosign",
      "name": "Cosign",
      "repo": "sigstore/cosign",
      "category": "Security & secrets",
      "command": "cosign",
      "useCase": "Artifact signature verification",
      "description": "Sign and verify container images and artifacts.",
      "agentUse": "Use cosign to sign and verify container images and artifacts.",
      "features": [
        "Image signing",
        "Artifact signatures",
        "Signature verification"
      ],
      "example": "cosign --help",
      "featured": false,
      "website": "https://github.com/sigstore/cosign#readme",
      "docs": "https://github.com/sigstore/cosign#readme",
      "stars": 6507,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:37.619Z"
    },
    {
      "slug": "snyk-cli",
      "name": "Snyk CLI",
      "repo": "snyk/cli",
      "category": "Testing & quality",
      "command": "snyk",
      "useCase": "Project security scanning",
      "description": "Scan projects for security vulnerabilities.",
      "agentUse": "Use snyk to scan projects for security vulnerabilities.",
      "features": [
        "Dependency scanning",
        "Container scanning",
        "Security reports"
      ],
      "example": "snyk --help",
      "featured": false,
      "website": "https://github.com/snyk/cli#readme",
      "docs": "https://github.com/snyk/cli#readme",
      "stars": 5724,
      "license": null,
      "checkedAt": "2026-12-06T15:38:38.201Z"
    },
    {
      "slug": "sentry-cli",
      "name": "Sentry CLI",
      "repo": "getsentry/cli",
      "category": "Testing & quality",
      "command": "sentry",
      "useCase": "Sentry issue investigation",
      "description": "Interact with Sentry from the terminal.",
      "agentUse": "Use sentry to interact with Sentry from the terminal.",
      "features": [
        "Issue inspection",
        "Event details",
        "Project access"
      ],
      "example": "sentry --help",
      "featured": false,
      "website": "https://github.com/getsentry/cli#readme",
      "docs": "https://github.com/getsentry/cli/tree/main/packages/cli#readme",
      "stars": 124,
      "license": null,
      "checkedAt": "2026-12-06T15:38:38.406Z"
    },
    {
      "slug": "k6",
      "name": "k6",
      "repo": "grafana/k6",
      "category": "Testing & quality",
      "command": "k6",
      "useCase": "Load and performance testing",
      "description": "Execute load tests and measure performance.",
      "agentUse": "Use k6 to execute load tests and measure performance.",
      "features": [
        "Load test execution",
        "Performance metrics",
        "Scripted scenarios"
      ],
      "example": "k6 --help",
      "featured": false,
      "website": "https://github.com/grafana/k6#readme",
      "docs": "https://github.com/grafana/k6#readme",
      "stars": 32483,
      "license": "AGPL-3.0",
      "checkedAt": "2026-12-06T15:38:38.865Z"
    },
    {
      "slug": "lighthouse",
      "name": "Lighthouse",
      "repo": "GoogleChrome/lighthouse",
      "category": "Testing & quality",
      "command": "lighthouse",
      "useCase": "Website quality audits",
      "description": "Audit website performance, accessibility, and best practices.",
      "agentUse": "Use lighthouse to audit website performance, accessibility, and best practices.",
      "features": [
        "Performance audits",
        "Accessibility audits",
        "Best-practice checks"
      ],
      "example": "lighthouse https://example.com",
      "featured": false,
      "website": "https://github.com/GoogleChrome/lighthouse#readme",
      "docs": "https://github.com/GoogleChrome/lighthouse#readme",
      "stars": 31316,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:39.131Z"
    },
    {
      "slug": "axe-cli",
      "name": "axe CLI",
      "repo": "dequelabs/axe-core-npm",
      "category": "Testing & quality",
      "command": "axe",
      "useCase": "Web accessibility checks",
      "description": "Run automated web accessibility checks.",
      "agentUse": "Use axe to run automated web accessibility checks.",
      "features": [
        "Accessibility rules",
        "Page testing",
        "Violation reports"
      ],
      "example": "axe https://example.com",
      "featured": false,
      "website": "https://github.com/dequelabs/axe-core-npm#readme",
      "docs": "https://github.com/dequelabs/axe-core-npm/tree/develop/packages/cli#readme",
      "stars": 743,
      "license": "MPL-2.0",
      "checkedAt": "2026-12-06T15:38:39.386Z"
    },
    {
      "slug": "duckdb-cli",
      "name": "DuckDB CLI",
      "repo": "duckdb/duckdb",
      "category": "Data & APIs",
      "command": "duckdb",
      "useCase": "Analytical SQL queries",
      "description": "Query CSV, Parquet, and other data using SQL.",
      "agentUse": "Use duckdb to query CSV, Parquet, and other data using SQL.",
      "features": [
        "CSV queries",
        "Parquet queries",
        "Embedded SQL"
      ],
      "example": "duckdb -c \"SELECT 42;\"",
      "featured": false,
      "website": "https://github.com/duckdb/duckdb#readme",
      "docs": "https://github.com/duckdb/duckdb#readme",
      "stars": 43795,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:39.931Z"
    },
    {
      "slug": "sqlite-utils",
      "name": "sqlite-utils",
      "repo": "simonw/sqlite-utils",
      "category": "Data & APIs",
      "command": "sqlite-utils",
      "useCase": "SQLite data workflows",
      "description": "Create, query, and transform SQLite databases.",
      "agentUse": "Use sqlite-utils to create, query, and transform SQLite databases.",
      "features": [
        "Database creation",
        "SQL queries",
        "Data transformation"
      ],
      "example": "sqlite-utils --help",
      "featured": false,
      "website": "https://github.com/simonw/sqlite-utils#readme",
      "docs": "https://github.com/simonw/sqlite-utils#readme",
      "stars": 2314,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:40.156Z"
    },
    {
      "slug": "dbt-core",
      "name": "dbt Core",
      "repo": "dbt-labs/dbt-core",
      "category": "Data & APIs",
      "command": "dbt",
      "useCase": "SQL data transformations",
      "description": "Build and test SQL data transformations.",
      "agentUse": "Use dbt to build and test SQL data transformations.",
      "features": [
        "SQL models",
        "Transformation builds",
        "Data tests"
      ],
      "example": "dbt --help",
      "featured": false,
      "website": "https://github.com/dbt-labs/dbt-core#readme",
      "docs": "https://github.com/dbt-labs/dbt-core#readme",
      "stars": 14259,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:40.760Z"
    },
    {
      "slug": "sqlfluff",
      "name": "SQLFluff",
      "repo": "sqlfluff/sqlfluff",
      "category": "Testing & quality",
      "command": "sqlfluff",
      "useCase": "SQL linting and formatting",
      "description": "Lint and format SQL across dialects.",
      "agentUse": "Use sqlfluff to lint and format SQL across dialects.",
      "features": [
        "SQL linting",
        "SQL formatting",
        "Multiple dialects"
      ],
      "example": "sqlfluff --help",
      "featured": false,
      "website": "https://github.com/sqlfluff/sqlfluff#readme",
      "docs": "https://github.com/sqlfluff/sqlfluff#readme",
      "stars": 10047,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:41.012Z"
    },
    {
      "slug": "golang-migrate",
      "name": "golang-migrate",
      "repo": "golang-migrate/migrate",
      "category": "Data & APIs",
      "command": "migrate",
      "useCase": "Database migration execution",
      "description": "Apply and roll back database migrations.",
      "agentUse": "Use migrate to apply and roll back database migrations.",
      "features": [
        "Migration application",
        "Migration rollback",
        "Database drivers"
      ],
      "example": "migrate -help",
      "featured": false,
      "website": "https://github.com/golang-migrate/migrate#readme",
      "docs": "https://github.com/golang-migrate/migrate#readme",
      "stars": 19210,
      "license": null,
      "checkedAt": "2026-12-06T15:38:41.354Z"
    },
    {
      "slug": "atlas",
      "name": "Atlas",
      "repo": "ariga/atlas",
      "category": "Data & APIs",
      "command": "atlas",
      "useCase": "Schema inspection and migration",
      "description": "Inspect schemas and plan database migrations.",
      "agentUse": "Use atlas to inspect schemas and plan database migrations.",
      "features": [
        "Schema inspection",
        "Schema diffs",
        "Migration planning"
      ],
      "example": "atlas --help",
      "featured": false,
      "website": "https://github.com/ariga/atlas#readme",
      "docs": "https://github.com/ariga/atlas#readme",
      "stars": 8866,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:41.599Z"
    },
    {
      "slug": "miller",
      "name": "Miller (mlr)",
      "repo": "johnkerl/miller",
      "category": "Data & APIs",
      "command": "mlr",
      "useCase": "Tabular data processing",
      "description": "Filter, join, aggregate, and transform tabular data.",
      "agentUse": "Use mlr to filter, join, aggregate, and transform tabular data.",
      "features": [
        "Record filtering",
        "Joins and aggregation",
        "Data transformation"
      ],
      "example": "mlr --help",
      "featured": false,
      "website": "https://github.com/johnkerl/miller#readme",
      "docs": "https://github.com/johnkerl/miller#readme",
      "stars": 10073,
      "license": null,
      "checkedAt": "2026-12-06T15:38:42.142Z"
    },
    {
      "slug": "dolt",
      "name": "Dolt",
      "repo": "dolthub/dolt",
      "category": "Data & APIs",
      "command": "dolt",
      "useCase": "Versioned database workflows",
      "description": "Branch, diff, merge, and query versioned databases.",
      "agentUse": "Use dolt to branch, diff, merge, and query versioned databases.",
      "features": [
        "SQL queries",
        "Database branching",
        "Database diffs and merges"
      ],
      "example": "dolt --help",
      "featured": false,
      "website": "https://github.com/dolthub/dolt#readme",
      "docs": "https://github.com/dolthub/dolt#readme",
      "stars": 25059,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:42.672Z"
    },
    {
      "slug": "yt-dlp",
      "name": "yt-dlp",
      "repo": "yt-dlp/yt-dlp",
      "category": "Files & documents",
      "command": "yt-dlp",
      "useCase": "Video metadata and media retrieval",
      "description": "Retrieve video metadata, subtitles, and media.",
      "agentUse": "Use yt-dlp to retrieve video metadata, subtitles, and media.",
      "features": [
        "Video metadata",
        "Subtitle retrieval",
        "Media downloads"
      ],
      "example": "yt-dlp --help",
      "featured": false,
      "website": "https://github.com/yt-dlp/yt-dlp#readme",
      "docs": "https://github.com/yt-dlp/yt-dlp#readme",
      "stars": 213364,
      "license": "Unlicense",
      "checkedAt": "2026-12-06T15:38:43.079Z"
    },
    {
      "slug": "ffmpeg",
      "name": "FFmpeg",
      "repo": "FFmpeg/FFmpeg",
      "category": "Files & documents",
      "command": "ffmpeg",
      "useCase": "Audio and video processing",
      "description": "Convert, trim, combine, and process audio and video.",
      "agentUse": "Use ffmpeg to convert, trim, combine, and process audio and video.",
      "features": [
        "Media conversion",
        "Trimming and combining",
        "Audio processing"
      ],
      "example": "ffmpeg -h",
      "featured": false,
      "website": "https://github.com/FFmpeg/FFmpeg#readme",
      "docs": "https://github.com/FFmpeg/FFmpeg#readme",
      "stars": 69005,
      "license": null,
      "checkedAt": "2026-12-06T15:38:43.605Z"
    },
    {
      "slug": "imagemagick",
      "name": "ImageMagick",
      "repo": "ImageMagick/ImageMagick",
      "category": "Files & documents",
      "command": "magick",
      "useCase": "Image processing",
      "description": "Resize, convert, composite, and process images.",
      "agentUse": "Use magick to resize, convert, composite, and process images.",
      "features": [
        "Image resizing",
        "Format conversion",
        "Image composition"
      ],
      "example": "magick -help",
      "featured": false,
      "website": "https://github.com/ImageMagick/ImageMagick#readme",
      "docs": "https://github.com/ImageMagick/ImageMagick#readme",
      "stars": 18017,
      "license": null,
      "checkedAt": "2026-12-06T15:38:44.214Z"
    },
    {
      "slug": "tesseract",
      "name": "Tesseract",
      "repo": "tesseract-ocr/tesseract",
      "category": "Files & documents",
      "command": "tesseract",
      "useCase": "Image text extraction",
      "description": "Extract text from images using OCR.",
      "agentUse": "Use tesseract to extract text from images using OCR.",
      "features": [
        "Optical character recognition",
        "Image input",
        "Text output"
      ],
      "example": "tesseract --help",
      "featured": false,
      "website": "https://github.com/tesseract-ocr/tesseract#readme",
      "docs": "https://github.com/tesseract-ocr/tesseract#readme",
      "stars": 77805,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:44.839Z"
    },
    {
      "slug": "ocrmypdf",
      "name": "OCRmyPDF",
      "repo": "ocrmypdf/OCRmyPDF",
      "category": "Files & documents",
      "command": "ocrmypdf",
      "useCase": "Searchable scanned PDFs",
      "description": "Add searchable text to scanned PDFs.",
      "agentUse": "Use ocrmypdf to add searchable text to scanned PDFs.",
      "features": [
        "PDF OCR",
        "Searchable text layers",
        "Scanned documents"
      ],
      "example": "ocrmypdf --help",
      "featured": false,
      "website": "https://github.com/ocrmypdf/OCRmyPDF#readme",
      "docs": "https://github.com/ocrmypdf/OCRmyPDF#readme",
      "stars": 35473,
      "license": "MPL-2.0",
      "checkedAt": "2026-12-06T15:38:45.374Z"
    },
    {
      "slug": "qpdf",
      "name": "qpdf",
      "repo": "qpdf/qpdf",
      "category": "Files & documents",
      "command": "qpdf",
      "useCase": "PDF inspection and transformation",
      "description": "Inspect, split, merge, and transform PDF files.",
      "agentUse": "Use qpdf to inspect, split, merge, and transform PDF files.",
      "features": [
        "PDF inspection",
        "Splitting and merging",
        "PDF transformations"
      ],
      "example": "qpdf --help",
      "featured": false,
      "website": "https://github.com/qpdf/qpdf#readme",
      "docs": "https://github.com/qpdf/qpdf#readme",
      "stars": 5644,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:45.753Z"
    },
    {
      "slug": "restic",
      "name": "restic",
      "repo": "restic/restic",
      "category": "Files & documents",
      "command": "restic",
      "useCase": "Encrypted backup workflows",
      "description": "Create, verify, and restore encrypted backups.",
      "agentUse": "Use restic to create, verify, and restore encrypted backups.",
      "features": [
        "Encrypted backups",
        "Backup verification",
        "File restoration"
      ],
      "example": "restic --help",
      "featured": false,
      "website": "https://github.com/restic/restic#readme",
      "docs": "https://github.com/restic/restic#readme",
      "stars": 37743,
      "license": "BSD-2-Clause",
      "checkedAt": "2026-12-06T15:38:46.081Z"
    },
    {
      "slug": "just",
      "name": "just",
      "repo": "casey/just",
      "category": "Packages & environments",
      "command": "just",
      "useCase": "Project command execution",
      "description": "Execute predefined project commands and workflows.",
      "agentUse": "Use just to execute predefined project commands and workflows.",
      "features": [
        "Task recipes",
        "Project commands",
        "Shell workflows"
      ],
      "example": "just --list",
      "featured": false,
      "website": "https://github.com/casey/just#readme",
      "docs": "https://github.com/casey/just#readme",
      "stars": 37040,
      "license": "CC0-1.0",
      "checkedAt": "2026-12-06T15:38:46.585Z"
    },
    {
      "slug": "blucli",
      "name": "blucli",
      "repo": "steipete/blucli",
      "category": "Productivity & communication",
      "command": "blu",
      "useCase": "BluOS playback",
      "description": "Control BluOS players, playback, queues, groups, and presets.",
      "agentUse": "Use blu to control BluOS players, playback, queues, groups, and presets.",
      "features": [
        "Player discovery",
        "Playback control",
        "Queues and groups"
      ],
      "example": "blu devices",
      "website": "https://github.com/steipete/blucli#readme",
      "docs": "https://github.com/steipete/blucli#readme",
      "stars": 48,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:46.839Z"
    },
    {
      "slug": "eightctl",
      "name": "eightctl",
      "repo": "steipete/eightctl",
      "category": "Productivity & communication",
      "command": "eightctl",
      "useCase": "Sleep pod control",
      "description": "Retrieve Eight Sleep data and control sleep pods.",
      "agentUse": "Use eightctl to retrieve Eight Sleep data and control sleep pods.",
      "features": [
        "Sleep data",
        "Pod status",
        "Temperature control"
      ],
      "example": "eightctl status",
      "website": "https://github.com/steipete/eightctl#readme",
      "docs": "https://github.com/steipete/eightctl#readme",
      "stars": 108,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:47.085Z"
    },
    {
      "slug": "gifgrep",
      "name": "gifgrep",
      "repo": "steipete/gifgrep",
      "category": "Files & documents",
      "command": "gifgrep",
      "useCase": "GIF search",
      "description": "Search and retrieve GIFs from the terminal.",
      "agentUse": "Use gifgrep to search and retrieve GIFs from the terminal.",
      "features": [
        "GIF search",
        "Terminal previews",
        "GIF retrieval"
      ],
      "example": "gifgrep cats --max 3",
      "website": "https://github.com/steipete/gifgrep#readme",
      "docs": "https://github.com/steipete/gifgrep#readme",
      "stars": 140,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:47.334Z"
    },
    {
      "slug": "camsnap",
      "name": "camsnap",
      "repo": "steipete/camsnap",
      "category": "Files & documents",
      "command": "camsnap",
      "useCase": "Camera capture",
      "description": "Capture snapshots and clips from RTSP and ONVIF cameras.",
      "agentUse": "Use camsnap to capture snapshots and clips from RTSP and ONVIF cameras.",
      "features": [
        "RTSP snapshots",
        "Video clips",
        "ONVIF discovery"
      ],
      "example": "camsnap discover --info",
      "website": "https://github.com/steipete/camsnap#readme",
      "docs": "https://github.com/steipete/camsnap#readme",
      "stars": 154,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:47.559Z"
    },
    {
      "slug": "ordercli",
      "name": "ordercli",
      "repo": "steipete/ordercli",
      "category": "Productivity & communication",
      "command": "ordercli",
      "useCase": "Delivery tracking",
      "description": "Inspect Foodora and Deliveroo orders and delivery status.",
      "agentUse": "Use ordercli to inspect Foodora and Deliveroo orders and delivery status. Deliveroo support is a work in progress in the project documentation.",
      "features": [
        "Active orders",
        "Order history",
        "Delivery status"
      ],
      "example": "ordercli foodora orders",
      "website": "https://github.com/steipete/ordercli#readme",
      "docs": "https://github.com/steipete/ordercli#readme",
      "stars": 88,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:47.763Z"
    },
    {
      "slug": "openhue-cli",
      "name": "OpenHue CLI",
      "repo": "openhue/openhue-cli",
      "category": "Productivity & communication",
      "command": "openhue",
      "useCase": "Smart lighting",
      "description": "Discover and control Philips Hue lights and scenes.",
      "agentUse": "Use openhue to discover and control Philips Hue lights and scenes.",
      "features": [
        "Bridge discovery",
        "Light control",
        "Scenes"
      ],
      "example": "openhue --help",
      "website": "https://github.com/openhue/openhue-cli#readme",
      "docs": "https://github.com/openhue/openhue-cli#readme",
      "stars": 164,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:48.030Z"
    },
    {
      "slug": "sag",
      "name": "sag",
      "repo": "steipete/sag",
      "category": "Files & documents",
      "command": "sag",
      "useCase": "Text to speech",
      "description": "Generate spoken audio from text.",
      "agentUse": "Use sag to generate spoken audio from text.",
      "features": [
        "Speech synthesis",
        "Voice selection",
        "Audio files"
      ],
      "example": "sag voices --search english --limit 5",
      "website": "https://github.com/steipete/sag#readme",
      "docs": "https://github.com/steipete/sag#readme",
      "stars": 589,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:48.500Z"
    },
    {
      "slug": "twitter-cli",
      "name": "twitter-cli",
      "repo": "public-clis/twitter-cli",
      "category": "Productivity & communication",
      "command": "twitter",
      "useCase": "X feeds and posts",
      "description": "Search and interact with X feeds, posts, timelines, and bookmarks.",
      "agentUse": "Use twitter to search and interact with X feeds, posts, timelines, and bookmarks.",
      "features": [
        "Feed browsing",
        "Post search",
        "Bookmarks"
      ],
      "example": "twitter feed",
      "website": "https://github.com/public-clis/twitter-cli#readme",
      "docs": "https://github.com/public-clis/twitter-cli#readme",
      "stars": 3046,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:48.871Z"
    },
    {
      "slug": "bilibili-cli",
      "name": "bilibili-cli",
      "repo": "public-clis/bilibili-cli",
      "category": "Productivity & communication",
      "command": "bili",
      "useCase": "Bilibili research",
      "description": "Search Bilibili videos and users and retrieve video information and subtitles.",
      "agentUse": "Use bili to search Bilibili videos and users and retrieve video information and subtitles.",
      "features": [
        "Video search",
        "User profiles",
        "Subtitles"
      ],
      "example": "bili --help",
      "website": "https://github.com/public-clis/bilibili-cli#readme",
      "docs": "https://github.com/public-clis/bilibili-cli#readme",
      "stars": 1180,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:49.241Z"
    },
    {
      "slug": "rdt-cli",
      "name": "rdt-cli",
      "repo": "public-clis/rdt-cli",
      "category": "Productivity & communication",
      "command": "rdt",
      "useCase": "Reddit research",
      "description": "Search and interact with Reddit posts and export data as JSON or CSV.",
      "agentUse": "Use rdt to search and interact with Reddit posts and export data as JSON or CSV.",
      "features": [
        "Post search",
        "Post interactions",
        "JSON and CSV export"
      ],
      "example": "rdt status",
      "website": "https://github.com/public-clis/rdt-cli#readme",
      "docs": "https://github.com/public-clis/rdt-cli#readme",
      "stars": 547,
      "license": null,
      "checkedAt": "2026-12-06T15:38:49.661Z"
    },
    {
      "slug": "xiaohongshu-cli",
      "name": "xiaohongshu-cli",
      "repo": "jackwener/xiaohongshu-cli",
      "category": "Productivity & communication",
      "command": "xhs",
      "useCase": "Xiaohongshu research",
      "description": "Search, read, and interact with Xiaohongshu content.",
      "agentUse": "Use xhs to search, read, and interact with Xiaohongshu content.",
      "features": [
        "Content search",
        "Note reading",
        "Content interactions"
      ],
      "example": "xhs --help",
      "website": "https://github.com/jackwener/xiaohongshu-cli#readme",
      "docs": "https://github.com/jackwener/xiaohongshu-cli#readme",
      "stars": 2768,
      "license": null,
      "checkedAt": "2026-12-06T15:38:49.912Z"
    },
    {
      "slug": "notesmd-cli",
      "name": "notesmd-cli",
      "repo": "Yakitrak/notesmd-cli",
      "category": "Files & documents",
      "command": "notesmd-cli",
      "useCase": "Obsidian vault notes",
      "description": "Manage Markdown notes in Obsidian vaults.",
      "agentUse": "Use notesmd-cli to manage Markdown notes in Obsidian vaults.",
      "features": [
        "Markdown notes",
        "Vault management",
        "Note search"
      ],
      "example": "notesmd-cli --help",
      "website": "https://github.com/Yakitrak/notesmd-cli#readme",
      "docs": "https://github.com/Yakitrak/notesmd-cli#readme",
      "stars": 1616,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:50.166Z"
    },
    {
      "slug": "jira-cli",
      "name": "Jira CLI",
      "repo": "ankitpokhrel/jira-cli",
      "category": "Git & collaboration",
      "command": "jira",
      "useCase": "Jira issue workflows",
      "description": "Create, search, update, and transition Jira issues.",
      "agentUse": "Use jira to create, search, update, and transition Jira issues.",
      "features": [
        "Issue search",
        "Issue creation",
        "Status transitions"
      ],
      "example": "jira issue list",
      "website": "https://github.com/ankitpokhrel/jira-cli#readme",
      "docs": "https://github.com/ankitpokhrel/jira-cli#readme",
      "stars": 6104,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:50.423Z"
    },
    {
      "slug": "todoist-cli",
      "name": "Todoist CLI",
      "repo": "sachaos/todoist",
      "category": "Productivity & communication",
      "command": "todoist",
      "useCase": "Todoist tasks",
      "description": "List, create, and complete Todoist tasks.",
      "agentUse": "Use todoist to list, create, and complete Todoist tasks.",
      "features": [
        "Task lists",
        "Task creation",
        "Task completion"
      ],
      "example": "todoist --help",
      "website": "https://github.com/sachaos/todoist#readme",
      "docs": "https://github.com/sachaos/todoist#readme",
      "stars": 1729,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:50.670Z"
    },
    {
      "slug": "taskwarrior",
      "name": "Taskwarrior",
      "repo": "GothenburgBitFactory/taskwarrior",
      "category": "Productivity & communication",
      "command": "task",
      "useCase": "Task tracking",
      "description": "Track tasks, priorities, dependencies, and due dates.",
      "agentUse": "Use task to track tasks, priorities, dependencies, and due dates.",
      "features": [
        "Priorities",
        "Dependencies",
        "Due dates"
      ],
      "example": "task list",
      "website": "https://github.com/GothenburgBitFactory/taskwarrior#readme",
      "docs": "https://github.com/GothenburgBitFactory/taskwarrior#readme",
      "stars": 6200,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:51.095Z"
    },
    {
      "slug": "khal",
      "name": "khal",
      "repo": "pimutils/khal",
      "category": "Productivity & communication",
      "command": "khal",
      "useCase": "Local calendars",
      "description": "View and manage local calendars and events.",
      "agentUse": "Use khal to view and manage local calendars and events.",
      "features": [
        "Calendar views",
        "Event management",
        "Local storage"
      ],
      "example": "khal --help",
      "website": "https://github.com/pimutils/khal#readme",
      "docs": "https://github.com/pimutils/khal#readme",
      "stars": 3103,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:51.414Z"
    },
    {
      "slug": "gcalcli",
      "name": "gcalcli",
      "repo": "insanum/gcalcli",
      "category": "Productivity & communication",
      "command": "gcalcli",
      "useCase": "Google Calendar events",
      "description": "Query and manage Google Calendar events.",
      "agentUse": "Use gcalcli to query and manage Google Calendar events.",
      "features": [
        "Calendar queries",
        "Event creation",
        "Agenda views"
      ],
      "example": "gcalcli --help",
      "website": "https://github.com/insanum/gcalcli#readme",
      "docs": "https://github.com/insanum/gcalcli#readme",
      "stars": 3791,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:51.626Z"
    },
    {
      "slug": "vdirsyncer",
      "name": "vdirsyncer",
      "repo": "pimutils/vdirsyncer",
      "category": "Productivity & communication",
      "command": "vdirsyncer",
      "useCase": "Calendar synchronization",
      "description": "Synchronize calendars and contacts between servers and local storage.",
      "agentUse": "Use vdirsyncer to synchronize calendars and contacts between servers and local storage.",
      "features": [
        "Calendar sync",
        "Contact sync",
        "Local storage"
      ],
      "example": "vdirsyncer --help",
      "website": "https://github.com/pimutils/vdirsyncer#readme",
      "docs": "https://github.com/pimutils/vdirsyncer#readme",
      "stars": 1926,
      "license": null,
      "checkedAt": "2026-12-06T15:38:52.020Z"
    },
    {
      "slug": "buku",
      "name": "buku",
      "repo": "jarun/buku",
      "category": "Productivity & communication",
      "command": "buku",
      "useCase": "Bookmark management",
      "description": "Store, search, and manage browser bookmarks.",
      "agentUse": "Use buku to store, search, and manage browser bookmarks.",
      "features": [
        "Bookmark storage",
        "Bookmark search",
        "Bookmark editing"
      ],
      "example": "buku --help",
      "website": "https://github.com/jarun/buku#readme",
      "docs": "https://github.com/jarun/buku#readme",
      "stars": 7262,
      "license": "GPL-3.0",
      "checkedAt": "2026-12-06T15:38:52.287Z"
    },
    {
      "slug": "nb",
      "name": "nb",
      "repo": "xwmx/nb",
      "category": "Files & documents",
      "command": "nb",
      "useCase": "Notes and bookmarks",
      "description": "Create, search, archive, and synchronize notes and bookmarks.",
      "agentUse": "Use nb to create, search, archive, and synchronize notes and bookmarks.",
      "features": [
        "Note creation",
        "Content search",
        "Synchronization"
      ],
      "example": "nb list",
      "website": "https://github.com/xwmx/nb#readme",
      "docs": "https://github.com/xwmx/nb#readme",
      "stars": 8496,
      "license": "AGPL-3.0",
      "checkedAt": "2026-12-06T15:38:52.538Z"
    },
    {
      "slug": "vibe-notion",
      "name": "Vibe Notion",
      "repo": "devxoul/vibe-notion",
      "category": "Productivity & communication",
      "command": "vibe-notion",
      "useCase": "Notion workspace management",
      "description": "Manage Notion pages, databases, blocks, and comments.",
      "agentUse": "Use vibe-notion to manage Notion pages, databases, blocks, and comments.",
      "features": [
        "Pages and blocks",
        "Databases",
        "Comments"
      ],
      "example": "vibe-notion workspace list --pretty",
      "website": "https://github.com/devxoul/vibe-notion#readme",
      "docs": "https://github.com/devxoul/vibe-notion#readme",
      "stars": 64,
      "license": null,
      "checkedAt": "2026-12-06T15:38:52.958Z"
    },
    {
      "slug": "opencli",
      "name": "OpenCLI",
      "repo": "jackwener/OpenCLI",
      "category": "Browser automation",
      "command": "opencli",
      "useCase": "Website CLI access",
      "description": "Access website functionality through CLI interfaces using browser sessions.",
      "agentUse": "Use opencli to access website functionality through CLI interfaces using browser sessions.",
      "features": [
        "Website commands",
        "Browser sessions",
        "CLI discovery"
      ],
      "example": "opencli list",
      "website": "https://github.com/jackwener/OpenCLI#readme",
      "docs": "https://github.com/jackwener/OpenCLI#readme",
      "stars": 31857,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:53.352Z"
    },
    {
      "slug": "rulesync",
      "name": "rulesync",
      "repo": "dyoshikawa/rulesync",
      "category": "Agents & models",
      "command": "rulesync",
      "useCase": "Agent configuration",
      "description": "Synchronize configuration and rules for AI coding agents.",
      "agentUse": "Use rulesync to synchronize configuration and rules for AI coding agents.",
      "features": [
        "Agent rules",
        "Configuration sync",
        "Shared rule files"
      ],
      "example": "rulesync --help",
      "website": "https://github.com/dyoshikawa/rulesync#readme",
      "docs": "https://github.com/dyoshikawa/rulesync#readme",
      "stars": 1689,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:53.777Z"
    },
    {
      "slug": "acpx",
      "name": "acpx",
      "repo": "openclaw/acpx",
      "category": "Agents & models",
      "command": "acpx",
      "useCase": "Headless agent sessions",
      "description": "Run headless stateful sessions through the Agent Client Protocol.",
      "agentUse": "Use acpx to run headless stateful sessions through the Agent Client Protocol.",
      "features": [
        "Agent Client Protocol",
        "Stateful sessions",
        "Headless execution"
      ],
      "example": "acpx --help",
      "website": "https://github.com/openclaw/acpx#readme",
      "docs": "https://github.com/openclaw/acpx#readme",
      "stars": 3505,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:54.351Z"
    },
    {
      "slug": "discord-cli",
      "name": "discord-cli",
      "repo": "jackwener/discord-cli",
      "category": "Productivity & communication",
      "command": "discord",
      "useCase": "Discord message analysis",
      "description": "Synchronize, search, and export Discord messages for local analysis.",
      "agentUse": "Use discord to synchronize, search, and export Discord messages for local analysis.",
      "features": [
        "Message synchronization",
        "Local search",
        "Message export"
      ],
      "example": "discord search \"rust\" -c general --json",
      "website": "https://github.com/jackwener/discord-cli#readme",
      "docs": "https://github.com/jackwener/discord-cli#readme",
      "stars": 143,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:54.576Z"
    },
    {
      "slug": "tg-cli",
      "name": "tg-cli",
      "repo": "jackwener/tg-cli",
      "category": "Productivity & communication",
      "command": "tg",
      "useCase": "Telegram message analysis",
      "description": "Synchronize, search, and export Telegram messages through MTProto.",
      "agentUse": "Use tg to synchronize, search, and export Telegram messages through MTProto.",
      "features": [
        "MTProto sync",
        "Local search",
        "Message export"
      ],
      "example": "tg search \"Rust\"",
      "website": "https://github.com/jackwener/tg-cli#readme",
      "docs": "https://github.com/jackwener/tg-cli#readme",
      "stars": 301,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:54.822Z"
    },
    {
      "slug": "agent-slack",
      "name": "agent-slack",
      "repo": "stablyai/agent-slack",
      "category": "Productivity & communication",
      "command": "agent-slack",
      "useCase": "Slack agent workflows",
      "description": "Search and manage Slack messages, channels, and documents from agent workflows.",
      "agentUse": "Use agent-slack to search and manage Slack messages, channels, and documents from agent workflows.",
      "features": [
        "Message search",
        "Channel management",
        "Documents"
      ],
      "example": "agent-slack auth whoami",
      "website": "https://github.com/stablyai/agent-slack#readme",
      "docs": "https://github.com/stablyai/agent-slack#readme",
      "stars": 589,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:55.078Z"
    },
    {
      "slug": "auth0-cli",
      "name": "Auth0 CLI",
      "repo": "auth0/auth0-cli",
      "category": "Security & secrets",
      "command": "auth0",
      "useCase": "Auth0 integrations",
      "description": "Build, manage, and test Auth0 integrations.",
      "agentUse": "Use auth0 to build, manage, and test Auth0 integrations.",
      "features": [
        "Application management",
        "Integration setup",
        "Integration testing"
      ],
      "example": "auth0 --help",
      "website": "https://github.com/auth0/auth0-cli#readme",
      "docs": "https://github.com/auth0/auth0-cli#readme",
      "stars": 348,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:55.281Z"
    },
    {
      "slug": "okta-cli",
      "name": "Okta CLI",
      "repo": "okta/okta-cli",
      "category": "Security & secrets",
      "command": "okta",
      "useCase": "Okta integrations",
      "description": "Bootstrap Okta organizations and application integrations.",
      "agentUse": "Use okta to bootstrap Okta organizations and application integrations.",
      "features": [
        "Organization setup",
        "Application integration",
        "Configuration"
      ],
      "example": "okta --help",
      "website": "https://github.com/okta/okta-cli#readme",
      "docs": "https://github.com/okta/okta-cli#readme",
      "stars": 111,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:55.506Z"
    },
    {
      "slug": "tailscale-cli",
      "name": "Tailscale CLI",
      "repo": "tailscale/tailscale",
      "category": "Cloud & deployment",
      "command": "tailscale",
      "useCase": "Private network access",
      "description": "Connect devices to Tailscale and inspect network status.",
      "agentUse": "Use tailscale to connect devices to Tailscale and inspect network status.",
      "features": [
        "Device connections",
        "Network status",
        "Peer inspection"
      ],
      "example": "tailscale status",
      "website": "https://github.com/tailscale/tailscale#readme",
      "docs": "https://github.com/tailscale/tailscale#readme",
      "stars": 40397,
      "license": "BSD-3-Clause",
      "checkedAt": "2026-12-06T15:38:56.103Z"
    },
    {
      "slug": "cloudflared",
      "name": "cloudflared",
      "repo": "cloudflare/cloudflared",
      "category": "Cloud & deployment",
      "command": "cloudflared",
      "useCase": "Cloudflare tunnels",
      "description": "Create and run Cloudflare Tunnel connections.",
      "agentUse": "Use cloudflared to create and run Cloudflare Tunnel connections.",
      "features": [
        "Tunnel creation",
        "Tunnel connections",
        "Origin access"
      ],
      "example": "cloudflared --help",
      "website": "https://github.com/cloudflare/cloudflared#readme",
      "docs": "https://github.com/cloudflare/cloudflared#readme",
      "stars": 16948,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:56.305Z"
    },
    {
      "slug": "heroku-cli",
      "name": "Heroku CLI",
      "repo": "heroku/cli",
      "category": "Cloud & deployment",
      "command": "heroku",
      "useCase": "Heroku operations",
      "description": "Deploy and manage Heroku applications and services.",
      "agentUse": "Use heroku to deploy and manage Heroku applications and services.",
      "features": [
        "Application deployment",
        "Application management",
        "Services"
      ],
      "example": "heroku apps",
      "website": "https://github.com/heroku/cli#readme",
      "docs": "https://github.com/heroku/cli#readme",
      "stars": 887,
      "license": "ISC",
      "checkedAt": "2026-12-06T15:38:56.555Z"
    },
    {
      "slug": "flyctl",
      "name": "flyctl",
      "repo": "superfly/flyctl",
      "category": "Cloud & deployment",
      "command": "flyctl",
      "useCase": "Fly.io operations",
      "description": "Deploy and operate applications on Fly.io.",
      "agentUse": "Use flyctl to deploy and operate applications on Fly.io.",
      "features": [
        "Application deployment",
        "Application status",
        "Configuration"
      ],
      "example": "flyctl status",
      "website": "https://github.com/superfly/flyctl#readme",
      "docs": "https://github.com/superfly/flyctl#readme",
      "stars": 1727,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:57.177Z"
    },
    {
      "slug": "fastly-cli",
      "name": "Fastly CLI",
      "repo": "fastly/cli",
      "category": "Cloud & deployment",
      "command": "fastly",
      "useCase": "Fastly services",
      "description": "Build, deploy, and configure Fastly services.",
      "agentUse": "Use fastly to build, deploy, and configure Fastly services.",
      "features": [
        "Service configuration",
        "Builds",
        "Deployments"
      ],
      "example": "fastly --help",
      "website": "https://github.com/fastly/cli#readme",
      "docs": "https://github.com/fastly/cli#readme",
      "stars": 169,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:57.508Z"
    },
    {
      "slug": "akamai-cli",
      "name": "Akamai CLI",
      "repo": "akamai/cli",
      "category": "Cloud & deployment",
      "command": "akamai",
      "useCase": "Akamai operations",
      "description": "Manage Akamai products through installable command packages.",
      "agentUse": "Use akamai to manage Akamai products through installable command packages.",
      "features": [
        "Command packages",
        "Product management",
        "Configuration"
      ],
      "example": "akamai --help",
      "website": "https://github.com/akamai/cli#readme",
      "docs": "https://github.com/akamai/cli#readme",
      "stars": 234,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:57.789Z"
    },
    {
      "slug": "deck",
      "name": "decK",
      "repo": "Kong/deck",
      "category": "Cloud & deployment",
      "command": "deck",
      "useCase": "Kong configuration",
      "description": "Manage declarative Kong Gateway configuration and detect drift.",
      "agentUse": "Use deck to manage declarative Kong Gateway configuration and detect drift.",
      "features": [
        "Declarative configuration",
        "Configuration sync",
        "Drift detection"
      ],
      "example": "deck --help",
      "website": "https://github.com/Kong/deck#readme",
      "docs": "https://github.com/Kong/deck#readme",
      "stars": 507,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:58.076Z"
    },
    {
      "slug": "temporal-cli",
      "name": "Temporal CLI",
      "repo": "temporalio/cli",
      "category": "Cloud & deployment",
      "command": "temporal",
      "useCase": "Temporal workflows",
      "description": "Run a development server and inspect or manage Temporal workflows.",
      "agentUse": "Use temporal to run a development server and inspect or manage Temporal workflows.",
      "features": [
        "Development server",
        "Workflow inspection",
        "Workflow management"
      ],
      "example": "temporal --help",
      "website": "https://github.com/temporalio/cli#readme",
      "docs": "https://github.com/temporalio/cli#readme",
      "stars": 391,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:38:58.418Z"
    },
    {
      "slug": "nats-cli",
      "name": "NATS CLI",
      "repo": "nats-io/natscli",
      "category": "Data & APIs",
      "command": "nats",
      "useCase": "NATS messaging",
      "description": "Publish messages and manage NATS streams and services.",
      "agentUse": "Use nats to publish messages and manage NATS streams and services.",
      "features": [
        "Message publishing",
        "Stream management",
        "Service management"
      ],
      "example": "nats --help",
      "website": "https://github.com/nats-io/natscli#readme",
      "docs": "https://github.com/nats-io/natscli#readme",
      "stars": 839,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:38:58.642Z"
    },
    {
      "slug": "n8n-cli",
      "name": "n8n CLI",
      "repo": "n8n-io/n8n",
      "category": "Data & APIs",
      "command": "n8n",
      "useCase": "n8n workflow automation",
      "description": "Execute workflows and import or export workflows and credentials.",
      "agentUse": "Use n8n to execute workflows and import or export workflows and credentials.",
      "features": [
        "Workflow execution",
        "Workflow import",
        "Workflow export"
      ],
      "example": "n8n --help",
      "website": "https://github.com/n8n-io/n8n#readme",
      "docs": "https://github.com/n8n-io/n8n#readme",
      "stars": 213290,
      "license": null,
      "checkedAt": "2026-12-06T15:38:59.115Z"
    },
    {
      "slug": "appwrite-cli",
      "name": "Appwrite CLI",
      "repo": "appwrite/sdk-for-cli",
      "category": "Cloud & deployment",
      "command": "appwrite",
      "useCase": "Appwrite resources",
      "description": "Manage Appwrite projects, functions, and backend resources.",
      "agentUse": "Use appwrite to manage Appwrite projects, functions, and backend resources.",
      "features": [
        "Project management",
        "Functions",
        "Backend resources"
      ],
      "example": "appwrite --help",
      "website": "https://github.com/appwrite/sdk-for-cli#readme",
      "docs": "https://github.com/appwrite/sdk-for-cli#readme",
      "stars": 105,
      "license": "BSD-3-Clause",
      "checkedAt": "2026-12-06T15:38:59.488Z"
    },
    {
      "slug": "psql",
      "name": "psql",
      "repo": "postgres/postgres",
      "category": "Data & APIs",
      "command": "psql",
      "useCase": "PostgreSQL queries",
      "description": "Execute PostgreSQL queries and SQL scripts.",
      "agentUse": "Use psql to execute PostgreSQL queries and SQL scripts.",
      "features": [
        "SQL queries",
        "SQL scripts",
        "Query output"
      ],
      "example": "psql --help",
      "website": "https://github.com/postgres/postgres#readme",
      "docs": "https://www.postgresql.org/docs/current/app-psql.html",
      "stars": 23100,
      "license": null,
      "checkedAt": "2026-12-06T15:38:59.989Z"
    },
    {
      "slug": "redis-cli",
      "name": "redis-cli",
      "repo": "redis/redis",
      "category": "Data & APIs",
      "command": "redis-cli",
      "useCase": "Redis data access",
      "description": "Query and manage Redis data and servers.",
      "agentUse": "Use redis-cli to query and manage Redis data and servers.",
      "features": [
        "Key queries",
        "Data commands",
        "Server administration"
      ],
      "example": "redis-cli --help",
      "website": "https://github.com/redis/redis#readme",
      "docs": "https://redis.io/docs/latest/develop/tools/cli/",
      "stars": 78000,
      "license": null,
      "checkedAt": "2026-12-06T15:39:00.257Z"
    },
    {
      "slug": "mongosh",
      "name": "mongosh",
      "repo": "mongodb-js/mongosh",
      "category": "Data & APIs",
      "command": "mongosh",
      "useCase": "MongoDB queries",
      "description": "Execute MongoDB queries and administrative commands.",
      "agentUse": "Use mongosh to execute MongoDB queries and administrative commands.",
      "features": [
        "Document queries",
        "JavaScript scripts",
        "Database administration"
      ],
      "example": "mongosh --help",
      "website": "https://github.com/mongodb-js/mongosh#readme",
      "docs": "https://github.com/mongodb-js/mongosh#readme",
      "stars": 402,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:39:00.699Z"
    },
    {
      "slug": "mongodb-atlas-cli",
      "name": "MongoDB Atlas CLI",
      "repo": "mongodb/mongodb-atlas-cli",
      "category": "Data & APIs",
      "command": "atlas",
      "useCase": "Atlas cloud databases",
      "description": "Manage MongoDB Atlas cloud database resources.",
      "agentUse": "Use atlas to manage MongoDB Atlas cloud database resources.",
      "features": [
        "Cluster management",
        "Cloud resources",
        "Database deployments"
      ],
      "example": "atlas --help",
      "website": "https://github.com/mongodb/mongodb-atlas-cli#readme",
      "docs": "https://github.com/mongodb/mongodb-atlas-cli#readme",
      "stars": 190,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:39:00.913Z"
    },
    {
      "slug": "snowflake-cli",
      "name": "Snowflake CLI",
      "repo": "snowflakedb/snowflake-cli",
      "category": "Data & APIs",
      "command": "snow",
      "useCase": "Snowflake workloads",
      "description": "Run SQL and manage Snowflake developer workloads.",
      "agentUse": "Use snow to run SQL and manage Snowflake developer workloads.",
      "features": [
        "SQL execution",
        "Developer workloads",
        "Resource management"
      ],
      "example": "snow --help",
      "website": "https://github.com/snowflakedb/snowflake-cli#readme",
      "docs": "https://github.com/snowflakedb/snowflake-cli#readme",
      "stars": 273,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:39:01.119Z"
    },
    {
      "slug": "databricks-cli",
      "name": "Databricks CLI",
      "repo": "databricks/cli",
      "category": "Data & APIs",
      "command": "databricks",
      "useCase": "Databricks operations",
      "description": "Manage Databricks workspaces, jobs, and deployments.",
      "agentUse": "Use databricks to manage Databricks workspaces, jobs, and deployments.",
      "features": [
        "Workspace management",
        "Jobs",
        "Deployments"
      ],
      "example": "databricks --help",
      "website": "https://github.com/databricks/cli#readme",
      "docs": "https://github.com/databricks/cli#readme",
      "stars": 437,
      "license": null,
      "checkedAt": "2026-12-06T15:39:01.641Z"
    },
    {
      "slug": "confluent-cli",
      "name": "Confluent CLI",
      "repo": "confluentinc/cli",
      "category": "Data & APIs",
      "command": "confluent",
      "useCase": "Confluent operations",
      "description": "Manage Confluent Cloud and Platform resources.",
      "agentUse": "Use confluent to manage Confluent Cloud and Platform resources.",
      "features": [
        "Cloud resources",
        "Platform resources",
        "Resource configuration"
      ],
      "example": "confluent --help",
      "website": "https://github.com/confluentinc/cli#readme",
      "docs": "https://github.com/confluentinc/cli#readme",
      "stars": 82,
      "license": null,
      "checkedAt": "2026-12-06T15:39:02.257Z"
    },
    {
      "slug": "clickhouse-client",
      "name": "ClickHouse client",
      "repo": "ClickHouse/ClickHouse",
      "category": "Data & APIs",
      "command": "clickhouse client",
      "useCase": "ClickHouse analytics",
      "description": "Query and load analytical data in ClickHouse.",
      "agentUse": "Use clickhouse client to query and load analytical data in ClickHouse.",
      "features": [
        "Analytical SQL",
        "Data loading",
        "Query output"
      ],
      "example": "clickhouse client --help",
      "website": "https://github.com/ClickHouse/ClickHouse#readme",
      "docs": "https://clickhouse.com/docs/concepts/features/interfaces/client",
      "stars": 51400,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:39:02.753Z"
    },
    {
      "slug": "influx-cli",
      "name": "Influx CLI",
      "repo": "influxdata/influx-cli",
      "category": "Data & APIs",
      "command": "influx",
      "useCase": "InfluxDB v2 resources",
      "description": "Query data and manage InfluxDB v2 resources.",
      "agentUse": "Use influx to query data and manage InfluxDB v2 resources.",
      "features": [
        "Data queries",
        "Resource management",
        "CLI configuration"
      ],
      "example": "influx -h",
      "website": "https://github.com/influxdata/influx-cli#readme",
      "docs": "https://github.com/influxdata/influx-cli#readme",
      "stars": 75,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:02.980Z"
    },
    {
      "slug": "usql",
      "name": "usql",
      "repo": "xo/usql",
      "category": "Data & APIs",
      "command": "usql",
      "useCase": "Cross-database SQL",
      "description": "Execute SQL across multiple database systems.",
      "agentUse": "Use usql to execute SQL across multiple database systems.",
      "features": [
        "SQL queries",
        "Multiple database drivers",
        "Interactive sessions"
      ],
      "example": "usql --help",
      "website": "https://github.com/xo/usql#readme",
      "docs": "https://github.com/xo/usql#readme",
      "stars": 10191,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:03.430Z"
    },
    {
      "slug": "pgcli",
      "name": "pgcli",
      "repo": "dbcli/pgcli",
      "category": "Data & APIs",
      "command": "pgcli",
      "useCase": "PostgreSQL terminal client",
      "description": "Query PostgreSQL with a command-line SQL client.",
      "agentUse": "Use pgcli to query PostgreSQL with a command-line SQL client.",
      "features": [
        "SQL queries",
        "Completion",
        "Syntax highlighting"
      ],
      "example": "pgcli --help",
      "website": "https://github.com/dbcli/pgcli#readme",
      "docs": "https://github.com/dbcli/pgcli#readme",
      "stars": 13466,
      "license": "BSD-3-Clause",
      "checkedAt": "2026-12-06T15:39:03.775Z"
    },
    {
      "slug": "mycli",
      "name": "mycli",
      "repo": "dbcli/mycli",
      "category": "Data & APIs",
      "command": "mycli",
      "useCase": "MySQL terminal client",
      "description": "Query MySQL and compatible databases from the terminal.",
      "agentUse": "Use mycli to query MySQL and compatible databases from the terminal.",
      "features": [
        "SQL queries",
        "Completion",
        "Syntax highlighting"
      ],
      "example": "mycli --help",
      "website": "https://github.com/dbcli/mycli#readme",
      "docs": "https://github.com/dbcli/mycli#readme",
      "stars": 12008,
      "license": "BSD-3-Clause",
      "checkedAt": "2026-12-06T15:39:04.404Z"
    },
    {
      "slug": "litecli",
      "name": "litecli",
      "repo": "dbcli/litecli",
      "category": "Data & APIs",
      "command": "litecli",
      "useCase": "SQLite terminal client",
      "description": "Query SQLite databases from the terminal.",
      "agentUse": "Use litecli to query SQLite databases from the terminal.",
      "features": [
        "SQLite queries",
        "Completion",
        "Syntax highlighting"
      ],
      "example": "litecli --help",
      "website": "https://github.com/dbcli/litecli#readme",
      "docs": "https://github.com/dbcli/litecli#readme",
      "stars": 3320,
      "license": "BSD-3-Clause",
      "checkedAt": "2026-12-06T15:39:04.631Z"
    },
    {
      "slug": "csvkit",
      "name": "csvkit",
      "repo": "wireservice/csvkit",
      "category": "Data & APIs",
      "command": "csvcut",
      "useCase": "CSV processing",
      "description": "Convert, inspect, query, and transform CSV data.",
      "agentUse": "Use csvcut to convert, inspect, query, and transform CSV data.",
      "features": [
        "Format conversion",
        "CSV inspection",
        "SQL queries"
      ],
      "example": "csvcut --help",
      "website": "https://github.com/wireservice/csvkit#readme",
      "docs": "https://github.com/wireservice/csvkit#readme",
      "stars": 6420,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:04.910Z"
    },
    {
      "slug": "qsv",
      "name": "qsv",
      "repo": "dathere/qsv",
      "category": "Data & APIs",
      "command": "qsv",
      "useCase": "Tabular data processing",
      "description": "Validate, filter, join, and transform tabular data.",
      "agentUse": "Use qsv to validate, filter, join, and transform tabular data.",
      "features": [
        "Validation",
        "Filtering and joins",
        "Data transformation"
      ],
      "example": "qsv --help",
      "website": "https://github.com/dathere/qsv#readme",
      "docs": "https://github.com/dathere/qsv#readme",
      "stars": 3955,
      "license": null,
      "checkedAt": "2026-12-06T15:39:05.395Z"
    },
    {
      "slug": "jujutsu",
      "name": "Jujutsu (jj)",
      "repo": "jj-vcs/jj",
      "category": "Git & collaboration",
      "command": "jj",
      "useCase": "Git-compatible version control",
      "description": "Manage version-control changes and Git-compatible repositories.",
      "agentUse": "Use jj to manage version-control changes and Git-compatible repositories.",
      "features": [
        "Change management",
        "Repository history",
        "Git interoperability"
      ],
      "example": "jj status",
      "website": "https://github.com/jj-vcs/jj#readme",
      "docs": "https://github.com/jj-vcs/jj#readme",
      "stars": 32780,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:39:05.833Z"
    },
    {
      "slug": "git-lfs",
      "name": "Git LFS",
      "repo": "git-lfs/git-lfs",
      "category": "Git & collaboration",
      "command": "git lfs",
      "useCase": "Large Git files",
      "description": "Track and transfer large files in Git repositories.",
      "agentUse": "Use git lfs to track and transfer large files in Git repositories.",
      "features": [
        "Large file tracking",
        "File transfer",
        "Git integration"
      ],
      "example": "git lfs ls-files",
      "website": "https://github.com/git-lfs/git-lfs#readme",
      "docs": "https://github.com/git-lfs/git-lfs#readme",
      "stars": 14648,
      "license": null,
      "checkedAt": "2026-12-06T15:39:06.109Z"
    },
    {
      "slug": "goreleaser",
      "name": "GoReleaser",
      "repo": "goreleaser/goreleaser",
      "category": "Cloud & deployment",
      "command": "goreleaser",
      "useCase": "Software releases",
      "description": "Build, package, and publish software releases.",
      "agentUse": "Use goreleaser to build, package, and publish software releases.",
      "features": [
        "Release builds",
        "Packaging",
        "Publishing"
      ],
      "example": "goreleaser --help",
      "website": "https://github.com/goreleaser/goreleaser#readme",
      "docs": "https://github.com/goreleaser/goreleaser#readme",
      "stars": 16194,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:06.531Z"
    },
    {
      "slug": "act",
      "name": "act",
      "repo": "nektos/act",
      "category": "Testing & quality",
      "command": "act",
      "useCase": "Local GitHub Actions",
      "description": "Run GitHub Actions workflows locally.",
      "agentUse": "Use act to run GitHub Actions workflows locally.",
      "features": [
        "Local workflows",
        "Job execution",
        "Workflow debugging"
      ],
      "example": "act --list",
      "website": "https://github.com/nektos/act#readme",
      "docs": "https://github.com/nektos/act#readme",
      "stars": 72888,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:06.949Z"
    },
    {
      "slug": "dagger-cli",
      "name": "Dagger CLI",
      "repo": "dagger/dagger",
      "category": "Cloud & deployment",
      "command": "dagger",
      "useCase": "Delivery pipelines",
      "description": "Execute programmable build, test, and delivery pipelines.",
      "agentUse": "Use dagger to execute programmable build, test, and delivery pipelines.",
      "features": [
        "Build pipelines",
        "Test pipelines",
        "Delivery automation"
      ],
      "example": "dagger --help",
      "website": "https://github.com/dagger/dagger#readme",
      "docs": "https://github.com/dagger/dagger#readme",
      "stars": 16678,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:39:07.391Z"
    },
    {
      "slug": "dev-container-cli",
      "name": "Dev Container CLI",
      "repo": "devcontainers/cli",
      "category": "Packages & environments",
      "command": "devcontainer",
      "useCase": "Development containers",
      "description": "Create and configure development containers.",
      "agentUse": "Use devcontainer to create and configure development containers.",
      "features": [
        "Container creation",
        "Development configuration",
        "Container commands"
      ],
      "example": "devcontainer --help",
      "website": "https://github.com/devcontainers/cli#readme",
      "docs": "https://github.com/devcontainers/cli#readme",
      "stars": 3055,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:07.740Z"
    },
    {
      "slug": "devspace",
      "name": "DevSpace",
      "repo": "devspace-sh/devspace",
      "category": "Cloud & deployment",
      "command": "devspace",
      "useCase": "Kubernetes development",
      "description": "Automate development and deployment workflows on Kubernetes.",
      "agentUse": "Use devspace to automate development and deployment workflows on Kubernetes.",
      "features": [
        "Development automation",
        "Deployment workflows",
        "Debugging"
      ],
      "example": "devspace --help",
      "website": "https://github.com/devspace-sh/devspace#readme",
      "docs": "https://github.com/devspace-sh/devspace#readme",
      "stars": 5254,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:39:08.393Z"
    },
    {
      "slug": "garden",
      "name": "Garden",
      "repo": "garden-io/garden",
      "category": "Cloud & deployment",
      "command": "garden",
      "useCase": "Kubernetes builds and tests",
      "description": "Build and test applications in Kubernetes environments.",
      "agentUse": "Use garden to build and test applications in Kubernetes environments.",
      "features": [
        "Application builds",
        "Test execution",
        "Deployments"
      ],
      "example": "garden --help",
      "website": "https://github.com/garden-io/garden#readme",
      "docs": "https://github.com/garden-io/garden#readme",
      "stars": 3624,
      "license": "MPL-2.0",
      "checkedAt": "2026-12-06T15:39:08.817Z"
    },
    {
      "slug": "k3d",
      "name": "k3d",
      "repo": "k3d-io/k3d",
      "category": "Cloud & deployment",
      "command": "k3d",
      "useCase": "Local k3s clusters",
      "description": "Create and manage k3s Kubernetes clusters in Docker.",
      "agentUse": "Use k3d to create and manage k3s Kubernetes clusters in Docker.",
      "features": [
        "Cluster creation",
        "Docker integration",
        "Cluster management"
      ],
      "example": "k3d cluster list",
      "website": "https://github.com/k3d-io/k3d#readme",
      "docs": "https://github.com/k3d-io/k3d#readme",
      "stars": 6636,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:09.037Z"
    },
    {
      "slug": "skaffold",
      "name": "Skaffold",
      "repo": "GoogleContainerTools/skaffold",
      "category": "Cloud & deployment",
      "command": "skaffold",
      "useCase": "Kubernetes build cycles",
      "description": "Automate Kubernetes application build and deployment cycles.",
      "agentUse": "Use skaffold to automate Kubernetes application build and deployment cycles.",
      "features": [
        "Application builds",
        "Deployment automation",
        "Development loops"
      ],
      "example": "skaffold --help",
      "website": "https://github.com/GoogleContainerTools/skaffold#readme",
      "docs": "https://github.com/GoogleContainerTools/skaffold#readme",
      "stars": 15925,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:39:09.532Z"
    },
    {
      "slug": "kustomize",
      "name": "Kustomize",
      "repo": "kubernetes-sigs/kustomize",
      "category": "Cloud & deployment",
      "command": "kustomize",
      "useCase": "Kubernetes manifests",
      "description": "Customize Kubernetes manifests with overlays and patches.",
      "agentUse": "Use kustomize to customize Kubernetes manifests with overlays and patches.",
      "features": [
        "Manifest overlays",
        "Patches",
        "Configuration rendering"
      ],
      "example": "kustomize build ./overlays/production",
      "website": "https://github.com/kubernetes-sigs/kustomize#readme",
      "docs": "https://github.com/kubernetes-sigs/kustomize#readme",
      "stars": 12227,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:39:09.747Z"
    },
    {
      "slug": "helmfile",
      "name": "Helmfile",
      "repo": "helmfile/helmfile",
      "category": "Cloud & deployment",
      "command": "helmfile",
      "useCase": "Helm release collections",
      "description": "Declare and synchronize collections of Helm releases.",
      "agentUse": "Use helmfile to declare and synchronize collections of Helm releases.",
      "features": [
        "Release declarations",
        "Release synchronization",
        "Environment configuration"
      ],
      "example": "helmfile --help",
      "website": "https://github.com/helmfile/helmfile#readme",
      "docs": "https://github.com/helmfile/helmfile#readme",
      "stars": 5238,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:10.216Z"
    },
    {
      "slug": "kubectx",
      "name": "kubectx",
      "repo": "ahmetb/kubectx",
      "category": "Cloud & deployment",
      "command": "kubectx",
      "useCase": "Kubernetes context switching",
      "description": "Switch Kubernetes contexts and namespaces.",
      "agentUse": "Use kubectx to switch Kubernetes contexts and namespaces.",
      "features": [
        "Context switching",
        "Namespace switching",
        "Context listing"
      ],
      "example": "kubectx",
      "website": "https://github.com/ahmetb/kubectx#readme",
      "docs": "https://github.com/ahmetb/kubectx#readme",
      "stars": 20233,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:39:10.681Z"
    },
    {
      "slug": "stern",
      "name": "stern",
      "repo": "stern/stern",
      "category": "Cloud & deployment",
      "command": "stern",
      "useCase": "Kubernetes log streaming",
      "description": "Stream logs from multiple Kubernetes pods and containers.",
      "agentUse": "Use stern to stream logs from multiple Kubernetes pods and containers.",
      "features": [
        "Multiple pods",
        "Container logs",
        "Log filtering"
      ],
      "example": "stern --help",
      "website": "https://github.com/stern/stern#readme",
      "docs": "https://github.com/stern/stern#readme",
      "stars": 4935,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:39:11.289Z"
    },
    {
      "slug": "eslint",
      "name": "ESLint",
      "repo": "eslint/eslint",
      "category": "Testing & quality",
      "command": "eslint",
      "useCase": "JavaScript linting",
      "description": "Find and fix problematic JavaScript code patterns.",
      "agentUse": "Use eslint to find and fix problematic JavaScript code patterns.",
      "features": [
        "Code analysis",
        "Lint rules",
        "Automatic fixes"
      ],
      "example": "eslint --help",
      "website": "https://github.com/eslint/eslint#readme",
      "docs": "https://github.com/eslint/eslint#readme",
      "stars": 27695,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:11.845Z"
    },
    {
      "slug": "prettier",
      "name": "Prettier",
      "repo": "prettier/prettier",
      "category": "Testing & quality",
      "command": "prettier",
      "useCase": "Code formatting",
      "description": "Format source code and markup consistently.",
      "agentUse": "Use prettier to format source code and markup consistently.",
      "features": [
        "Source formatting",
        "Markup formatting",
        "Style consistency"
      ],
      "example": "prettier --help",
      "website": "https://github.com/prettier/prettier#readme",
      "docs": "https://github.com/prettier/prettier#readme",
      "stars": 52498,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:12.200Z"
    },
    {
      "slug": "deno",
      "name": "Deno",
      "repo": "denoland/deno",
      "category": "Packages & environments",
      "command": "deno",
      "useCase": "JavaScript and TypeScript runtime",
      "description": "Execute, test, and manage JavaScript and TypeScript programs.",
      "agentUse": "Use deno to execute, test, and manage JavaScript and TypeScript programs.",
      "features": [
        "Program execution",
        "Tests",
        "Project management"
      ],
      "example": "deno --help",
      "website": "https://github.com/denoland/deno#readme",
      "docs": "https://github.com/denoland/deno#readme",
      "stars": 109130,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:12.510Z"
    },
    {
      "slug": "npm",
      "name": "npm",
      "repo": "npm/cli",
      "category": "Packages & environments",
      "command": "npm",
      "useCase": "JavaScript packages",
      "description": "Manage JavaScript packages and execute project scripts.",
      "agentUse": "Use npm to manage JavaScript packages and execute project scripts.",
      "features": [
        "Package management",
        "Dependency installation",
        "Project scripts"
      ],
      "example": "npm --help",
      "website": "https://github.com/npm/cli#readme",
      "docs": "https://github.com/npm/cli#readme",
      "stars": 10303,
      "license": null,
      "checkedAt": "2026-12-06T15:39:12.732Z"
    },
    {
      "slug": "poetry",
      "name": "Poetry",
      "repo": "python-poetry/poetry",
      "category": "Packages & environments",
      "command": "poetry",
      "useCase": "Python project packaging",
      "description": "Manage Python dependencies, environments, and packaging.",
      "agentUse": "Use poetry to manage Python dependencies, environments, and packaging.",
      "features": [
        "Dependencies",
        "Virtual environments",
        "Packaging"
      ],
      "example": "poetry --help",
      "website": "https://github.com/python-poetry/poetry#readme",
      "docs": "https://github.com/python-poetry/poetry#readme",
      "stars": 34312,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:13.094Z"
    },
    {
      "slug": "pipx",
      "name": "pipx",
      "repo": "pypa/pipx",
      "category": "Packages & environments",
      "command": "pipx",
      "useCase": "Isolated Python applications",
      "description": "Install and run Python command-line applications in isolated environments.",
      "agentUse": "Use pipx to install and run Python command-line applications in isolated environments.",
      "features": [
        "Application installation",
        "Isolated environments",
        "Tool execution"
      ],
      "example": "pipx list",
      "website": "https://github.com/pypa/pipx#readme",
      "docs": "https://github.com/pypa/pipx#readme",
      "stars": 13099,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:13.660Z"
    },
    {
      "slug": "task",
      "name": "Task",
      "repo": "go-task/task",
      "category": "Packages & environments",
      "command": "task",
      "useCase": "Taskfile automation",
      "description": "Execute build and automation commands defined in Taskfiles.",
      "agentUse": "Use task to execute build and automation commands defined in Taskfiles.",
      "features": [
        "Taskfiles",
        "Build commands",
        "Command automation"
      ],
      "example": "task --list",
      "website": "https://github.com/go-task/task#readme",
      "docs": "https://github.com/go-task/task#readme",
      "stars": 16429,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:14.098Z"
    },
    {
      "slug": "watchexec",
      "name": "watchexec",
      "repo": "watchexec/watchexec",
      "category": "Packages & environments",
      "command": "watchexec",
      "useCase": "File-triggered commands",
      "description": "Rerun commands when watched files change.",
      "agentUse": "Use watchexec to rerun commands when watched files change.",
      "features": [
        "File watching",
        "Command reruns",
        "Extension filters"
      ],
      "example": "watchexec --help",
      "website": "https://github.com/watchexec/watchexec#readme",
      "docs": "https://github.com/watchexec/watchexec#readme",
      "stars": 7441,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:39:14.495Z"
    },
    {
      "slug": "hyperfine",
      "name": "hyperfine",
      "repo": "sharkdp/hyperfine",
      "category": "Testing & quality",
      "command": "hyperfine",
      "useCase": "Command benchmarking",
      "description": "Benchmark command execution and compare performance.",
      "agentUse": "Use hyperfine to benchmark command execution and compare performance.",
      "features": [
        "Execution timing",
        "Repeated measurements",
        "Performance comparison"
      ],
      "example": "hyperfine 'sleep 0.3'",
      "website": "https://github.com/sharkdp/hyperfine#readme",
      "docs": "https://github.com/sharkdp/hyperfine#readme",
      "stars": 29509,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:39:14.928Z"
    },
    {
      "slug": "mkcert",
      "name": "mkcert",
      "repo": "FiloSottile/mkcert",
      "category": "Security & secrets",
      "command": "mkcert",
      "useCase": "Development certificates",
      "description": "Create locally trusted certificates for development.",
      "agentUse": "Use mkcert to create locally trusted certificates for development.",
      "features": [
        "Local certificates",
        "Trust store integration",
        "Development HTTPS"
      ],
      "example": "mkcert -help",
      "website": "https://github.com/FiloSottile/mkcert#readme",
      "docs": "https://github.com/FiloSottile/mkcert#readme",
      "stars": 60051,
      "license": "BSD-3-Clause",
      "checkedAt": "2026-12-06T15:39:15.113Z"
    },
    {
      "slug": "docling-cli",
      "name": "Docling CLI",
      "repo": "docling-project/docling",
      "category": "Files & documents",
      "command": "docling",
      "useCase": "Document extraction",
      "description": "Convert documents into structured formats for AI processing.",
      "agentUse": "Use docling to convert documents into structured formats for AI processing.",
      "features": [
        "Document conversion",
        "Structured output",
        "AI processing"
      ],
      "example": "docling --help",
      "website": "https://github.com/docling-project/docling#readme",
      "docs": "https://github.com/docling-project/docling#readme",
      "stars": 71524,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:15.365Z"
    },
    {
      "slug": "markitdown",
      "name": "MarkItDown",
      "repo": "microsoft/markitdown",
      "category": "Files & documents",
      "command": "markitdown",
      "useCase": "Markdown conversion",
      "description": "Convert documents and other files to Markdown for language-model workflows.",
      "agentUse": "Use markitdown to convert documents and other files to Markdown for language-model workflows.",
      "features": [
        "Document conversion",
        "Markdown output",
        "Language-model inputs"
      ],
      "example": "markitdown document.pdf -o document.md",
      "website": "https://github.com/microsoft/markitdown#readme",
      "docs": "https://github.com/microsoft/markitdown#readme",
      "stars": 200051,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:15.591Z"
    },
    {
      "slug": "hugo",
      "name": "Hugo",
      "repo": "gohugoio/hugo",
      "category": "Files & documents",
      "command": "hugo",
      "useCase": "Static websites",
      "description": "Build static websites from content and templates.",
      "agentUse": "Use hugo to build static websites from content and templates.",
      "features": [
        "Content processing",
        "Templates",
        "Site generation"
      ],
      "example": "hugo --help",
      "website": "https://github.com/gohugoio/hugo#readme",
      "docs": "https://github.com/gohugoio/hugo#readme",
      "stars": 90653,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:39:15.960Z"
    },
    {
      "slug": "mkdocs",
      "name": "MkDocs",
      "repo": "mkdocs/mkdocs",
      "category": "Files & documents",
      "command": "mkdocs",
      "useCase": "Markdown documentation sites",
      "description": "Build documentation websites from Markdown.",
      "agentUse": "Use mkdocs to build documentation websites from Markdown.",
      "features": [
        "Markdown pages",
        "Site builds",
        "Documentation navigation"
      ],
      "example": "mkdocs --help",
      "website": "https://github.com/mkdocs/mkdocs#readme",
      "docs": "https://github.com/mkdocs/mkdocs#readme",
      "stars": 22593,
      "license": "BSD-2-Clause",
      "checkedAt": "2026-12-06T15:39:16.204Z"
    },
    {
      "slug": "asciidoctor",
      "name": "Asciidoctor",
      "repo": "asciidoctor/asciidoctor",
      "category": "Files & documents",
      "command": "asciidoctor",
      "useCase": "AsciiDoc publishing",
      "description": "Convert AsciiDoc documents to HTML and DocBook.",
      "agentUse": "Use asciidoctor to convert AsciiDoc documents to HTML and DocBook.",
      "features": [
        "AsciiDoc conversion",
        "HTML output",
        "DocBook output"
      ],
      "example": "asciidoctor README.adoc",
      "website": "https://github.com/asciidoctor/asciidoctor#readme",
      "docs": "https://github.com/asciidoctor/asciidoctor#readme",
      "stars": 5228,
      "license": null,
      "checkedAt": "2026-12-06T15:39:16.461Z"
    },
    {
      "slug": "quarto-cli",
      "name": "Quarto CLI",
      "repo": "quarto-dev/quarto-cli",
      "category": "Files & documents",
      "command": "quarto",
      "useCase": "Technical publishing",
      "description": "Publish technical documents, reports, books, and websites.",
      "agentUse": "Use quarto to publish technical documents, reports, books, and websites.",
      "features": [
        "Reports and documents",
        "Books",
        "Websites"
      ],
      "example": "quarto --help",
      "website": "https://github.com/quarto-dev/quarto-cli#readme",
      "docs": "https://github.com/quarto-dev/quarto-cli#readme",
      "stars": 6247,
      "license": null,
      "checkedAt": "2026-12-06T15:39:16.888Z"
    },
    {
      "slug": "marp-cli",
      "name": "Marp CLI",
      "repo": "marp-team/marp-cli",
      "category": "Files & documents",
      "command": "marp",
      "useCase": "Markdown presentations",
      "description": "Convert Markdown slide decks to presentation formats.",
      "agentUse": "Use marp to convert Markdown slide decks to presentation formats.",
      "features": [
        "Slide decks",
        "HTML output",
        "Presentation export"
      ],
      "example": "marp slide-deck.md -o output.html",
      "website": "https://github.com/marp-team/marp-cli#readme",
      "docs": "https://github.com/marp-team/marp-cli#readme",
      "stars": 3964,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:17.237Z"
    },
    {
      "slug": "mermaid-cli",
      "name": "Mermaid CLI",
      "repo": "mermaid-js/mermaid-cli",
      "category": "Files & documents",
      "command": "mmdc",
      "useCase": "Diagram rendering",
      "description": "Render Mermaid diagrams as image or PDF files.",
      "agentUse": "Use mmdc to render Mermaid diagrams as image or PDF files.",
      "features": [
        "Mermaid diagrams",
        "Image output",
        "PDF output"
      ],
      "example": "mmdc -i input.mmd -o output.svg",
      "website": "https://github.com/mermaid-js/mermaid-cli#readme",
      "docs": "https://github.com/mermaid-js/mermaid-cli#readme",
      "stars": 5217,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:17.875Z"
    },
    {
      "slug": "vips-cli",
      "name": "vips CLI",
      "repo": "libvips/libvips",
      "category": "Files & documents",
      "command": "vips",
      "useCase": "Batch image processing",
      "description": "Process, transform, and convert images in batch workflows.",
      "agentUse": "Use vips to process, transform, and convert images in batch workflows.",
      "features": [
        "Image transforms",
        "Format conversion",
        "Batch workflows"
      ],
      "example": "vips --help",
      "website": "https://github.com/libvips/libvips#readme",
      "docs": "https://www.libvips.org/API/current/using-the-cli.html",
      "stars": 11864,
      "license": "LGPL-2.1",
      "checkedAt": "2026-12-06T15:39:18.237Z"
    },
    {
      "slug": "exiftool",
      "name": "ExifTool",
      "repo": "exiftool/exiftool",
      "category": "Files & documents",
      "command": "exiftool",
      "useCase": "File metadata",
      "description": "Read, write, and edit file metadata.",
      "agentUse": "Use exiftool to read, write, and edit file metadata.",
      "features": [
        "Metadata reading",
        "Metadata writing",
        "Metadata editing"
      ],
      "example": "exiftool image.jpg",
      "website": "https://github.com/exiftool/exiftool#readme",
      "docs": "https://github.com/exiftool/exiftool#readme",
      "stars": 5361,
      "license": "GPL-3.0",
      "checkedAt": "2026-12-06T15:39:18.493Z"
    },
    {
      "slug": "whisper-cli",
      "name": "whisper-cli",
      "repo": "ggml-org/whisper.cpp",
      "category": "Files & documents",
      "command": "whisper-cli",
      "useCase": "Local speech transcription",
      "description": "Transcribe audio locally using Whisper models.",
      "agentUse": "Use whisper-cli to transcribe audio locally using Whisper models.",
      "features": [
        "Whisper models",
        "Audio transcription",
        "Local execution"
      ],
      "example": "whisper-cli -h",
      "website": "https://github.com/ggml-org/whisper.cpp#readme",
      "docs": "https://github.com/ggml-org/whisper.cpp#readme",
      "stars": 55950,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:18.805Z"
    },
    {
      "slug": "typst",
      "name": "Typst",
      "repo": "typst/typst",
      "category": "Files & documents",
      "command": "typst",
      "useCase": "Document typesetting",
      "description": "Compile typeset documents from Typst source files.",
      "agentUse": "Use typst to compile typeset documents from Typst source files.",
      "features": [
        "Typeset documents",
        "Source compilation",
        "PDF output"
      ],
      "example": "typst compile document.typ",
      "website": "https://github.com/typst/typst#readme",
      "docs": "https://github.com/typst/typst#readme",
      "stars": 57784,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:39:19.271Z"
    },
    {
      "slug": "mutool",
      "name": "mutool",
      "repo": "ArtifexSoftware/mupdf",
      "category": "Files & documents",
      "command": "mutool",
      "useCase": "PDF inspection and rendering",
      "description": "Inspect, render, and convert PDF documents.",
      "agentUse": "Use mutool to inspect, render, and convert PDF documents.",
      "features": [
        "Document inspection",
        "Page rendering",
        "Format conversion"
      ],
      "example": "mutool draw -h",
      "website": "https://github.com/ArtifexSoftware/mupdf#readme",
      "docs": "https://mupdf.readthedocs.io/en/latest/tools/index.html",
      "stars": 3084,
      "license": "AGPL-3.0",
      "checkedAt": "2026-12-06T15:39:19.624Z"
    },
    {
      "slug": "pdfcpu",
      "name": "pdfcpu",
      "repo": "pdfcpu/pdfcpu",
      "category": "Files & documents",
      "command": "pdfcpu",
      "useCase": "PDF processing",
      "description": "Validate, merge, split, and process PDF files.",
      "agentUse": "Use pdfcpu to validate, merge, split, and process PDF files.",
      "features": [
        "Validation",
        "Merge and split",
        "PDF transformations"
      ],
      "example": "pdfcpu help",
      "website": "https://github.com/pdfcpu/pdfcpu#readme",
      "docs": "https://github.com/pdfcpu/pdfcpu#readme",
      "stars": 8934,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:39:20.022Z"
    },
    {
      "slug": "miniserve",
      "name": "miniserve",
      "repo": "svenstaro/miniserve",
      "category": "Files & documents",
      "command": "miniserve",
      "useCase": "Local file serving",
      "description": "Serve files and directories over HTTP.",
      "agentUse": "Use miniserve to serve files and directories over HTTP.",
      "features": [
        "HTTP serving",
        "Files",
        "Directory browsing"
      ],
      "example": "miniserve ./public",
      "website": "https://github.com/svenstaro/miniserve#readme",
      "docs": "https://github.com/svenstaro/miniserve#readme",
      "stars": 8210,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:20.205Z"
    },
    {
      "slug": "openai-codex-security",
      "name": "codex-security",
      "repo": "openai/codex-security",
      "category": "Security & secrets",
      "command": "codex-security",
      "useCase": "OpenAI's Codex Security CLI and TypeScript SDK for finding, validating, and fixing security vulnerabilities. npm: https://www.npmjs.com/package/@openai/codex-security",
      "description": "OpenAI's Codex Security CLI and TypeScript SDK for finding, validating, and fixing security vulnerabilities. npm: https://www.npmjs.com/package/@openai/codex-security",
      "agentUse": "Invoke codex-security from a shell for the documented use case: OpenAI's Codex Security CLI and TypeScript SDK for finding, validating, and fixing security vulnerabilities. npm: https://www.npmjs.com/package/@openai/codex-security",
      "features": [
        "Command-line interface"
      ],
      "example": "codex-security scan /path/to/directory",
      "website": "https://github.com/openai/codex-security",
      "docs": "https://github.com/openai/codex-security/blob/fa5fe21cd39e5771883d87358d58c6af50db8a97/README.md",
      "stars": 14593,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:39:20.772Z"
    },
    {
      "slug": "esengine-deepseek-reasonix",
      "name": "DeepSeek-Reasonix",
      "repo": "esengine/DeepSeek-Reasonix",
      "category": "Agents & models",
      "command": "reasonix",
      "useCase": "DeepSeek-native AI coding agent for your terminal. Engineered around prefix-cache stability — leave it running.",
      "description": "DeepSeek-native AI coding agent for your terminal. Engineered around prefix-cache stability — leave it running.",
      "agentUse": "Invoke reasonix from a shell for the documented use case: DeepSeek-native AI coding agent for your terminal. Engineered around prefix-cache stability — leave it running.",
      "features": [
        "Command-line interface"
      ],
      "example": "reasonix run \"implement the TODOs in main.go\"",
      "website": "https://github.com/esengine/DeepSeek-Reasonix",
      "docs": "https://github.com/esengine/DeepSeek-Reasonix/blob/82a0d3693c8f24c454c04fe18a0f43c5c1b5edf8/README.md",
      "stars": 36015,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:20.976Z"
    },
    {
      "slug": "sigoden-aichat",
      "name": "aichat",
      "repo": "sigoden/aichat",
      "category": "Agents & models",
      "command": "aichat",
      "useCase": "All-in-one LLM CLI tool featuring Shell Assistant, Chat-REPL, RAG, AI Tools & Agents, with access to OpenAI, Claude, Gemini, Ollama, Groq, and more.",
      "description": "All-in-one LLM CLI tool featuring Shell Assistant, Chat-REPL, RAG, AI Tools & Agents, with access to OpenAI, Claude, Gemini, Ollama, Groq, and more.",
      "agentUse": "Invoke aichat from a shell for the documented use case: All-in-one LLM CLI tool featuring Shell Assistant, Chat-REPL, RAG, AI Tools & Agents, with access to OpenAI, Claude, Gemini, Ollama, Groq, and more.",
      "features": [
        "Command-line interface"
      ],
      "example": "aichat hello",
      "website": "https://github.com/sigoden/aichat",
      "docs": "https://github.com/sigoden/aichat/blob/82976d349ad97ac9aae0655ad631dace5e2a6385/README.md",
      "stars": 10637,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:39:21.222Z"
    },
    {
      "slug": "aliyun-aliyun-cli",
      "name": "aliyun-cli",
      "repo": "aliyun/aliyun-cli",
      "category": "Cloud & deployment",
      "command": "aliyun",
      "useCase": "Alibaba Cloud CLI",
      "description": "Alibaba Cloud CLI",
      "agentUse": "Invoke aliyun from a shell for the documented use case: Alibaba Cloud CLI",
      "features": [
        "Command-line interface"
      ],
      "example": "aliyun ecs DescribeRegions",
      "website": "https://github.com/aliyun/aliyun-cli",
      "docs": "https://github.com/aliyun/aliyun-cli/blob/f1abad5be684af82bdb976da059887b20d10aa65/README.md",
      "stars": 1153,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:39:21.513Z"
    },
    {
      "slug": "qwenlm-qwen-code",
      "name": "qwen-code",
      "repo": "QwenLM/qwen-code",
      "category": "Agents & models",
      "command": "qwen",
      "useCase": "An open-source AI coding agent that lives in your terminal.",
      "description": "An open-source AI coding agent that lives in your terminal.",
      "agentUse": "Invoke qwen from a shell for the documented use case: An open-source AI coding agent that lives in your terminal.",
      "features": [
        "Command-line interface"
      ],
      "example": "qwen channel start",
      "website": "https://github.com/QwenLM/qwen-code",
      "docs": "https://github.com/QwenLM/qwen-code/blob/69db15e2342b957b453fa247b5fba7d3835fa239/README.md",
      "stars": 31152,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:39:22.020Z"
    },
    {
      "slug": "mininglamp-oss-octo-cli",
      "name": "octo-cli",
      "repo": "Mininglamp-OSS/octo-cli",
      "category": "Agents & models",
      "command": "octo-cli",
      "useCase": "Metadata-driven CLI for AI Agent Bots — 48 operations across 7 domains, structured JSON envelope I/O, zero interactive prompts.",
      "description": "Metadata-driven CLI for AI Agent Bots — 48 operations across 7 domains, structured JSON envelope I/O, zero interactive prompts.",
      "agentUse": "Invoke octo-cli from a shell for the documented use case: Metadata-driven CLI for AI Agent Bots — 48 operations across 7 domains, structured JSON envelope I/O, zero interactive prompts.",
      "features": [
        "Command-line interface"
      ],
      "example": "octo-cli group list",
      "website": "https://github.com/Mininglamp-OSS/octo-cli",
      "docs": "https://github.com/Mininglamp-OSS/octo-cli/blob/47f4c5f0238a962c3dec61be291f4deeca5da494/README.md",
      "stars": 924,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:39:22.369Z"
    },
    {
      "slug": "pawamoy-aria2p",
      "name": "aria2p",
      "repo": "pawamoy/aria2p",
      "category": "Data & APIs",
      "command": "aria2p",
      "useCase": "Command-line tool and library to interact with an aria2c daemon process with JSON-RPC.",
      "description": "Command-line tool and library to interact with an aria2c daemon process with JSON-RPC.",
      "agentUse": "Invoke aria2p from a shell for the documented use case: Command-line tool and library to interact with an aria2c daemon process with JSON-RPC.",
      "features": [
        "Command-line interface"
      ],
      "example": "aria2p call pause -P b686cad55029d4df",
      "website": "https://github.com/pawamoy/aria2p",
      "docs": "https://github.com/pawamoy/aria2p/blob/d232c8e0da7dff2c8887fd40b03725bc138e4804/README.md",
      "stars": 577,
      "license": "ISC",
      "checkedAt": "2026-12-06T15:39:22.698Z"
    },
    {
      "slug": "vinhnx-vtcode",
      "name": "VTCode",
      "repo": "vinhnx/VTCode",
      "category": "Agents & models",
      "command": "vtcode",
      "useCase": "VT Code is an open-source Rust terminal coding agent.",
      "description": "VT Code is an open-source Rust terminal coding agent.",
      "agentUse": "Invoke vtcode from a shell for the documented use case: VT Code is an open-source Rust terminal coding agent.",
      "features": [
        "Command-line interface"
      ],
      "example": "vtcode models list",
      "website": "https://github.com/vinhnx/VTCode",
      "docs": "https://github.com/vinhnx/VTCode/blob/9883f173c917c494c7dbe98a86d15cdf5576d074/README.md",
      "stars": 926,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:39:23.108Z"
    },
    {
      "slug": "gptme-gptme",
      "name": "gptme",
      "repo": "gptme/gptme",
      "category": "Agents & models",
      "command": "gptme",
      "useCase": "Your agent in your terminal, equipped with local tools: writes code, uses the terminal, browses the web. Make your own persistent autonomous agent on top!",
      "description": "Your agent in your terminal, equipped with local tools: writes code, uses the terminal, browses the web. Make your own persistent autonomous agent on top!",
      "agentUse": "Invoke gptme from a shell for the documented use case: Your agent in your terminal, equipped with local tools: writes code, uses the terminal, browses the web. Make your own persistent autonomous agent on top!",
      "features": [
        "Command-line interface"
      ],
      "example": "gptme 'write an impressive and colorful particle effect using three.js to particles.html'",
      "website": "https://github.com/gptme/gptme",
      "docs": "https://github.com/gptme/gptme/blob/31a3853900a1621751b119cd9562d2fbcddbe74f/README.md",
      "stars": 4506,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:23.558Z"
    },
    {
      "slug": "apify-mcpc",
      "name": "mcpc",
      "repo": "apify/mcpc",
      "category": "Data & APIs",
      "command": "mcpc",
      "useCase": "A universal CLI client for MCP. mcpc supports persistent sessions, stdio/HTTP, OAuth 2.1, tasks, JSON output for code mode, proxy for AI sandboxes, x402, and more.",
      "description": "A universal CLI client for MCP. mcpc supports persistent sessions, stdio/HTTP, OAuth 2.1, tasks, JSON output for code mode, proxy for AI sandboxes, x402, and more.",
      "agentUse": "Invoke mcpc from a shell for the documented use case: A universal CLI client for MCP. mcpc supports persistent sessions, stdio/HTTP, OAuth 2.1, tasks, JSON output for code mode, proxy for AI sandboxes, x402, and more.",
      "features": [
        "Command-line interface"
      ],
      "example": "mcpc connect mcp.apify.com @test",
      "website": "https://github.com/apify/mcpc",
      "docs": "https://github.com/apify/mcpc/blob/ab880f909662893accebe92c2b76408f2dfdf387/README.md",
      "stars": 1130,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:39:24.028Z"
    },
    {
      "slug": "papis-papis",
      "name": "papis",
      "repo": "papis/papis",
      "category": "Files & documents",
      "command": "papis",
      "useCase": "Powerful and highly extensible command-line based document and bibliography manager.",
      "description": "Powerful and highly extensible command-line based document and bibliography manager.",
      "agentUse": "Invoke papis from a shell for the documented use case: Powerful and highly extensible command-line based document and bibliography manager.",
      "features": [
        "Command-line interface"
      ],
      "example": "papis explore",
      "website": "https://github.com/papis/papis",
      "docs": "https://github.com/papis/papis/blob/69b90609a18846ae594b7882fd317509bd01547f/README.rst",
      "stars": 1812,
      "license": "GPL-3.0",
      "checkedAt": "2026-12-06T15:39:24.251Z"
    },
    {
      "slug": "mufeedvh-code2prompt",
      "name": "code2prompt",
      "repo": "mufeedvh/code2prompt",
      "category": "Agents & models",
      "command": "code2prompt",
      "useCase": "A CLI tool to convert your codebase into a single LLM prompt with source tree, prompt templating, and token counting.",
      "description": "A CLI tool to convert your codebase into a single LLM prompt with source tree, prompt templating, and token counting.",
      "agentUse": "Invoke code2prompt from a shell for the documented use case: A CLI tool to convert your codebase into a single LLM prompt with source tree, prompt templating, and token counting.",
      "features": [
        "Command-line interface"
      ],
      "example": "code2prompt .",
      "website": "https://github.com/mufeedvh/code2prompt",
      "docs": "https://github.com/mufeedvh/code2prompt/blob/66585136062c04275ddd5a01c5518a4d78c4aa76/README.md",
      "stars": 7776,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:24.730Z"
    },
    {
      "slug": "can4hou6joeng4-boss-agent-cli",
      "name": "boss-agent-cli",
      "repo": "can4hou6joeng4/boss-agent-cli",
      "category": "Data & APIs",
      "command": "boss",
      "useCase": "🤖 Local-assist BOSS Zhipin CLI for AI agents — search, welfare filtering, shortlist, JSON-envelope output; low-risk & compliant by default.",
      "description": "🤖 Local-assist BOSS Zhipin CLI for AI agents — search, welfare filtering, shortlist, JSON-envelope output; low-risk & compliant by default.",
      "agentUse": "Invoke boss from a shell for the documented use case: 🤖 Local-assist BOSS Zhipin CLI for AI agents — search, welfare filtering, shortlist, JSON-envelope output; low-risk & compliant by default.",
      "features": [
        "Command-line interface"
      ],
      "example": "boss hr candidates \"Python\" --city 101010100",
      "website": "https://github.com/can4hou6joeng4/boss-agent-cli",
      "docs": "https://github.com/can4hou6joeng4/boss-agent-cli/blob/69e54c4f13a3ab07c1e4315cc061317d34b12c6e/README.md",
      "stars": 2337,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:25.257Z"
    },
    {
      "slug": "brocode-fblog",
      "name": "fblog",
      "repo": "brocode/fblog",
      "category": "Data & APIs",
      "command": "fblog",
      "useCase": "Small command-line JSON Log viewer",
      "description": "Small command-line JSON Log viewer",
      "agentUse": "Invoke fblog from a shell for the documented use case: Small command-line JSON Log viewer",
      "features": [
        "Command-line interface"
      ],
      "example": "fblog -f 'process == \"rust\" and fu == \"bower\"'",
      "website": "https://github.com/brocode/fblog",
      "docs": "https://github.com/brocode/fblog/blob/7a899abb5f77e63dccb33a9f3208ee23db302920/README.md",
      "stars": 570,
      "license": "WTFPL",
      "checkedAt": "2026-12-06T15:39:25.500Z"
    },
    {
      "slug": "davidanson-markdownlint-cli2",
      "name": "markdownlint-cli2",
      "repo": "DavidAnson/markdownlint-cli2",
      "category": "Files & documents",
      "command": "markdownlint-cli2",
      "useCase": "A fast, flexible, configuration-based command-line interface for linting Markdown/CommonMark files with the markdownlint library",
      "description": "A fast, flexible, configuration-based command-line interface for linting Markdown/CommonMark files with the markdownlint library",
      "agentUse": "Invoke markdownlint-cli2 from a shell for the documented use case: A fast, flexible, configuration-based command-line interface for linting Markdown/CommonMark files with the markdownlint library",
      "features": [
        "Command-line interface"
      ],
      "example": "markdownlint-cli2 --config package.json --configPointer /markdownlint-cli2 \"*.md\"",
      "website": "https://github.com/DavidAnson/markdownlint-cli2",
      "docs": "https://github.com/DavidAnson/markdownlint-cli2/blob/55d5a6c74127a24f4c369611ee0d3e972b7097ab/README.md",
      "stars": 997,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:26.236Z"
    },
    {
      "slug": "mozilla-web-ext",
      "name": "web-ext",
      "repo": "mozilla/web-ext",
      "category": "Testing & quality",
      "command": "web-ext",
      "useCase": "A command line tool to help build, run, and test web extensions",
      "description": "A command line tool to help build, run, and test web extensions",
      "agentUse": "Invoke web-ext from a shell for the documented use case: A command line tool to help build, run, and test web extensions",
      "features": [
        "Command-line interface"
      ],
      "example": "web-ext build --help",
      "website": "https://github.com/mozilla/web-ext",
      "docs": "https://github.com/mozilla/web-ext/blob/f1fd305c3071ec6cf2806f66de13bcf21e6f053c/README.md",
      "stars": 3156,
      "license": "MPL-2.0",
      "checkedAt": "2026-12-06T15:39:26.536Z"
    },
    {
      "slug": "jeffbski-wait-on",
      "name": "wait-on",
      "repo": "jeffbski/wait-on",
      "category": "Data & APIs",
      "command": "wait-on",
      "useCase": "wait-on is a cross-platform command line utility and Node.js API which will wait for files, ports, sockets, and http(s) resources to become available",
      "description": "wait-on is a cross-platform command line utility and Node.js API which will wait for files, ports, sockets, and http(s) resources to become available",
      "agentUse": "Invoke wait-on from a shell for the documented use case: wait-on is a cross-platform command line utility and Node.js API which will wait for files, ports, sockets, and http(s) resources to become available",
      "features": [
        "Command-line interface"
      ],
      "example": "wait-on is a command line utility which will wait for files, ports,",
      "website": "https://github.com/jeffbski/wait-on",
      "docs": "https://github.com/jeffbski/wait-on/blob/30ec1418bf53e4aed39a06cc2806302d758167a7/README.md",
      "stars": 1989,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:26.768Z"
    },
    {
      "slug": "jacob-bd-gemini-notebook-mcp-cli",
      "name": "gemini-notebook-mcp-cli",
      "repo": "jacob-bd/gemini-notebook-mcp-cli",
      "category": "Agents & models",
      "command": "nlm",
      "useCase": "Programmatic access to Gemini Notebook - via command-line interface (CLI), Model Context Protocol (MCP) server, and AI agent skills.",
      "description": "Programmatic access to Gemini Notebook - via command-line interface (CLI), Model Context Protocol (MCP) server, and AI agent skills.",
      "agentUse": "Invoke nlm from a shell for the documented use case: Programmatic access to Gemini Notebook - via command-line interface (CLI), Model Context Protocol (MCP) server, and AI agent skills.",
      "features": [
        "Command-line interface"
      ],
      "example": "nlm setup add claude-code",
      "website": "https://github.com/jacob-bd/gemini-notebook-mcp-cli",
      "docs": "https://github.com/jacob-bd/gemini-notebook-mcp-cli/blob/03f7812c243f4d6ff732e2a485e6b9d35540f660/README.md",
      "stars": 6682,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:27.242Z"
    },
    {
      "slug": "tox-dev-pipdeptree",
      "name": "pipdeptree",
      "repo": "tox-dev/pipdeptree",
      "category": "Packages & environments",
      "command": "pipdeptree",
      "useCase": "A command line utility to display dependency tree of the installed Python packages",
      "description": "A command line utility to display dependency tree of the installed Python packages",
      "agentUse": "Invoke pipdeptree from a shell for the documented use case: A command line utility to display dependency tree of the installed Python packages",
      "features": [
        "Command-line interface"
      ],
      "example": "pipdeptree --reverse --packages markupsafe",
      "website": "https://github.com/tox-dev/pipdeptree",
      "docs": "https://github.com/tox-dev/pipdeptree/blob/c59bf3c5f2a7fb9d0a0bed924c4adb47e6ad8fb5/README.md",
      "stars": 3036,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:27.661Z"
    },
    {
      "slug": "openosint-openosint",
      "name": "OpenOSINT",
      "repo": "OpenOSINT/OpenOSINT",
      "category": "Agents & models",
      "command": "openosint",
      "useCase": "AI-powered OSINT agent with interactive REPL, MCP server, and CLI. 19 tools. Works with Claude, GPT-4, or local models. For authorized security research only.",
      "description": "AI-powered OSINT agent with interactive REPL, MCP server, and CLI. 19 tools. Works with Claude, GPT-4, or local models. For authorized security research only.",
      "agentUse": "Invoke openosint from a shell for the documented use case: AI-powered OSINT agent with interactive REPL, MCP server, and CLI. 19 tools. Works with Claude, GPT-4, or local models. For authorized security research only.",
      "features": [
        "Command-line interface"
      ],
      "example": "openosint web",
      "website": "https://github.com/OpenOSINT/OpenOSINT",
      "docs": "https://github.com/OpenOSINT/OpenOSINT/blob/6bfd34b622346983e4bb3410688c0a516cc9397c/README.md",
      "stars": 2068,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:27.997Z"
    },
    {
      "slug": "rorkai-app-store-connect-cli",
      "name": "App-Store-Connect-CLI",
      "repo": "rorkai/App-Store-Connect-CLI",
      "category": "Data & APIs",
      "command": "asc",
      "useCase": "Fast, scriptable CLI for the App Store Connect API. Automate TestFlight, builds, submissions, signing, analytics, screenshots, subscriptions, and more",
      "description": "Fast, scriptable CLI for the App Store Connect API. Automate TestFlight, builds, submissions, signing, analytics, screenshots, subscriptions, and more",
      "agentUse": "Invoke asc from a shell for the documented use case: Fast, scriptable CLI for the App Store Connect API. Automate TestFlight, builds, submissions, signing, analytics, screenshots, subscriptions, and more",
      "features": [
        "Command-line interface"
      ],
      "example": "asc install-skills",
      "website": "https://github.com/rorkai/App-Store-Connect-CLI",
      "docs": "https://github.com/rorkai/App-Store-Connect-CLI/blob/21af85d7d87e364a188bcb9e062522517de4cd6a/README.md",
      "stars": 8606,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:28.430Z"
    },
    {
      "slug": "q00-ouroboros",
      "name": "ouroboros",
      "repo": "Q00/ouroboros",
      "category": "Agents & models",
      "command": "ooo",
      "useCase": "Agent OS: the agent gets smarter on its own. We just hold the line: Interview-gated, staged evaluation, budgeted evolution loop. MCP server, 14 runtimes: Claude Code, Codex CLI, Gemini CLI, OpenCode, Copilot, Kiro and more.",
      "description": "Agent OS: the agent gets smarter on its own. We just hold the line: Interview-gated, staged evaluation, budgeted evolution loop. MCP server, 14 runtimes: Claude Code, Codex CLI, Gemini CLI, OpenCode, Copilot, Kiro and more.",
      "agentUse": "Invoke ooo from a shell for the documented use case: Agent OS: the agent gets smarter on its own. We just hold the line: Interview-gated, staged evaluation, budgeted evolution loop. MCP server, 14 runtimes: Claude Code, Codex CLI, Gemini CLI, OpenCode, Copilot, Kiro and more.",
      "features": [
        "Command-line interface"
      ],
      "example": "ooo setup",
      "website": "https://github.com/Q00/ouroboros",
      "docs": "https://github.com/Q00/ouroboros/blob/1c96832803add472b7b1ec6a01d92a266c60cd82/README.md",
      "stars": 6410,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:28.775Z"
    },
    {
      "slug": "mindmuxai-brain-md",
      "name": "brain.md",
      "repo": "mindmuxai/brain.md",
      "category": "Files & documents",
      "command": "brain",
      "useCase": "A persistent, file-based memory layer for coding agents — give Claude Code, Codex & others a project brain (durable decisions, requirements, constraints) via a zero-dependency CLI.",
      "description": "A persistent, file-based memory layer for coding agents — give Claude Code, Codex & others a project brain (durable decisions, requirements, constraints) via a zero-dependency CLI.",
      "agentUse": "Invoke brain from a shell for the documented use case: A persistent, file-based memory layer for coding agents — give Claude Code, Codex & others a project brain (durable decisions, requirements, constraints) via a zero-dependency CLI.",
      "features": [
        "Command-line interface"
      ],
      "example": "brain setup -y",
      "website": "https://github.com/mindmuxai/brain.md",
      "docs": "https://github.com/mindmuxai/brain.md/blob/8064f3334cfa465129d42668ba271ef71a53dc71/README.md",
      "stars": 732,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:39:29.047Z"
    },
    {
      "slug": "astronomer-astro-cli",
      "name": "astro-cli",
      "repo": "astronomer/astro-cli",
      "category": "Cloud & deployment",
      "command": "astro",
      "useCase": "CLI that makes it easy to create, test and deploy Airflow DAGs to Astronomer",
      "description": "CLI that makes it easy to create, test and deploy Airflow DAGs to Astronomer",
      "agentUse": "Invoke astro from a shell for the documented use case: CLI that makes it easy to create, test and deploy Airflow DAGs to Astronomer",
      "features": [
        "Command-line interface"
      ],
      "example": "astro dev init",
      "website": "https://github.com/astronomer/astro-cli",
      "docs": "https://github.com/astronomer/astro-cli/blob/25bbf2d1c16a4e01b040738a965177014fc1ff2b/README.md",
      "stars": 463,
      "license": null,
      "checkedAt": "2026-12-06T15:39:29.666Z"
    },
    {
      "slug": "wez-atomicparsley",
      "name": "atomicparsley",
      "repo": "wez/atomicparsley",
      "category": "Files & documents",
      "command": "AtomicParsley",
      "useCase": "AtomicParsley is a lightweight command line program for reading, parsing and setting metadata into MPEG-4 files, in particular, iTunes-style metadata.",
      "description": "AtomicParsley is a lightweight command line program for reading, parsing and setting metadata into MPEG-4 files, in particular, iTunes-style metadata.",
      "agentUse": "Invoke AtomicParsley from a shell for the documented use case: AtomicParsley is a lightweight command line program for reading, parsing and setting metadata into MPEG-4 files, in particular, iTunes-style metadata.",
      "features": [
        "Command-line interface"
      ],
      "example": "AtomicParsley quick help for setting iTunes-style metadata into MPEG-4 files.",
      "website": "https://github.com/wez/atomicparsley",
      "docs": "https://github.com/wez/atomicparsley/blob/1ca825de2b92d0eadf29b2f7d781399796528b7c/README.md",
      "stars": 777,
      "license": "GPL-2.0",
      "checkedAt": "2026-12-06T15:39:29.976Z"
    },
    {
      "slug": "letsfg-letsfg",
      "name": "LetsFG",
      "repo": "LetsFG/LetsFG",
      "category": "Agents & models",
      "command": "letsfg",
      "useCase": "Agent-native flight & hotel search and booking — MCP server, CLI, and Python/JS SDKs. Hundreds of airlines plus the major booking sites, with per-flight reliability history. Free-cancellation hotel rates: hold the room with a small upfront charge, then pay the balance later by link, up to the hotel's own deadline.",
      "description": "Agent-native flight & hotel search and booking — MCP server, CLI, and Python/JS SDKs. Hundreds of airlines plus the major booking sites, with per-flight reliability history. Free-cancellation hotel rates: hold the room with a small upfront charge, then pay the balance later by link, up to the hotel's own deadline.",
      "agentUse": "Invoke letsfg from a shell for the documented use case: Agent-native flight & hotel search and booking — MCP server, CLI, and Python/JS SDKs. Hundreds of airlines plus the major booking sites, with per-flight reliability history. Free-cancellation hotel rates: hold the room with a small upfront charge, then pay the balance later by link, up to the hotel's own deadline.",
      "features": [
        "Command-line interface"
      ],
      "example": "letsfg search LHR BCN 2026-06-15",
      "website": "https://github.com/LetsFG/LetsFG",
      "docs": "https://github.com/LetsFG/LetsFG/blob/7023e687c16aa6ecf7e7d9e12b97af09e3626b4c/README.md",
      "stars": 2324,
      "license": null,
      "checkedAt": "2026-12-06T15:39:30.436Z"
    },
    {
      "slug": "auriti-labs-geo-optimizer-skill",
      "name": "geo-optimizer-skill",
      "repo": "Auriti-Labs/geo-optimizer-skill",
      "category": "Agents & models",
      "command": "geo",
      "useCase": "Open-source Answer Engine Optimization (AEO) & Generative Engine Optimization (GEO) toolkit — audit, optimize & track whether ChatGPT, Perplexity, Gemini & Google AI Overviews cite your site. AI SEO / LLM SEO. CLI, Python, MCP, Astro.",
      "description": "Open-source Answer Engine Optimization (AEO) & Generative Engine Optimization (GEO) toolkit — audit, optimize & track whether ChatGPT, Perplexity, Gemini & Google AI Overviews cite your site. AI SEO / LLM SEO. CLI, Python, MCP, Astro.",
      "agentUse": "Invoke geo from a shell for the documented use case: Open-source Answer Engine Optimization (AEO) & Generative Engine Optimization (GEO) toolkit — audit, optimize & track whether ChatGPT, Perplexity, Gemini & Google AI Overviews cite your site. AI SEO / LLM SEO. CLI, Python, MCP, Astro.",
      "features": [
        "Command-line interface"
      ],
      "example": "geo audit --url https://yoursite.com",
      "website": "https://github.com/Auriti-Labs/geo-optimizer-skill",
      "docs": "https://github.com/Auriti-Labs/geo-optimizer-skill/blob/463ad7097e8585cb8c9969a03dd12fde78827454/README.md",
      "stars": 1448,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:30.710Z"
    },
    {
      "slug": "epistates-treemd",
      "name": "treemd",
      "repo": "Epistates/treemd",
      "category": "Files & documents",
      "command": "treemd",
      "useCase": "A (TUI/CLI) markdown navigator with tree-based structural navigation.",
      "description": "A (TUI/CLI) markdown navigator with tree-based structural navigation.",
      "agentUse": "Invoke treemd from a shell for the documented use case: A (TUI/CLI) markdown navigator with tree-based structural navigation.",
      "features": [
        "Command-line interface"
      ],
      "example": "treemd -l README.md",
      "website": "https://github.com/Epistates/treemd",
      "docs": "https://github.com/Epistates/treemd/blob/adb907df7d7aa94fb8c0c113cd9d33c86eb784d4/README.md",
      "stars": 741,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:31.255Z"
    },
    {
      "slug": "git-bahn-git-graph",
      "name": "git-graph",
      "repo": "git-bahn/git-graph",
      "category": "Git & collaboration",
      "command": "git-graph",
      "useCase": "Command line tool to show clear git graphs arranged for your branching model",
      "description": "Command line tool to show clear git graphs arranged for your branching model",
      "agentUse": "Invoke git-graph from a shell for the documented use case: Command line tool to show clear git graphs arranged for your branching model",
      "features": [
        "Command-line interface"
      ],
      "example": "git-graph --model simple",
      "website": "https://github.com/git-bahn/git-graph",
      "docs": "https://github.com/git-bahn/git-graph/blob/aff556afb1272f12828eb66f47d3ec17c10416e5/README.md",
      "stars": 1017,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:31.699Z"
    },
    {
      "slug": "kislyuk-yq",
      "name": "yq",
      "repo": "kislyuk/yq",
      "category": "Data & APIs",
      "command": "yq",
      "useCase": "Command-line YAML, XML, TOML processor - jq wrapper for YAML/XML/TOML documents",
      "description": "Command-line YAML, XML, TOML processor - jq wrapper for YAML/XML/TOML documents",
      "agentUse": "Invoke yq from a shell for the documented use case: Command-line YAML, XML, TOML processor - jq wrapper for YAML/XML/TOML documents",
      "features": [
        "Command-line interface"
      ],
      "example": "yq -y .Resources.ElasticLoadBalancer",
      "website": "https://github.com/kislyuk/yq",
      "docs": "https://github.com/kislyuk/yq/blob/ff9fc4b18d0bcbfb7758ff82bf1f36b60020b48a/README.rst",
      "stars": 3009,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:39:31.893Z"
    },
    {
      "slug": "rahiel-telegram-send",
      "name": "telegram-send",
      "repo": "rahiel/telegram-send",
      "category": "Files & documents",
      "command": "telegram-send",
      "useCase": "Send messages and files over Telegram from the command-line.",
      "description": "Send messages and files over Telegram from the command-line.",
      "agentUse": "Invoke telegram-send from a shell for the documented use case: Send messages and files over Telegram from the command-line.",
      "features": [
        "Command-line interface"
      ],
      "example": "telegram-send --format markdown \"Only the *bold* use _italics_\"",
      "website": "https://github.com/rahiel/telegram-send",
      "docs": "https://github.com/rahiel/telegram-send/blob/f5466fc2b8b8b9aaa55dd28fb80b6ae138b578d8/README.md",
      "stars": 1014,
      "license": "GPL-3.0",
      "checkedAt": "2026-12-06T15:39:32.279Z"
    },
    {
      "slug": "cookpete-auto-changelog",
      "name": "auto-changelog",
      "repo": "cookpete/auto-changelog",
      "category": "Git & collaboration",
      "command": "auto-changelog",
      "useCase": "Command line tool for generating a changelog from git tags and commit history",
      "description": "Command line tool for generating a changelog from git tags and commit history",
      "agentUse": "Invoke auto-changelog from a shell for the documented use case: Command line tool for generating a changelog from git tags and commit history",
      "features": [
        "Command-line interface"
      ],
      "example": "auto-changelog --output HISTORY.md --template keepachangelog",
      "website": "https://github.com/cookpete/auto-changelog",
      "docs": "https://github.com/cookpete/auto-changelog/blob/3c33a5b48ee27bc7141c9c7b6471a9f24af6b119/README.md",
      "stars": 1407,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:32.531Z"
    },
    {
      "slug": "mkb79-audible-cli",
      "name": "audible-cli",
      "repo": "mkb79/audible-cli",
      "category": "Files & documents",
      "command": "audible",
      "useCase": "A command line interface for audible package. With the cli you can download your Audible books, cover, chapter files. ",
      "description": "A command line interface for audible package. With the cli you can download your Audible books, cover, chapter files. ",
      "agentUse": "Invoke audible from a shell for the documented use case: A command line interface for audible package. With the cli you can download your Audible books, cover, chapter files. ",
      "features": [
        "Command-line interface"
      ],
      "example": "audible quickstart",
      "website": "https://github.com/mkb79/audible-cli",
      "docs": "https://github.com/mkb79/audible-cli/blob/274539eba80a63ddccb79a9ec4f59b2fe911e232/README.md",
      "stars": 832,
      "license": "AGPL-3.0",
      "checkedAt": "2026-12-06T15:39:32.912Z"
    },
    {
      "slug": "acheronfail-repgrep",
      "name": "repgrep",
      "repo": "acheronfail/repgrep",
      "category": "Files & documents",
      "command": "rgr",
      "useCase": "An interactive replacer for ripgrep that makes it easy to find and replace across files on the command line.",
      "description": "An interactive replacer for ripgrep that makes it easy to find and replace across files on the command line.",
      "agentUse": "Invoke rgr from a shell for the documented use case: An interactive replacer for ripgrep that makes it easy to find and replace across files on the command line.",
      "features": [
        "Command-line interface"
      ],
      "example": "rgr 'old_name' -r 'new_name'",
      "website": "https://github.com/acheronfail/repgrep",
      "docs": "https://github.com/acheronfail/repgrep/blob/64d444576a2c15a8c703e5e2bbf11957122498cf/README.md",
      "stars": 550,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:39:33.112Z"
    },
    {
      "slug": "geekjourneyx-md2wechat-skill",
      "name": "md2wechat-skill",
      "repo": "geekjourneyx/md2wechat-skill",
      "category": "Files & documents",
      "command": "md2wechat",
      "useCase": "Markdown to WeChat CLI | 一键排版发布到微信公众号：支持 40+ 排版样式和专业主题 、AI 配图 、批量发布 、多账号管理、多平台发布",
      "description": "Markdown to WeChat CLI | 一键排版发布到微信公众号：支持 40+ 排版样式和专业主题 、AI 配图 、批量发布 、多账号管理、多平台发布",
      "agentUse": "Invoke md2wechat from a shell for the documented use case: Markdown to WeChat CLI | 一键排版发布到微信公众号：支持 40+ 排版样式和专业主题 、AI 配图 、批量发布 、多账号管理、多平台发布",
      "features": [
        "Command-line interface"
      ],
      "example": "md2wechat inspect article.md --json",
      "website": "https://github.com/geekjourneyx/md2wechat-skill",
      "docs": "https://github.com/geekjourneyx/md2wechat-skill/blob/342cc66b492bd2bcf5039920e3cc52bd44a9bf0e/README.md",
      "stars": 3837,
      "license": null,
      "checkedAt": "2026-12-06T15:39:33.454Z"
    },
    {
      "slug": "aws-aws-sam-cli",
      "name": "aws-sam-cli",
      "repo": "aws/aws-sam-cli",
      "category": "Cloud & deployment",
      "command": "sam",
      "useCase": "CLI tool to build, test, debug, and deploy Serverless applications using AWS SAM",
      "description": "CLI tool to build, test, debug, and deploy Serverless applications using AWS SAM",
      "agentUse": "Invoke sam from a shell for the documented use case: CLI tool to build, test, debug, and deploy Serverless applications using AWS SAM",
      "features": [
        "Command-line interface"
      ],
      "example": "sam init",
      "website": "https://github.com/aws/aws-sam-cli",
      "docs": "https://github.com/aws/aws-sam-cli/blob/5b20d0ec502e167ba37d2f1e8c6aa92c843ede5d/README.md",
      "stars": 6743,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:39:33.719Z"
    },
    {
      "slug": "iwe-org-iwe",
      "name": "iwe",
      "repo": "iwe-org/iwe",
      "category": "Files & documents",
      "command": "iwe",
      "useCase": "Markdown knowledge graph — LSP for your editor, CLI + MCP memory for your AI agents",
      "description": "Markdown knowledge graph — LSP for your editor, CLI + MCP memory for your AI agents",
      "agentUse": "Invoke iwe from a shell for the documented use case: Markdown knowledge graph — LSP for your editor, CLI + MCP memory for your AI agents",
      "features": [
        "Command-line interface"
      ],
      "example": "iwe find --fuzzy auth",
      "website": "https://github.com/iwe-org/iwe",
      "docs": "https://github.com/iwe-org/iwe/blob/4fd184731e8a80ca1886cfdfc6eee6d227834068/README.md",
      "stars": 1866,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:39:33.977Z"
    },
    {
      "slug": "http-party-http-server",
      "name": "http-server",
      "repo": "http-party/http-server",
      "category": "Data & APIs",
      "command": "http-server",
      "useCase": "A simple, zero-configuration, command-line http server",
      "description": "A simple, zero-configuration, command-line http server",
      "agentUse": "Invoke http-server from a shell for the documented use case: A simple, zero-configuration, command-line http server",
      "features": [
        "Command-line interface"
      ],
      "example": "http-server --proxy http://localhost:8080?",
      "website": "https://github.com/http-party/http-server",
      "docs": "https://github.com/http-party/http-server/blob/0d3b7bb5b6e8a59fd450ae2dca65870009cfcd8b/README.md",
      "stars": 14246,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:34.234Z"
    },
    {
      "slug": "nikolassv-bartib",
      "name": "bartib",
      "repo": "nikolassv/bartib",
      "category": "Files & documents",
      "command": "bartib",
      "useCase": "A simple timetracker for the command line. It saves a log of all tracked activities as a plaintext file and allows you to create flexible reports.",
      "description": "A simple timetracker for the command line. It saves a log of all tracked activities as a plaintext file and allows you to create flexible reports.",
      "agentUse": "Invoke bartib from a shell for the documented use case: A simple timetracker for the command line. It saves a log of all tracked activities as a plaintext file and allows you to create flexible reports.",
      "features": [
        "Command-line interface"
      ],
      "example": "bartib -f /home/username/activities.bartib report",
      "website": "https://github.com/nikolassv/bartib",
      "docs": "https://github.com/nikolassv/bartib/blob/6b39bc0afb27a4143439604615e645e3050f7d06/README.md",
      "stars": 857,
      "license": "GPL-3.0",
      "checkedAt": "2026-12-06T15:39:34.582Z"
    },
    {
      "slug": "cabal-club-cabal-cli",
      "name": "cabal-cli",
      "repo": "cabal-club/cabal-cli",
      "category": "Productivity & communication",
      "command": "cabal",
      "useCase": "Terminal client for Cabal, the p2p chat platform.",
      "description": "Terminal client for Cabal, the p2p chat platform.",
      "agentUse": "Invoke cabal from a shell for the documented use case: Terminal client for Cabal, the p2p chat platform.",
      "features": [
        "Command-line interface"
      ],
      "example": "cabal --new",
      "website": "https://github.com/cabal-club/cabal-cli",
      "docs": "https://github.com/cabal-club/cabal-cli/blob/d310fadd1209983f438e5a6b7f93b507c503781e/README.md",
      "stars": 524,
      "license": null,
      "checkedAt": "2026-12-06T15:39:34.798Z"
    },
    {
      "slug": "vividvilla-csvtotable",
      "name": "csvtotable",
      "repo": "vividvilla/csvtotable",
      "category": "Data & APIs",
      "command": "csvtotable",
      "useCase": "Simple command-line utility to convert CSV, TSV and Excel files into a single self-contained HTML page with search, filters, and sorting",
      "description": "Simple command-line utility to convert CSV, TSV and Excel files into a single self-contained HTML page with search, filters, and sorting",
      "agentUse": "Invoke csvtotable from a shell for the documented use case: Simple command-line utility to convert CSV, TSV and Excel files into a single self-contained HTML page with search, filters, and sorting",
      "features": [
        "Command-line interface"
      ],
      "example": "csvtotable input.csv page.html",
      "website": "https://github.com/vividvilla/csvtotable",
      "docs": "https://github.com/vividvilla/csvtotable/blob/b523461605af7b8a844c1537371b5d2732945892/README.md",
      "stars": 1190,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:35.222Z"
    },
    {
      "slug": "casey-intermodal",
      "name": "intermodal",
      "repo": "casey/intermodal",
      "category": "Files & documents",
      "command": "imdl",
      "useCase": "command-line utility for BitTorrent torrent file creation, verification, and more",
      "description": "command-line utility for BitTorrent torrent file creation, verification, and more",
      "agentUse": "Invoke imdl from a shell for the documented use case: command-line utility for BitTorrent torrent file creation, verification, and more",
      "features": [
        "Command-line interface"
      ],
      "example": "imdl torrent create",
      "website": "https://github.com/casey/intermodal",
      "docs": "https://github.com/casey/intermodal/blob/f2dc19537fe389ddf5485fa7a6b7fe14858846fa/README.md",
      "stars": 662,
      "license": "CC0-1.0",
      "checkedAt": "2026-12-06T15:39:35.470Z"
    },
    {
      "slug": "motdotla-node-lambda",
      "name": "node-lambda",
      "repo": "motdotla/node-lambda",
      "category": "Cloud & deployment",
      "command": "node-lambda",
      "useCase": "Command line tool to locally run and deploy your node.js application to Amazon Lambda",
      "description": "Command line tool to locally run and deploy your node.js application to Amazon Lambda",
      "agentUse": "Invoke node-lambda from a shell for the documented use case: Command line tool to locally run and deploy your node.js application to Amazon Lambda",
      "features": [
        "Command-line interface"
      ],
      "example": "node-lambda run",
      "website": "https://github.com/motdotla/node-lambda",
      "docs": "https://github.com/motdotla/node-lambda/blob/48b0a35fc779bd0104e5b359f6b4e150d863cee0/README.md",
      "stars": 1351,
      "license": "BSD-2-Clause",
      "checkedAt": "2026-12-06T15:39:35.695Z"
    },
    {
      "slug": "alan-turing-institute-clevercsv",
      "name": "CleverCSV",
      "repo": "alan-turing-institute/CleverCSV",
      "category": "Data & APIs",
      "command": "clevercsv",
      "useCase": "CleverCSV is a Python package for handling messy CSV files. It provides a drop-in replacement for the builtin CSV module with improved dialect detection, and comes with a handy command line application for working with CSV files.",
      "description": "CleverCSV is a Python package for handling messy CSV files. It provides a drop-in replacement for the builtin CSV module with improved dialect detection, and comes with a handy command line application for working with CSV files.",
      "agentUse": "Invoke clevercsv from a shell for the documented use case: CleverCSV is a Python package for handling messy CSV files. It provides a drop-in replacement for the builtin CSV module with improved dialect detection, and comes with a handy command line application for working with CSV files.",
      "features": [
        "Command-line interface"
      ],
      "example": "clevercsv detect ./imdb.csv",
      "website": "https://github.com/alan-turing-institute/CleverCSV",
      "docs": "https://github.com/alan-turing-institute/CleverCSV/blob/e80acaa5c324889416a5727ad9929d5b2f8bccb6/README.md",
      "stars": 1345,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:35.978Z"
    },
    {
      "slug": "rehmatworks-gplaydl",
      "name": "gplaydl",
      "repo": "rehmatworks/gplaydl",
      "category": "Files & documents",
      "command": "gplaydl",
      "useCase": "Command Line Google Play APK downloader. Download APK files to your PC directly from Google Play Store.",
      "description": "Command Line Google Play APK downloader. Download APK files to your PC directly from Google Play Store.",
      "agentUse": "Invoke gplaydl from a shell for the documented use case: Command Line Google Play APK downloader. Download APK files to your PC directly from Google Play Store.",
      "features": [
        "Command-line interface"
      ],
      "example": "gplaydl link",
      "website": "https://github.com/rehmatworks/gplaydl",
      "docs": "https://github.com/rehmatworks/gplaydl/blob/7c3d87f20a5f61f6cfa7446683bb4c698bfa2396/readme.md",
      "stars": 715,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:36.327Z"
    },
    {
      "slug": "nicobailon-surf-cli",
      "name": "surf-cli",
      "repo": "nicobailon/surf-cli",
      "category": "Agents & models",
      "command": "surf",
      "useCase": "The CLI for AI agents to control Chrome. Zero config, agent-agnostic, battle-tested.",
      "description": "The CLI for AI agents to control Chrome. Zero config, agent-agnostic, battle-tested.",
      "agentUse": "Invoke surf from a shell for the documented use case: The CLI for AI agents to control Chrome. Zero config, agent-agnostic, battle-tested.",
      "features": [
        "Command-line interface"
      ],
      "example": "surf go \"https://example.com\"",
      "website": "https://github.com/nicobailon/surf-cli",
      "docs": "https://github.com/nicobailon/surf-cli/blob/56faa5aec29763de0866e212e5e1fb39a9dd1d79/README.md",
      "stars": 705,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:36.768Z"
    },
    {
      "slug": "mklement0-fileicon",
      "name": "fileicon",
      "repo": "mklement0/fileicon",
      "category": "Files & documents",
      "command": "fileicon",
      "useCase": "macOS CLI for managing custom icons for files and folders",
      "description": "macOS CLI for managing custom icons for files and folders",
      "agentUse": "Invoke fileicon from a shell for the documented use case: macOS CLI for managing custom icons for files and folders",
      "features": [
        "Command-line interface"
      ],
      "example": "fileicon set foo img.png",
      "website": "https://github.com/mklement0/fileicon",
      "docs": "https://github.com/mklement0/fileicon/blob/361ef41e18fa975a396fb5a8316e78d97a0ee081/README.md",
      "stars": 552,
      "license": null,
      "checkedAt": "2026-12-06T15:39:37.182Z"
    },
    {
      "slug": "ruyadorno-ntl",
      "name": "ntl",
      "repo": "ruyadorno/ntl",
      "category": "Data & APIs",
      "command": "ntl",
      "useCase": "Node Task List: Interactive cli to list and run package.json scripts",
      "description": "Node Task List: Interactive cli to list and run package.json scripts",
      "agentUse": "Invoke ntl from a shell for the documented use case: Node Task List: Interactive cli to list and run package.json scripts",
      "features": [
        "Command-line interface"
      ],
      "example": "ntl ./my-node-project",
      "website": "https://github.com/ruyadorno/ntl",
      "docs": "https://github.com/ruyadorno/ntl/blob/7f4126c3a2f6cc77fc36c6e3a93af14122ce22df/README.md",
      "stars": 966,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:37.537Z"
    },
    {
      "slug": "dat-ecosystem-dat",
      "name": "dat",
      "repo": "dat-ecosystem/dat",
      "category": "Files & documents",
      "command": "dat",
      "useCase": ":floppy_disk: peer-to-peer sharing & live syncronization of files via command line",
      "description": ":floppy_disk: peer-to-peer sharing & live syncronization of files via command line",
      "agentUse": "Invoke dat from a shell for the documented use case: :floppy_disk: peer-to-peer sharing & live syncronization of files via command line",
      "features": [
        "Command-line interface"
      ],
      "example": "dat v13.5.0",
      "website": "https://github.com/dat-ecosystem/dat",
      "docs": "https://github.com/dat-ecosystem/dat/blob/14885d660adc01e19c84dc69f2a9ab3990b6584e/README.md",
      "stars": 8214,
      "license": "BSD-3-Clause",
      "checkedAt": "2026-12-06T15:39:38.068Z"
    },
    {
      "slug": "backblaze-b2-command-line-tool",
      "name": "B2_Command_Line_Tool",
      "repo": "Backblaze/B2_Command_Line_Tool",
      "category": "Cloud & deployment",
      "command": "b2",
      "useCase": "The command-line tool that gives easy access to all of the capabilities of B2 Cloud Storage",
      "description": "The command-line tool that gives easy access to all of the capabilities of B2 Cloud Storage",
      "agentUse": "Invoke b2 from a shell for the documented use case: The command-line tool that gives easy access to all of the capabilities of B2 Cloud Storage",
      "features": [
        "Command-line interface"
      ],
      "example": "b2 account                Account management subcommands.",
      "website": "https://github.com/Backblaze/B2_Command_Line_Tool",
      "docs": "https://github.com/Backblaze/B2_Command_Line_Tool/blob/87e3e14c1f238b46e554073ac8c8be9511089f0d/README.md",
      "stars": 642,
      "license": null,
      "checkedAt": "2026-12-06T15:39:38.271Z"
    },
    {
      "slug": "raphaelmansuy-code2prompt",
      "name": "code2prompt",
      "repo": "raphaelmansuy/code2prompt",
      "category": "Git & collaboration",
      "command": "code2prompt",
      "useCase": "Code2Prompt is a powerful command-line tool that simplifies the process of providing context to Large Language Models (LLMs) by generating a comprehensive Markdown file containing the content of your codebase. ⭐ If you find Code2Prompt useful, consider giving us a star on GitHub! It helps us reach more developers and improve the tool. ⭐ ",
      "description": "Code2Prompt is a powerful command-line tool that simplifies the process of providing context to Large Language Models (LLMs) by generating a comprehensive Markdown file containing the content of your codebase. ⭐ If you find Code2Prompt useful, consider giving us a star on GitHub! It helps us reach more developers and improve the tool. ⭐ ",
      "agentUse": "Invoke code2prompt from a shell for the documented use case: Code2Prompt is a powerful command-line tool that simplifies the process of providing context to Large Language Models (LLMs) by generating a comprehensive Markdown file containing the content of your codebase. ⭐ If you find Code2Prompt useful, consider giving us a star on GitHub! It helps us reach more developers and improve the tool. ⭐ ",
      "features": [
        "Command-line interface"
      ],
      "example": "code2prompt --path /path/to/your/script.py",
      "website": "https://github.com/raphaelmansuy/code2prompt",
      "docs": "https://github.com/raphaelmansuy/code2prompt/blob/1af498e7905b1fc5fdd9ff25156fc64548d5a608/README.md",
      "stars": 887,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:38.678Z"
    },
    {
      "slug": "parvardegr-sharing",
      "name": "sharing",
      "repo": "parvardegr/sharing",
      "category": "Files & documents",
      "command": "sharing",
      "useCase": "Sharing is a command-line tool to share directories and files from the CLI to iOS and Android devices without the need of an extra client app",
      "description": "Sharing is a command-line tool to share directories and files from the CLI to iOS and Android devices without the need of an extra client app",
      "agentUse": "Invoke sharing from a shell for the documented use case: Sharing is a command-line tool to share directories and files from the CLI to iOS and Android devices without the need of an extra client app",
      "features": [
        "Command-line interface"
      ],
      "example": "sharing /path/to/file-or-directory",
      "website": "https://github.com/parvardegr/sharing",
      "docs": "https://github.com/parvardegr/sharing/blob/e103cc3124227f42ea1e31f138560cbe7c031904/README.md",
      "stars": 1845,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:39.010Z"
    },
    {
      "slug": "etetoolkit-ete",
      "name": "ete",
      "repo": "etetoolkit/ete",
      "category": "Data & APIs",
      "command": "ete4",
      "useCase": "Python package for building, comparing, annotating, manipulating and visualising trees. It provides a comprehensive API and a collection of command line tools, including utilities to work with the NCBI taxonomy tree. ",
      "description": "Python package for building, comparing, annotating, manipulating and visualising trees. It provides a comprehensive API and a collection of command line tools, including utilities to work with the NCBI taxonomy tree. ",
      "agentUse": "Invoke ete4 from a shell for the documented use case: Python package for building, comparing, annotating, manipulating and visualising trees. It provides a comprehensive API and a collection of command line tools, including utilities to work with the NCBI taxonomy tree. ",
      "features": [
        "Command-line interface"
      ],
      "example": "ete4 explore -t my_tree.nw",
      "website": "https://github.com/etetoolkit/ete",
      "docs": "https://github.com/etetoolkit/ete/blob/9562dfb6a02795dfda3975be5025f83b8dc884b1/README.md",
      "stars": 887,
      "license": "GPL-3.0",
      "checkedAt": "2026-12-06T15:39:39.373Z"
    },
    {
      "slug": "automattic-browser-repl",
      "name": "browser-repl",
      "repo": "Automattic/browser-repl",
      "category": "Cloud & deployment",
      "command": "repl",
      "useCase": "Launch a repl on your command line to any browser in the cloud.",
      "description": "Launch a repl on your command line to any browser in the cloud.",
      "agentUse": "Invoke repl from a shell for the documented use case: Launch a repl on your command line to any browser in the cloud.",
      "features": [
        "Command-line interface"
      ],
      "example": "repl ie6",
      "website": "https://github.com/Automattic/browser-repl",
      "docs": "https://github.com/Automattic/browser-repl/blob/df580ef7dac49a8cc74a93342ce877a0f3a65535/Readme.md",
      "stars": 731,
      "license": null,
      "checkedAt": "2026-12-06T15:39:39.576Z"
    },
    {
      "slug": "efforg-apkeep",
      "name": "apkeep",
      "repo": "EFForg/apkeep",
      "category": "Files & documents",
      "command": "apkeep",
      "useCase": "A command-line tool for downloading APK files from various sources",
      "description": "A command-line tool for downloading APK files from various sources",
      "agentUse": "Invoke apkeep from a shell for the documented use case: A command-line tool for downloading APK files from various sources",
      "features": [
        "Command-line interface"
      ],
      "example": "apkeep -a com.instagram.android .",
      "website": "https://github.com/EFForg/apkeep",
      "docs": "https://github.com/EFForg/apkeep/blob/0a60a4af03444ae237fa018848623ff9cd8b6119/README.md",
      "stars": 2266,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:39.774Z"
    },
    {
      "slug": "lavie-runlike",
      "name": "runlike",
      "repo": "lavie/runlike",
      "category": "Cloud & deployment",
      "command": "runlike",
      "useCase": "Given an existing docker container, prints the command line necessary to run a copy of it.",
      "description": "Given an existing docker container, prints the command line necessary to run a copy of it.",
      "agentUse": "Invoke runlike from a shell for the documented use case: Given an existing docker container, prints the command line necessary to run a copy of it.",
      "features": [
        "Command-line interface"
      ],
      "example": "runlike YOUR-CONTAINER",
      "website": "https://github.com/lavie/runlike",
      "docs": "https://github.com/lavie/runlike/blob/91e74d35890a2ba831f9d34c9dc8b8135bb95676/README.md",
      "stars": 2959,
      "license": null,
      "checkedAt": "2026-12-06T15:39:39.974Z"
    },
    {
      "slug": "seemseam-claude-codex-bridge",
      "name": "claude_codex_bridge",
      "repo": "SeemSeam/claude_codex_bridge",
      "category": "Agents & models",
      "command": "ccb",
      "useCase": "Visible multi-agent CLI workspace for mixing Codex, Claude, Gemini, Kimi, Qwen, Cursor, Copilot, Pi, OpenCode, and other AI coding agents",
      "description": "Visible multi-agent CLI workspace for mixing Codex, Claude, Gemini, Kimi, Qwen, Cursor, Copilot, Pi, OpenCode, and other AI coding agents",
      "agentUse": "Invoke ccb from a shell for the documented use case: Visible multi-agent CLI workspace for mixing Codex, Claude, Gemini, Kimi, Qwen, Cursor, Copilot, Pi, OpenCode, and other AI coding agents",
      "features": [
        "Command-line interface"
      ],
      "example": "ccb --print-version",
      "website": "https://github.com/SeemSeam/claude_codex_bridge",
      "docs": "https://github.com/SeemSeam/claude_codex_bridge/blob/20ac0ec58c17375bab2ce3bb75fa2efcc5bd8cf6/README.md",
      "stars": 3642,
      "license": null,
      "checkedAt": "2026-12-06T15:39:40.516Z"
    },
    {
      "slug": "ismaelgv-rnr",
      "name": "rnr",
      "repo": "ismaelgv/rnr",
      "category": "Files & documents",
      "command": "rnr",
      "useCase": "A command-line tool to batch rename files and directories",
      "description": "A command-line tool to batch rename files and directories",
      "agentUse": "Invoke rnr from a shell for the documented use case: A command-line tool to batch rename files and directories",
      "features": [
        "Command-line interface"
      ],
      "example": "rnr regex -f file renamed ./file-01.txt ./one/file-02.txt ./one/file-03.txt",
      "website": "https://github.com/ismaelgv/rnr",
      "docs": "https://github.com/ismaelgv/rnr/blob/111c425a8110072e7eae08266ac57df0b6f2b664/README.md",
      "stars": 608,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:40.817Z"
    },
    {
      "slug": "run-llama-semtools",
      "name": "semtools",
      "repo": "run-llama/semtools",
      "category": "Files & documents",
      "command": "semtools",
      "useCase": "Semantic search and document parsing tools for the command line",
      "description": "Semantic search and document parsing tools for the command line",
      "agentUse": "Invoke semtools from a shell for the documented use case: Semantic search and document parsing tools for the command line",
      "features": [
        "Command-line interface"
      ],
      "example": "semtools parse my_dir/*.pdf",
      "website": "https://github.com/run-llama/semtools",
      "docs": "https://github.com/run-llama/semtools/blob/fe7f6d260fdc0128768fcfea0e8d624d6f304739/README.md",
      "stars": 1892,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:41.151Z"
    },
    {
      "slug": "fraserxu-electron-pdf",
      "name": "electron-pdf",
      "repo": "fraserxu/electron-pdf",
      "category": "Files & documents",
      "command": "electron-pdf",
      "useCase": "📄 A command line tool to generate PDF from URL, HTML or Markdown files.",
      "description": "📄 A command line tool to generate PDF from URL, HTML or Markdown files.",
      "agentUse": "Invoke electron-pdf from a shell for the documented use case: 📄 A command line tool to generate PDF from URL, HTML or Markdown files.",
      "features": [
        "Command-line interface"
      ],
      "example": "electron-pdf ...",
      "website": "https://github.com/fraserxu/electron-pdf",
      "docs": "https://github.com/fraserxu/electron-pdf/blob/77a9ad817fcd7af50473b169680cdec1cbf384f1/README.md",
      "stars": 1292,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:41.379Z"
    },
    {
      "slug": "chen-zexi-vllm-cli",
      "name": "vllm-cli",
      "repo": "Chen-zexi/vllm-cli",
      "category": "Agents & models",
      "command": "vllm-cli",
      "useCase": "A command-line interface tool for serving LLM using vLLM.",
      "description": "A command-line interface tool for serving LLM using vLLM.",
      "agentUse": "Invoke vllm-cli from a shell for the documented use case: A command-line interface tool for serving LLM using vLLM.",
      "features": [
        "Command-line interface"
      ],
      "example": "vllm-cli serve --shortcut my-gpt-server",
      "website": "https://github.com/Chen-zexi/vllm-cli",
      "docs": "https://github.com/Chen-zexi/vllm-cli/blob/36356b611f28eea6470557a43e09ace0f4a38533/README.md",
      "stars": 507,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:41.619Z"
    },
    {
      "slug": "bhouston-mycoder",
      "name": "mycoder",
      "repo": "bhouston/mycoder",
      "category": "Agents & models",
      "command": "mycoder",
      "useCase": "Simple to install, powerful command-line based AI agent system for coding.",
      "description": "Simple to install, powerful command-line based AI agent system for coding.",
      "agentUse": "Invoke mycoder from a shell for the documented use case: Simple to install, powerful command-line based AI agent system for coding.",
      "features": [
        "Command-line interface"
      ],
      "example": "mycoder -i",
      "website": "https://github.com/bhouston/mycoder",
      "docs": "https://github.com/bhouston/mycoder/blob/774e068e5daefab9c18bac898521d238dd12c794/README.md",
      "stars": 568,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:41.866Z"
    },
    {
      "slug": "timvisee-ffsend",
      "name": "ffsend",
      "repo": "timvisee/ffsend",
      "category": "Files & documents",
      "command": "ffsend",
      "useCase": ":mailbox_with_mail: Easily and securely share files from the command line. A fully featured Firefox Send client.",
      "description": ":mailbox_with_mail: Easily and securely share files from the command line. A fully featured Firefox Send client.",
      "agentUse": "Invoke ffsend from a shell for the documented use case: :mailbox_with_mail: Easily and securely share files from the command line. A fully featured Firefox Send client.",
      "features": [
        "Command-line interface"
      ],
      "example": "ffsend upload my-file.txt",
      "website": "https://github.com/timvisee/ffsend",
      "docs": "https://github.com/timvisee/ffsend/blob/85aae2f3e83a6c956c1ee7e22b416650e1c04db2/README.md",
      "stars": 7431,
      "license": "GPL-3.0",
      "checkedAt": "2026-12-06T15:39:42.238Z"
    },
    {
      "slug": "chenhg5-cc-connect",
      "name": "cc-connect",
      "repo": "chenhg5/cc-connect",
      "category": "Productivity & communication",
      "command": "cc-connect",
      "useCase": "Bridge local AI coding agents (Claude Code, Cursor, Gemini CLI, Codex) to messaging platforms (Feishu/Lark, DingTalk, Slack, Telegram, Discord, LINE, WeChat Work). Chat with your AI dev assistant from anywhere — no public IP required for most platforms.",
      "description": "Bridge local AI coding agents (Claude Code, Cursor, Gemini CLI, Codex) to messaging platforms (Feishu/Lark, DingTalk, Slack, Telegram, Discord, LINE, WeChat Work). Chat with your AI dev assistant from anywhere — no public IP required for most platforms.",
      "agentUse": "Invoke cc-connect from a shell for the documented use case: Bridge local AI coding agents (Claude Code, Cursor, Gemini CLI, Codex) to messaging platforms (Feishu/Lark, DingTalk, Slack, Telegram, Discord, LINE, WeChat Work). Chat with your AI dev assistant from anywhere — no public IP required for most platforms.",
      "features": [
        "Command-line interface"
      ],
      "example": "cc-connect doctor user-isolation",
      "website": "https://github.com/chenhg5/cc-connect",
      "docs": "https://github.com/chenhg5/cc-connect/blob/757b4df059d537eacb84dd0c955b5e7ede205420/README.md",
      "stars": 16589,
      "license": null,
      "checkedAt": "2026-12-06T15:39:42.808Z"
    },
    {
      "slug": "pchalasani-claude-code-tools",
      "name": "claude-code-tools",
      "repo": "pchalasani/claude-code-tools",
      "category": "Productivity & communication",
      "command": "aichat",
      "useCase": "Practical productivity tools for Claude Code, Codex-CLI, and similar CLI coding agents.",
      "description": "Practical productivity tools for Claude Code, Codex-CLI, and similar CLI coding agents.",
      "agentUse": "Invoke aichat from a shell for the documented use case: Practical productivity tools for Claude Code, Codex-CLI, and similar CLI coding agents.",
      "features": [
        "Command-line interface"
      ],
      "example": "aichat search \"authentication bug fix\"",
      "website": "https://github.com/pchalasani/claude-code-tools",
      "docs": "https://github.com/pchalasani/claude-code-tools/blob/ee0f3099c05c50141feff2559193c0af1fb81ec7/plugins/aichat/README.md",
      "stars": 2044,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:43.212Z"
    },
    {
      "slug": "bgreenwell-xleak",
      "name": "xleak",
      "repo": "bgreenwell/xleak",
      "category": "Data & APIs",
      "command": "xleak",
      "useCase": "A fast terminal Excel viewer with an interactive TUI. Features full-text search, formula display, lazy loading for large files, clipboard support, and export to CSV/JSON. Built with Rust and ratatui.",
      "description": "A fast terminal Excel viewer with an interactive TUI. Features full-text search, formula display, lazy loading for large files, clipboard support, and export to CSV/JSON. Built with Rust and ratatui.",
      "agentUse": "Invoke xleak from a shell for the documented use case: A fast terminal Excel viewer with an interactive TUI. Features full-text search, formula display, lazy loading for large files, clipboard support, and export to CSV/JSON. Built with Rust and ratatui.",
      "features": [
        "Command-line interface"
      ],
      "example": "xleak quarterly-report.xlsx -i",
      "website": "https://github.com/bgreenwell/xleak",
      "docs": "https://github.com/bgreenwell/xleak/blob/ef6560c8e16815e2e74acf3973c0a5958a2c6523/README.md",
      "stars": 1527,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:43.664Z"
    },
    {
      "slug": "afar1-fieldtheory-cli",
      "name": "fieldtheory-cli",
      "repo": "afar1/fieldtheory-cli",
      "category": "Agents & models",
      "command": "ft",
      "useCase": "Field Theory CLI for bookmarks, Library, commands, and agent workflows",
      "description": "Field Theory CLI for bookmarks, Library, commands, and agent workflows",
      "agentUse": "Invoke ft from a shell for the documented use case: Field Theory CLI for bookmarks, Library, commands, and agent workflows",
      "features": [
        "Command-line interface"
      ],
      "example": "ft sync",
      "website": "https://github.com/afar1/fieldtheory-cli",
      "docs": "https://github.com/afar1/fieldtheory-cli/blob/542c1167c127a788940731a2ef60493f0f522533/README.md",
      "stars": 2064,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:43.948Z"
    },
    {
      "slug": "rbardini-resumed",
      "name": "resumed",
      "repo": "rbardini/resumed",
      "category": "Data & APIs",
      "command": "resumed",
      "useCase": "👔 Lightweight JSON Resume builder, no-frills alternative to resume-cli",
      "description": "👔 Lightweight JSON Resume builder, no-frills alternative to resume-cli",
      "agentUse": "Invoke resumed from a shell for the documented use case: 👔 Lightweight JSON Resume builder, no-frills alternative to resume-cli",
      "features": [
        "Command-line interface"
      ],
      "example": "resumed render --help",
      "website": "https://github.com/rbardini/resumed",
      "docs": "https://github.com/rbardini/resumed/blob/18d31f04c52f02dd9518b5cf743b4f84e6d75075/README.md",
      "stars": 552,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:44.194Z"
    },
    {
      "slug": "danburzo-percollate",
      "name": "percollate",
      "repo": "danburzo/percollate",
      "category": "Files & documents",
      "command": "percollate",
      "useCase": "A command-line tool to turn web pages into readable PDF, EPUB, HTML, or Markdown docs.",
      "description": "A command-line tool to turn web pages into readable PDF, EPUB, HTML, or Markdown docs.",
      "agentUse": "Invoke percollate from a shell for the documented use case: A command-line tool to turn web pages into readable PDF, EPUB, HTML, or Markdown docs.",
      "features": [
        "Command-line interface"
      ],
      "example": "percollate pdf https://example.com -o my-example.pdf",
      "website": "https://github.com/danburzo/percollate",
      "docs": "https://github.com/danburzo/percollate/blob/09932540ae6df6178591a2e5531e1df70ff31c33/README.md",
      "stars": 4701,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:44.649Z"
    },
    {
      "slug": "pathintegral-institute-mcpm-sh",
      "name": "mcpm.sh",
      "repo": "pathintegral-institute/mcpm.sh",
      "category": "Packages & environments",
      "command": "mcpm",
      "useCase": "CLI MCP package manager & registry for all platforms and all clients. Search & configure MCP servers. Advanced Router & Profile features.",
      "description": "CLI MCP package manager & registry for all platforms and all clients. Search & configure MCP servers. Advanced Router & Profile features.",
      "agentUse": "Invoke mcpm from a shell for the documented use case: CLI MCP package manager & registry for all platforms and all clients. Search & configure MCP servers. Advanced Router & Profile features.",
      "features": [
        "Command-line interface"
      ],
      "example": "mcpm ls",
      "website": "https://github.com/pathintegral-institute/mcpm.sh",
      "docs": "https://github.com/pathintegral-institute/mcpm.sh/blob/6a92e54c748766973add4b8c153fcc85738d2d89/README.md",
      "stars": 1029,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:45.084Z"
    },
    {
      "slug": "vstorm-co-pydantic-deepagents",
      "name": "pydantic-deepagents",
      "repo": "vstorm-co/pydantic-deepagents",
      "category": "Agents & models",
      "command": "pydantic-deep",
      "useCase": "Open-source, self-hosted Claude Code - a terminal AI assistant and the Python framework behind it. Tool-calling, sandboxed execution, multi-agent teams, skills, checkpoints, unlimited context - on Pydantic AI, any model.",
      "description": "Open-source, self-hosted Claude Code - a terminal AI assistant and the Python framework behind it. Tool-calling, sandboxed execution, multi-agent teams, skills, checkpoints, unlimited context - on Pydantic AI, any model.",
      "agentUse": "Invoke pydantic-deep from a shell for the documented use case: Open-source, self-hosted Claude Code - a terminal AI assistant and the Python framework behind it. Tool-calling, sandboxed execution, multi-agent teams, skills, checkpoints, unlimited context - on Pydantic AI, any model.",
      "features": [
        "Command-line interface"
      ],
      "example": "pydantic-deep tui --model openrouter:anthropic/claude-opus-4-6",
      "website": "https://github.com/vstorm-co/pydantic-deepagents",
      "docs": "https://github.com/vstorm-co/pydantic-deepagents/blob/32b57ba6df24c744537b9b9080394ead6fc02c10/README.md",
      "stars": 1132,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:45.440Z"
    },
    {
      "slug": "zhengqbbb-cz-git",
      "name": "cz-git",
      "repo": "Zhengqbbb/cz-git",
      "category": "Git & collaboration",
      "command": "czg",
      "useCase": "cz-git | czg  🛠️ DX first and more engineered, lightweight, customizable, standard output format Commitizen adapter and CLI",
      "description": "cz-git | czg  🛠️ DX first and more engineered, lightweight, customizable, standard output format Commitizen adapter and CLI",
      "agentUse": "Invoke czg from a shell for the documented use case: cz-git | czg  🛠️ DX first and more engineered, lightweight, customizable, standard output format Commitizen adapter and CLI",
      "features": [
        "Command-line interface"
      ],
      "example": "czg - Interactive Commitizen CLI that generate standardized git commit message",
      "website": "https://github.com/Zhengqbbb/cz-git",
      "docs": "https://github.com/Zhengqbbb/cz-git/blob/da546923ce5b5ae19c0456c40d3ac708ea60d193/packages/cli/README.md",
      "stars": 1546,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:45.692Z"
    },
    {
      "slug": "trentm-json",
      "name": "json",
      "repo": "trentm/json",
      "category": "Data & APIs",
      "command": "json",
      "useCase": "A \"json\" command for massaging JSON on your Unix command line.",
      "description": "A \"json\" command for massaging JSON on your Unix command line.",
      "agentUse": "Invoke json from a shell for the documented use case: A \"json\" command for massaging JSON on your Unix command line.",
      "features": [
        "Command-line interface"
      ],
      "example": "json -ga",
      "website": "https://github.com/trentm/json",
      "docs": "https://github.com/trentm/json/blob/a8baa02b5d6fc5f0c16521372ee89674a4706d82/README.md",
      "stars": 1562,
      "license": null,
      "checkedAt": "2026-12-06T15:39:46.064Z"
    },
    {
      "slug": "abhixdd-ghgrab",
      "name": "ghgrab",
      "repo": "abhixdd/ghgrab",
      "category": "Git & collaboration",
      "command": "ghgrab",
      "useCase": "A simple, pretty terminal tool that lets you browse and download files from GitHub, GitLab, Codeberg, Gitea, and Forgejo without leaving your CLI.",
      "description": "A simple, pretty terminal tool that lets you browse and download files from GitHub, GitLab, Codeberg, Gitea, and Forgejo without leaving your CLI.",
      "agentUse": "Invoke ghgrab from a shell for the documented use case: A simple, pretty terminal tool that lets you browse and download files from GitHub, GitLab, Codeberg, Gitea, and Forgejo without leaving your CLI.",
      "features": [
        "Command-line interface"
      ],
      "example": "ghgrab https://github.com/rust-lang/rust",
      "website": "https://github.com/abhixdd/ghgrab",
      "docs": "https://github.com/abhixdd/ghgrab/blob/bd8b4337025d79cd3220768fdde79d1132edf4c0/README.md",
      "stars": 1641,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:46.489Z"
    },
    {
      "slug": "bgreenwell-doxx",
      "name": "doxx",
      "repo": "bgreenwell/doxx",
      "category": "Files & documents",
      "command": "doxx",
      "useCase": "Expose the contents of .docx files without leaving your terminal. Fast, safe, and smart — no Office required!",
      "description": "Expose the contents of .docx files without leaving your terminal. Fast, safe, and smart — no Office required!",
      "agentUse": "Invoke doxx from a shell for the documented use case: Expose the contents of .docx files without leaving your terminal. Fast, safe, and smart — no Office required!",
      "features": [
        "Command-line interface"
      ],
      "example": "doxx report.docx",
      "website": "https://github.com/bgreenwell/doxx",
      "docs": "https://github.com/bgreenwell/doxx/blob/062819a10f423f2b2ce52be6d264e9069b1b9a40/README.md",
      "stars": 3798,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:46.799Z"
    },
    {
      "slug": "jakepartusch-serverlessui",
      "name": "serverlessui",
      "repo": "JakePartusch/serverlessui",
      "category": "Cloud & deployment",
      "command": "sui",
      "useCase": "A command-line utility for deploying serverless applications to AWS. Complete with custom domains, deploy previews, TypeScript support, and more.",
      "description": "A command-line utility for deploying serverless applications to AWS. Complete with custom domains, deploy previews, TypeScript support, and more.",
      "agentUse": "Invoke sui from a shell for the documented use case: A command-line utility for deploying serverless applications to AWS. Complete with custom domains, deploy previews, TypeScript support, and more.",
      "features": [
        "Command-line interface"
      ],
      "example": "sui deploy --dir=\"dist\"",
      "website": "https://github.com/JakePartusch/serverlessui",
      "docs": "https://github.com/JakePartusch/serverlessui/blob/c28e57a72e4428af50dc42997f47a90f5f0dffb7/README.md",
      "stars": 551,
      "license": null,
      "checkedAt": "2026-12-06T15:39:47.017Z"
    },
    {
      "slug": "jeremyfa-yaml-js",
      "name": "yaml.js",
      "repo": "jeremyfa/yaml.js",
      "category": "Data & APIs",
      "command": "yaml2json",
      "useCase": "Standalone JavaScript YAML 1.2 Parser & Encoder. Works under node.js and all major browsers. Also brings command line YAML/JSON conversion tools.",
      "description": "Standalone JavaScript YAML 1.2 Parser & Encoder. Works under node.js and all major browsers. Also brings command line YAML/JSON conversion tools.",
      "agentUse": "Invoke yaml2json from a shell for the documented use case: Standalone JavaScript YAML 1.2 Parser & Encoder. Works under node.js and all major browsers. Also brings command line YAML/JSON conversion tools.",
      "features": [
        "Command-line interface"
      ],
      "example": "yaml2json myfile.yml",
      "website": "https://github.com/jeremyfa/yaml.js",
      "docs": "https://github.com/jeremyfa/yaml.js/blob/efe8ce18704ae43383e4177aa7de1a2619bd4e67/README.md",
      "stars": 880,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:47.346Z"
    },
    {
      "slug": "kerma-defaultbrowser",
      "name": "defaultbrowser",
      "repo": "kerma/defaultbrowser",
      "category": "Data & APIs",
      "command": "defaultbrowser",
      "useCase": "Command line tool for getting and setting a default browser (HTTP handler) in macOS",
      "description": "Command line tool for getting and setting a default browser (HTTP handler) in macOS",
      "agentUse": "Invoke defaultbrowser from a shell for the documented use case: Command line tool for getting and setting a default browser (HTTP handler) in macOS",
      "features": [
        "Command-line interface"
      ],
      "example": "defaultbrowser chrome",
      "website": "https://github.com/kerma/defaultbrowser",
      "docs": "https://github.com/kerma/defaultbrowser/blob/ad812c4e678a1e1f04cc44b8ab6d1ed5b8733359/README.md",
      "stars": 365,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:47.654Z"
    },
    {
      "slug": "vshulcz-deja-vu",
      "name": "deja-vu",
      "repo": "vshulcz/deja-vu",
      "category": "Agents & models",
      "command": "deja",
      "useCase": "One memory shared by Claude Code, Codex, Cursor, Copilot CLI, OpenClaw and 20 more coding agents, built from the session history already on disk. A fix found in one agent comes back in any of them, including months of sessions from before you installed it. No LLM, no embeddings, one local Go binary.",
      "description": "One memory shared by Claude Code, Codex, Cursor, Copilot CLI, OpenClaw and 20 more coding agents, built from the session history already on disk. A fix found in one agent comes back in any of them, including months of sessions from before you installed it. No LLM, no embeddings, one local Go binary.",
      "agentUse": "Invoke deja from a shell for the documented use case: One memory shared by Claude Code, Codex, Cursor, Copilot CLI, OpenClaw and 20 more coding agents, built from the session history already on disk. A fix found in one agent comes back in any of them, including months of sessions from before you installed it. No LLM, no embeddings, one local Go binary.",
      "features": [
        "Command-line interface"
      ],
      "example": "deja embed",
      "website": "https://github.com/vshulcz/deja-vu",
      "docs": "https://github.com/vshulcz/deja-vu/blob/20d163819ff2f3cde395c94ace23438c961b57b7/README.md",
      "stars": 1747,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:48.290Z"
    },
    {
      "slug": "jnsahaj-lumen",
      "name": "lumen",
      "repo": "jnsahaj/lumen",
      "category": "Git & collaboration",
      "command": "lumen",
      "useCase": "Beautiful git diff viewer, generate commits with AI, get summary of changes, all from the CLI",
      "description": "Beautiful git diff viewer, generate commits with AI, get summary of changes, all from the CLI",
      "agentUse": "Invoke lumen from a shell for the documented use case: Beautiful git diff viewer, generate commits with AI, get summary of changes, all from the CLI",
      "features": [
        "Command-line interface"
      ],
      "example": "lumen diff",
      "website": "https://github.com/jnsahaj/lumen",
      "docs": "https://github.com/jnsahaj/lumen/blob/f60038908c66ef25be09d52c76334570fcfb67d0/README.md",
      "stars": 2933,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:48.770Z"
    },
    {
      "slug": "paulilaaso-lue",
      "name": "lue",
      "repo": "paulilaaso/lue",
      "category": "Files & documents",
      "command": "lue",
      "useCase": "Terminal eBook Reader with Audiobook-Quality Text-to-Speech — Supports EPUB, PDF, DOCX, HTML, RTF, TXT, and MD.",
      "description": "Terminal eBook Reader with Audiobook-Quality Text-to-Speech — Supports EPUB, PDF, DOCX, HTML, RTF, TXT, and MD.",
      "agentUse": "Invoke lue from a shell for the documented use case: Terminal eBook Reader with Audiobook-Quality Text-to-Speech — Supports EPUB, PDF, DOCX, HTML, RTF, TXT, and MD.",
      "features": [
        "Command-line interface"
      ],
      "example": "lue --guide",
      "website": "https://github.com/paulilaaso/lue",
      "docs": "https://github.com/paulilaaso/lue/blob/e7948addadf3e089b97b460e6262074ce8597bf3/README.md",
      "stars": 826,
      "license": "GPL-3.0",
      "checkedAt": "2026-12-06T15:39:49.354Z"
    },
    {
      "slug": "amir20-dtop",
      "name": "dtop",
      "repo": "amir20/dtop",
      "category": "Cloud & deployment",
      "command": "dtop",
      "useCase": "Terminal dashboard for Docker monitoring across multiple hosts with Dozzle integration.",
      "description": "Terminal dashboard for Docker monitoring across multiple hosts with Dozzle integration.",
      "agentUse": "Invoke dtop from a shell for the documented use case: Terminal dashboard for Docker monitoring across multiple hosts with Dozzle integration.",
      "features": [
        "Command-line interface"
      ],
      "example": "dtop --icons nerd",
      "website": "https://github.com/amir20/dtop",
      "docs": "https://github.com/amir20/dtop/blob/1861b18996cdc4daaacb835d097ece8c3456b5cb/README.md",
      "stars": 1512,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:49.604Z"
    },
    {
      "slug": "massgen-massgen",
      "name": "MassGen",
      "repo": "massgen/MassGen",
      "category": "Agents & models",
      "command": "massgen",
      "useCase": "🚀 MassGen is an open-source multi-agent scaling system that runs in your terminal, autonomously orchestrating frontier models and agents to collaborate, reason, and produce high-quality results. | Join us on Discord: discord.massgen.ai",
      "description": "🚀 MassGen is an open-source multi-agent scaling system that runs in your terminal, autonomously orchestrating frontier models and agents to collaborate, reason, and produce high-quality results. | Join us on Discord: discord.massgen.ai",
      "agentUse": "Invoke massgen from a shell for the documented use case: 🚀 MassGen is an open-source multi-agent scaling system that runs in your terminal, autonomously orchestrating frontier models and agents to collaborate, reason, and produce high-quality results. | Join us on Discord: discord.massgen.ai",
      "features": [
        "Command-line interface"
      ],
      "example": "massgen --display rich \"Your question\"",
      "website": "https://github.com/massgen/MassGen",
      "docs": "https://github.com/massgen/MassGen/blob/007bd8579298d7dc3ff2a43c378e27a284902f22/README.md",
      "stars": 1162,
      "license": null,
      "checkedAt": "2026-12-06T15:39:49.964Z"
    },
    {
      "slug": "elio-fm-elio",
      "name": "elio",
      "repo": "elio-fm/elio",
      "category": "Files & documents",
      "command": "elio",
      "useCase": "Snappy, batteries-included terminal file manager with rich previews, inline images, bulk actions, and trash support",
      "description": "Snappy, batteries-included terminal file manager with rich previews, inline images, bulk actions, and trash support",
      "agentUse": "Invoke elio from a shell for the documented use case: Snappy, batteries-included terminal file manager with rich previews, inline images, bulk actions, and trash support",
      "features": [
        "Command-line interface"
      ],
      "example": "elio shell install",
      "website": "https://github.com/elio-fm/elio",
      "docs": "https://github.com/elio-fm/elio/blob/ff9e89b5ca2bbe1de40d76b7f2e819565cb21181/README.md",
      "stars": 932,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:50.359Z"
    },
    {
      "slug": "sheeki03-tirith",
      "name": "tirith",
      "repo": "sheeki03/tirith",
      "category": "Security & secrets",
      "command": "tirith",
      "useCase": "Terminal security for developers and AI agents. Intercepts homograph URLs, pipe-to-shell, ANSI injection, obfuscated payloads, data exfiltration, and malicious AI skills/configs before they execute.",
      "description": "Terminal security for developers and AI agents. Intercepts homograph URLs, pipe-to-shell, ANSI injection, obfuscated payloads, data exfiltration, and malicious AI skills/configs before they execute.",
      "agentUse": "Invoke tirith from a shell for the documented use case: Terminal security for developers and AI agents. Intercepts homograph URLs, pipe-to-shell, ANSI injection, obfuscated payloads, data exfiltration, and malicious AI skills/configs before they execute.",
      "features": [
        "Command-line interface"
      ],
      "example": "tirith scan evil_skill.py",
      "website": "https://github.com/sheeki03/tirith",
      "docs": "https://github.com/sheeki03/tirith/blob/9bfc275ee6296a32881ca41df924060335b7c8e6/README.md",
      "stars": 2790,
      "license": "AGPL-3.0",
      "checkedAt": "2026-12-06T15:39:51.122Z"
    },
    {
      "slug": "fujibee-agmsg",
      "name": "agmsg",
      "repo": "fujibee/agmsg",
      "category": "Productivity & communication",
      "command": "agmsg",
      "useCase": "Cross-vendor messaging for CLI AI coding agents — let Claude Code, Codex, Gemini & Copilot talk to each other in one team. Bash + SQLite, no daemon, no framework.",
      "description": "Cross-vendor messaging for CLI AI coding agents — let Claude Code, Codex, Gemini & Copilot talk to each other in one team. Bash + SQLite, no daemon, no framework.",
      "agentUse": "Invoke agmsg from a shell for the documented use case: Cross-vendor messaging for CLI AI coding agents — let Claude Code, Codex, Gemini & Copilot talk to each other in one team. Bash + SQLite, no daemon, no framework.",
      "features": [
        "Command-line interface"
      ],
      "example": "agmsg plugin trust",
      "website": "https://github.com/fujibee/agmsg",
      "docs": "https://github.com/fujibee/agmsg/blob/a9866620043136a133b9c9ebb0570ce05a035413/README.md",
      "stars": 1615,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:51.561Z"
    },
    {
      "slug": "taverntesting-tavern",
      "name": "tavern",
      "repo": "taverntesting/tavern",
      "category": "Data & APIs",
      "command": "tavern-ci",
      "useCase": "A command-line tool and Python library and Pytest plugin for automated testing of RESTful APIs, with a simple, concise and flexible YAML-based syntax",
      "description": "A command-line tool and Python library and Pytest plugin for automated testing of RESTful APIs, with a simple, concise and flexible YAML-based syntax",
      "agentUse": "Invoke tavern-ci from a shell for the documented use case: A command-line tool and Python library and Pytest plugin for automated testing of RESTful APIs, with a simple, concise and flexible YAML-based syntax",
      "features": [
        "Command-line interface"
      ],
      "example": "tavern-ci --stdout test_minimal.tavern.yaml",
      "website": "https://github.com/taverntesting/tavern",
      "docs": "https://github.com/taverntesting/tavern/blob/b9c6d89c466e1d8065d6ed6f01a9cd3960d9aa68/README.md",
      "stars": 1167,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:52.029Z"
    },
    {
      "slug": "ezyang-ghstack",
      "name": "ghstack",
      "repo": "ezyang/ghstack",
      "category": "Git & collaboration",
      "command": "ghstack",
      "useCase": "Submit stacked diffs to GitHub on the command line",
      "description": "Submit stacked diffs to GitHub on the command line",
      "agentUse": "Invoke ghstack from a shell for the documented use case: Submit stacked diffs to GitHub on the command line",
      "features": [
        "Command-line interface"
      ],
      "example": "ghstack -m MESSAGE",
      "website": "https://github.com/ezyang/ghstack",
      "docs": "https://github.com/ezyang/ghstack/blob/f6e21c56531026a58024cf32eadcbc5c06d1c006/README.md",
      "stars": 1019,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:52.254Z"
    },
    {
      "slug": "cranot-roam-code",
      "name": "roam-code",
      "repo": "Cranot/roam-code",
      "category": "Data & APIs",
      "command": "roam",
      "useCase": "Local codebase intelligence CLI + MCP server for AI coding agents: SQLite code graph, 28 languages, 287 commands, 246 MCP tools, change-safety gates, audit evidence, zero API keys.",
      "description": "Local codebase intelligence CLI + MCP server for AI coding agents: SQLite code graph, 28 languages, 287 commands, 246 MCP tools, change-safety gates, audit evidence, zero API keys.",
      "agentUse": "Invoke roam from a shell for the documented use case: Local codebase intelligence CLI + MCP server for AI coding agents: SQLite code graph, 28 languages, 287 commands, 246 MCP tools, change-safety gates, audit evidence, zero API keys.",
      "features": [
        "Command-line interface"
      ],
      "example": "roam init",
      "website": "https://github.com/Cranot/roam-code",
      "docs": "https://github.com/Cranot/roam-code/blob/09cdcb6f19ce5fab1a947d1b32e42d1dfbb5395b/README.md",
      "stars": 517,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:39:52.707Z"
    },
    {
      "slug": "ozeranskii-httptap",
      "name": "httptap",
      "repo": "ozeranskii/httptap",
      "category": "Data & APIs",
      "command": "httptap",
      "useCase": "Rich-powered CLI that breaks each HTTP request into DNS, connect, TLS, wait, and transfer phases with waterfall timelines, compact summaries, or metrics-only output.",
      "description": "Rich-powered CLI that breaks each HTTP request into DNS, connect, TLS, wait, and transfer phases with waterfall timelines, compact summaries, or metrics-only output.",
      "agentUse": "Invoke httptap from a shell for the documented use case: Rich-powered CLI that breaks each HTTP request into DNS, connect, TLS, wait, and transfer phases with waterfall timelines, compact summaries, or metrics-only output.",
      "features": [
        "Command-line interface"
      ],
      "example": "httptap https://httpbin.io/get",
      "website": "https://github.com/ozeranskii/httptap",
      "docs": "https://github.com/ozeranskii/httptap/blob/afd0ce726d3cf190fd90c4b58d01885ca94ad5a9/README.md",
      "stars": 853,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:39:52.985Z"
    },
    {
      "slug": "grafana-gcx",
      "name": "gcx",
      "repo": "grafana/gcx",
      "category": "Cloud & deployment",
      "command": "gcx",
      "useCase": "A CLI for managing Grafana and Grafana Cloud resources. Optimized for agentic usage.",
      "description": "A CLI for managing Grafana and Grafana Cloud resources. Optimized for agentic usage.",
      "agentUse": "Invoke gcx from a shell for the documented use case: A CLI for managing Grafana and Grafana Cloud resources. Optimized for agentic usage.",
      "features": [
        "Command-line interface"
      ],
      "example": "gcx metrics query -d grafanacloud-usage 'grafanacloud_org_metrics_billable_series'  --since 24h  --step 1h",
      "website": "https://github.com/grafana/gcx",
      "docs": "https://github.com/grafana/gcx/blob/5e10fc84a699a1c17518203c5665f71d2fe8c6a7/README.md",
      "stars": 856,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:39:53.441Z"
    },
    {
      "slug": "skardyy-mcat",
      "name": "mcat",
      "repo": "Skardyy/mcat",
      "category": "Files & documents",
      "command": "mcat",
      "useCase": "Terminal image, video, PDF, and Markdown viewer",
      "description": "Terminal image, video, PDF, and Markdown viewer",
      "agentUse": "Invoke mcat from a shell for the documented use case: Terminal image, video, PDF, and Markdown viewer",
      "features": [
        "Command-line interface"
      ],
      "example": "mcat file.docx file.pdf -o inline",
      "website": "https://github.com/Skardyy/mcat",
      "docs": "https://github.com/Skardyy/mcat/blob/3cdf3e50a71e4cafcb04a7e7538355bf4304a276/README.md",
      "stars": 1488,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:53.962Z"
    },
    {
      "slug": "unhappychoice-gitlogue",
      "name": "gitlogue",
      "repo": "unhappychoice/gitlogue",
      "category": "Git & collaboration",
      "command": "gitlogue",
      "useCase": "A cinematic Git commit replay tool for the terminal, turning your Git history into a living, animated story.",
      "description": "A cinematic Git commit replay tool for the terminal, turning your Git history into a living, animated story.",
      "agentUse": "Invoke gitlogue from a shell for the documented use case: A cinematic Git commit replay tool for the terminal, turning your Git history into a living, animated story.",
      "features": [
        "Command-line interface"
      ],
      "example": "gitlogue --commit abc123",
      "website": "https://github.com/unhappychoice/gitlogue",
      "docs": "https://github.com/unhappychoice/gitlogue/blob/db2df596e2dd83b219c3378920460896f30cdb15/README.md",
      "stars": 5302,
      "license": "ISC",
      "checkedAt": "2026-12-06T15:39:54.203Z"
    },
    {
      "slug": "ivanmurzak-unity-mcp",
      "name": "Unity-MCP",
      "repo": "IvanMurzak/Unity-MCP",
      "category": "Testing & quality",
      "command": "unity-mcp-cli",
      "useCase": "AI Skills, MCP Tools, and CLI for Unity Engine. Full AI develop and test loop. Use cli for quick setup. Efficient token usage, advanced tools. Any C# method may be turned into a tool by a single line. Works with Claude Code, Gemini, Copilot, Cursor and any other absolutely for free.",
      "description": "AI Skills, MCP Tools, and CLI for Unity Engine. Full AI develop and test loop. Use cli for quick setup. Efficient token usage, advanced tools. Any C# method may be turned into a tool by a single line. Works with Claude Code, Gemini, Copilot, Cursor and any other absolutely for free.",
      "agentUse": "Invoke unity-mcp-cli from a shell for the documented use case: AI Skills, MCP Tools, and CLI for Unity Engine. Full AI develop and test loop. Use cli for quick setup. Efficient token usage, advanced tools. Any C# method may be turned into a tool by a single line. Works with Claude Code, Gemini, Copilot, Cursor and any other absolutely for free.",
      "features": [
        "Command-line interface"
      ],
      "example": "unity-mcp-cli install-plugin ./MyUnityProject",
      "website": "https://github.com/IvanMurzak/Unity-MCP",
      "docs": "https://github.com/IvanMurzak/Unity-MCP/blob/39a4bb329285523428813cc0a1e79eb8945f6f1f/README.md",
      "stars": 4797,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:39:54.582Z"
    },
    {
      "slug": "gitguardian-ggshield",
      "name": "ggshield",
      "repo": "GitGuardian/ggshield",
      "category": "Git & collaboration",
      "command": "ggshield",
      "useCase": "Detect and validate 500+ types of hardcoded secrets with advanced checks. Use it as a pre-commit hook, GitHub Action, or CLI for proactive secret detection and security.",
      "description": "Detect and validate 500+ types of hardcoded secrets with advanced checks. Use it as a pre-commit hook, GitHub Action, or CLI for proactive secret detection and security.",
      "agentUse": "Invoke ggshield from a shell for the documented use case: Detect and validate 500+ types of hardcoded secrets with advanced checks. Use it as a pre-commit hook, GitHub Action, or CLI for proactive secret detection and security.",
      "features": [
        "Command-line interface"
      ],
      "example": "ggshield --config-path path/to/.gitguardian.yaml config migrate",
      "website": "https://github.com/GitGuardian/ggshield",
      "docs": "https://github.com/GitGuardian/ggshield/blob/6f310346304be713f9afa49529f42918d10846c7/README.md",
      "stars": 2028,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:54.843Z"
    },
    {
      "slug": "gitui-org-gitui",
      "name": "gitui",
      "repo": "gitui-org/gitui",
      "category": "Git & collaboration",
      "command": "gitui",
      "useCase": "Blazing 💥 fast terminal-ui for git written in rust 🦀",
      "description": "Blazing 💥 fast terminal-ui for git written in rust 🦀",
      "agentUse": "Invoke gitui from a shell for the documented use case: Blazing 💥 fast terminal-ui for git written in rust 🦀",
      "features": [
        "Command-line interface"
      ],
      "example": "gitui -l",
      "website": "https://github.com/gitui-org/gitui",
      "docs": "https://github.com/gitui-org/gitui/blob/2fa693cb6ed431b21ebc300dd02e83c2476699ce/README.md",
      "stars": 22704,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:55.197Z"
    },
    {
      "slug": "tconbeer-harlequin",
      "name": "harlequin",
      "repo": "tconbeer/harlequin",
      "category": "Data & APIs",
      "command": "harlequin",
      "useCase": "The SQL IDE for Your Terminal.",
      "description": "The SQL IDE for Your Terminal.",
      "agentUse": "Invoke harlequin from a shell for the documented use case: The SQL IDE for Your Terminal.",
      "features": [
        "Command-line interface"
      ],
      "example": "harlequin \"path/to/duck.db\" \"another_duck.db\"",
      "website": "https://github.com/tconbeer/harlequin",
      "docs": "https://github.com/tconbeer/harlequin/blob/590e16aaada1accfef7fa1e2fbf9f41c130ad4ab/README.md",
      "stars": 6556,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:55.464Z"
    },
    {
      "slug": "derailed-k9s",
      "name": "k9s",
      "repo": "derailed/k9s",
      "category": "Cloud & deployment",
      "command": "k9s",
      "useCase": "🐶 Kubernetes CLI To Manage Your Clusters In Style!",
      "description": "🐶 Kubernetes CLI To Manage Your Clusters In Style!",
      "agentUse": "Invoke k9s from a shell for the documented use case: 🐶 Kubernetes CLI To Manage Your Clusters In Style!",
      "features": [
        "Command-line interface"
      ],
      "example": "k9s info",
      "website": "https://github.com/derailed/k9s",
      "docs": "https://github.com/derailed/k9s/blob/bb55b2ab513c5bdae3028c66ec9a01b523aeb08e/README.md",
      "stars": 35216,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:39:55.825Z"
    },
    {
      "slug": "kenn-io-kata",
      "name": "kata",
      "repo": "kenn-io/kata",
      "category": "Agents & models",
      "command": "kata",
      "useCase": "Local-first issue tracking for AI-assisted software work, with an agent-friendly CLI and human-facing TUI",
      "description": "Local-first issue tracking for AI-assisted software work, with an agent-friendly CLI and human-facing TUI",
      "agentUse": "Invoke kata from a shell for the documented use case: Local-first issue tracking for AI-assisted software work, with an agent-friendly CLI and human-facing TUI",
      "features": [
        "Command-line interface"
      ],
      "example": "kata quickstart --format contract",
      "website": "https://github.com/kenn-io/kata",
      "docs": "https://github.com/kenn-io/kata/blob/ee97ebab58bea84cee0063092569b9968da88bac/README.md",
      "stars": 550,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:56.322Z"
    },
    {
      "slug": "keeper-security-commander",
      "name": "Commander",
      "repo": "Keeper-Security/Commander",
      "category": "Security & secrets",
      "command": "keeper",
      "useCase": "Keeper Commander is a python-based CLI and SDK interface to the Keeper Security platform. Provides administrative controls, reporting, import/export and vault management.",
      "description": "Keeper Commander is a python-based CLI and SDK interface to the Keeper Security platform. Provides administrative controls, reporting, import/export and vault management.",
      "agentUse": "Invoke keeper from a shell for the documented use case: Keeper Commander is a python-based CLI and SDK interface to the Keeper Security platform. Provides administrative controls, reporting, import/export and vault management.",
      "features": [
        "Command-line interface"
      ],
      "example": "keeper shell",
      "website": "https://github.com/Keeper-Security/Commander",
      "docs": "https://github.com/Keeper-Security/Commander/blob/faef1b3c9771619e6ed0e7558fc5d98679c95a7c/README.md",
      "stars": 261,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:56.792Z"
    },
    {
      "slug": "ipfs-kubo",
      "name": "kubo",
      "repo": "ipfs/kubo",
      "category": "Data & APIs",
      "command": "ipfs",
      "useCase": "IPFS implementation in Go: a daemon that stores and serves content-addressed data, with a CLI, HTTP Gateway, and RPC API",
      "description": "IPFS implementation in Go: a daemon that stores and serves content-addressed data, with a CLI, HTTP Gateway, and RPC API",
      "agentUse": "Invoke ipfs from a shell for the documented use case: IPFS implementation in Go: a daemon that stores and serves content-addressed data, with a CLI, HTTP Gateway, and RPC API",
      "features": [
        "Command-line interface"
      ],
      "example": "ipfs init --profile=unixfs-v1-2025",
      "website": "https://github.com/ipfs/kubo",
      "docs": "https://github.com/ipfs/kubo/blob/dcde4a4c38c58aad5942e579cbec5ac963fbfea6/README.md",
      "stars": 17197,
      "license": null,
      "checkedAt": "2026-12-06T15:39:57.001Z"
    },
    {
      "slug": "gokcehan-lf",
      "name": "lf",
      "repo": "gokcehan/lf",
      "category": "Files & documents",
      "command": "lf",
      "useCase": "Terminal file manager",
      "description": "Terminal file manager",
      "agentUse": "Invoke lf from a shell for the documented use case: Terminal file manager",
      "features": [
        "Command-line interface"
      ],
      "example": "lf -help",
      "website": "https://github.com/gokcehan/lf",
      "docs": "https://github.com/gokcehan/lf/blob/9ecf9ac6600764a478f8d0f7971e0f5c348773be/README.md",
      "stars": 9619,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:57.239Z"
    },
    {
      "slug": "janosmiko-lfk",
      "name": "lfk",
      "repo": "janosmiko/lfk",
      "category": "Cloud & deployment",
      "command": "lfk",
      "useCase": "⚡ LFK is a lightning-fast, keyboard-focused, yazi-inspired terminal user interface for navigating and managing Kubernetes clusters. Built for speed and efficiency, it brings a three-column Miller columns layout with an owner-based resource hierarchy to your terminal.",
      "description": "⚡ LFK is a lightning-fast, keyboard-focused, yazi-inspired terminal user interface for navigating and managing Kubernetes clusters. Built for speed and efficiency, it brings a three-column Miller columns layout with an owner-based resource hierarchy to your terminal.",
      "agentUse": "Invoke lfk from a shell for the documented use case: ⚡ LFK is a lightning-fast, keyboard-focused, yazi-inspired terminal user interface for navigating and managing Kubernetes clusters. Built for speed and efficiency, it brings a three-column Miller columns layout with an owner-based resource hierarchy to your terminal.",
      "features": [
        "Command-line interface"
      ],
      "example": "lfk --demo",
      "website": "https://github.com/janosmiko/lfk",
      "docs": "https://github.com/janosmiko/lfk/blob/9b9ef71b87c230baf248f10b755c7696124fef8b/README.md",
      "stars": 947,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:39:57.489Z"
    },
    {
      "slug": "mistralai-mistral-vibe",
      "name": "mistral-vibe",
      "repo": "mistralai/mistral-vibe",
      "category": "Agents & models",
      "command": "vibe",
      "useCase": "Minimal CLI coding agent by Mistral",
      "description": "Minimal CLI coding agent by Mistral",
      "agentUse": "Invoke vibe from a shell for the documented use case: Minimal CLI coding agent by Mistral",
      "features": [
        "Command-line interface"
      ],
      "example": "vibe --agent plan",
      "website": "https://github.com/mistralai/mistral-vibe",
      "docs": "https://github.com/mistralai/mistral-vibe/blob/d4b3223bbd74f83cbc08da4b9c3776c8ad196955/README.md",
      "stars": 5581,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:39:57.820Z"
    },
    {
      "slug": "google-oauth2l",
      "name": "oauth2l",
      "repo": "google/oauth2l",
      "category": "Data & APIs",
      "command": "oauth2l",
      "useCase": "oauth2l (\"oauth tool\") is a simple CLI for interacting with Google API authentication.",
      "description": "oauth2l (\"oauth tool\") is a simple CLI for interacting with Google API authentication.",
      "agentUse": "Invoke oauth2l from a shell for the documented use case: oauth2l (\"oauth tool\") is a simple CLI for interacting with Google API authentication.",
      "features": [
        "Command-line interface"
      ],
      "example": "oauth2l fetch --scope userinfo.email,cloud-platform",
      "website": "https://github.com/google/oauth2l",
      "docs": "https://github.com/google/oauth2l/blob/fca8a31aed945c1f4275fe82bceb08a0a6e05dcc/README.md",
      "stars": 747,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:39:58.075Z"
    },
    {
      "slug": "planetscale-cli",
      "name": "cli",
      "repo": "planetscale/cli",
      "category": "Data & APIs",
      "command": "pscale",
      "useCase": "The CLI for PlanetScale Database",
      "description": "The CLI for PlanetScale Database",
      "agentUse": "Invoke pscale from a shell for the documented use case: The CLI for PlanetScale Database",
      "features": [
        "Command-line interface"
      ],
      "example": "pscale deploy-request list my-db --org my-org",
      "website": "https://github.com/planetscale/cli",
      "docs": "https://github.com/planetscale/cli/blob/1ce2d69f74a829010de40e67a43e4b07471bbeb2/README.md",
      "stars": 675,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:39:58.353Z"
    },
    {
      "slug": "achristmascarl-rainfrog",
      "name": "rainfrog",
      "repo": "achristmascarl/rainfrog",
      "category": "Data & APIs",
      "command": "rainfrog",
      "useCase": "🐸 a database tool for the terminal",
      "description": "🐸 a database tool for the terminal",
      "agentUse": "Invoke rainfrog from a shell for the documented use case: 🐸 a database tool for the terminal",
      "features": [
        "Command-line interface"
      ],
      "example": "rainfrog --url sqlite:///rainfrog.sqlite3",
      "website": "https://github.com/achristmascarl/rainfrog",
      "docs": "https://github.com/achristmascarl/rainfrog/blob/d8b0c8d08e6473415bcab8171159a25049be699c/README.md",
      "stars": 5434,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:58.739Z"
    },
    {
      "slug": "asamk-signal-cli",
      "name": "signal-cli",
      "repo": "AsamK/signal-cli",
      "category": "Data & APIs",
      "command": "signal-cli",
      "useCase": "signal-cli provides an unofficial commandline, JSON-RPC and dbus interface for the Signal messenger.",
      "description": "signal-cli provides an unofficial commandline, JSON-RPC and dbus interface for the Signal messenger.",
      "agentUse": "Invoke signal-cli from a shell for the documented use case: signal-cli provides an unofficial commandline, JSON-RPC and dbus interface for the Signal messenger.",
      "features": [
        "Command-line interface"
      ],
      "example": "signal-cli -a ACCOUNT register --voice",
      "website": "https://github.com/AsamK/signal-cli",
      "docs": "https://github.com/AsamK/signal-cli/blob/a255a7fecfe80452fde83c1709086fcbf900716a/README.md",
      "stars": 5084,
      "license": "GPL-3.0",
      "checkedAt": "2026-12-06T15:39:58.953Z"
    },
    {
      "slug": "microsoft-go-sqlcmd",
      "name": "go-sqlcmd",
      "repo": "microsoft/go-sqlcmd",
      "category": "Data & APIs",
      "command": "sqlcmd",
      "useCase": "The new sqlcmd, CLI for SQL Server and Azure SQL (winget install sqlcmd / sqlcmd create mssql / sqlcmd open ads)",
      "description": "The new sqlcmd, CLI for SQL Server and Azure SQL (winget install sqlcmd / sqlcmd create mssql / sqlcmd open ads)",
      "agentUse": "Invoke sqlcmd from a shell for the documented use case: The new sqlcmd, CLI for SQL Server and Azure SQL (winget install sqlcmd / sqlcmd create mssql / sqlcmd open ads)",
      "features": [
        "Command-line interface"
      ],
      "example": "sqlcmd create mssql --accept-eula --using https://aka.ms/AdventureWorksLT.bak",
      "website": "https://github.com/microsoft/go-sqlcmd",
      "docs": "https://github.com/microsoft/go-sqlcmd/blob/b359e41049c45e9533fee320e37764096febc3c4/README.md",
      "stars": 621,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:59.228Z"
    },
    {
      "slug": "max-sixty-worktrunk",
      "name": "worktrunk",
      "repo": "max-sixty/worktrunk",
      "category": "Agents & models",
      "command": "wt",
      "useCase": "Worktrunk is a CLI for Git worktree management, designed for parallel AI agent workflows",
      "description": "Worktrunk is a CLI for Git worktree management, designed for parallel AI agent workflows",
      "agentUse": "Invoke wt from a shell for the documented use case: Worktrunk is a CLI for Git worktree management, designed for parallel AI agent workflows",
      "features": [
        "Command-line interface"
      ],
      "example": "wt switch --create feature-auth",
      "website": "https://github.com/max-sixty/worktrunk",
      "docs": "https://github.com/max-sixty/worktrunk/blob/acf50b72589f09cba1d2af3cd507d5963ddbf584/README.md",
      "stars": 12955,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:39:59.656Z"
    },
    {
      "slug": "ldomaradzki-xcsift",
      "name": "xcsift",
      "repo": "ldomaradzki/xcsift",
      "category": "Data & APIs",
      "command": "xcsift",
      "useCase": "A Swift command-line tool that parses xcodebuild output into token-efficient JSON for coding agents.",
      "description": "A Swift command-line tool that parses xcodebuild output into token-efficient JSON for coding agents.",
      "agentUse": "Invoke xcsift from a shell for the documented use case: A Swift command-line tool that parses xcodebuild output into token-efficient JSON for coding agents.",
      "features": [
        "Command-line interface"
      ],
      "example": "xcsift mcp",
      "website": "https://github.com/ldomaradzki/xcsift",
      "docs": "https://github.com/ldomaradzki/xcsift/blob/f9f1228bab78c99c16b1800e12208e7e57c875cb/README.md",
      "stars": 529,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:39:59.907Z"
    },
    {
      "slug": "unlinearity-cli-wechat-bridge",
      "name": "CLI-WeChat-Bridge",
      "repo": "UNLINEARITY/CLI-WeChat-Bridge",
      "category": "Agents & models",
      "command": "wechat-codex",
      "useCase": "将 AI 命令行工具以最为原生的方式，集成到微信 ClawBot / 企业微信 bot 中，目前支持集成 Codex、Claude Code、OpenCode、Pi Agent。 支持微信和本地终端线程（thread/session）共享、双向对话，支持将本地文件传输至微信，微信也支持发送文件到终端。现已支持多 cli 切换、微信表情绑定指令、双向 /resume 对话恢复。",
      "description": "将 AI 命令行工具以最为原生的方式，集成到微信 ClawBot / 企业微信 bot 中，目前支持集成 Codex、Claude Code、OpenCode、Pi Agent。 支持微信和本地终端线程（thread/session）共享、双向对话，支持将本地文件传输至微信，微信也支持发送文件到终端。现已支持多 cli 切换、微信表情绑定指令、双向 /resume 对话恢复。",
      "agentUse": "Invoke wechat-codex from a shell for the documented use case: 将 AI 命令行工具以最为原生的方式，集成到微信 ClawBot / 企业微信 bot 中，目前支持集成 Codex、Claude Code、OpenCode、Pi Agent。 支持微信和本地终端线程（thread/session）共享、双向对话，支持将本地文件传输至微信，微信也支持发送文件到终端。现已支持多 cli 切换、微信表情绑定指令、双向 /resume 对话恢复。",
      "features": [
        "Command-line interface"
      ],
      "example": "wechat-codex --timeout-ms 30000",
      "website": "https://github.com/UNLINEARITY/CLI-WeChat-Bridge",
      "docs": "https://github.com/UNLINEARITY/CLI-WeChat-Bridge/blob/abc1bec9e2710be7c712d24894d5c9c2e64f03c8/README.md",
      "stars": 583,
      "license": "AGPL-3.0",
      "checkedAt": "2026-12-06T15:40:00.334Z"
    },
    {
      "slug": "nostacks-ekphos",
      "name": "ekphos",
      "repo": "nostacks/ekphos",
      "category": "Files & documents",
      "command": "ekphos",
      "useCase": "A lightweight, fast, terminal-based markdown research tool inspired by Obsidian",
      "description": "A lightweight, fast, terminal-based markdown research tool inspired by Obsidian",
      "agentUse": "Invoke ekphos from a shell for the documented use case: A lightweight, fast, terminal-based markdown research tool inspired by Obsidian",
      "features": [
        "Command-line interface"
      ],
      "example": "ekphos --reset",
      "website": "https://github.com/nostacks/ekphos",
      "docs": "https://github.com/nostacks/ekphos/blob/6520fc0fcd9be8b3200af2c3b11086d54ac6b596/README.md",
      "stars": 1076,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:00.575Z"
    },
    {
      "slug": "alexpovel-srgn",
      "name": "srgn",
      "repo": "alexpovel/srgn",
      "category": "Code search",
      "command": "srgn",
      "useCase": "A grep-like tool which understands source code syntax and allows for manipulation in addition to search",
      "description": "A grep-like tool which understands source code syntax and allows for manipulation in addition to search",
      "agentUse": "Invoke srgn from a shell for the documented use case: A grep-like tool which understands source code syntax and allows for manipulation in addition to search",
      "features": [
        "Command-line interface"
      ],
      "example": "srgn --python 'class' 'age'",
      "website": "https://github.com/alexpovel/srgn",
      "docs": "https://github.com/alexpovel/srgn/blob/8574ea123ceef25fdbd77245dbbb2986761b6252/README.md",
      "stars": 915,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:00.837Z"
    },
    {
      "slug": "libimobiledevice-libirecovery",
      "name": "libirecovery",
      "repo": "libimobiledevice/libirecovery",
      "category": "Terminal utilities",
      "command": "irecovery",
      "useCase": "Library and utility to talk to iBoot/iBSS via USB on Mac OS X, Windows, and Linux",
      "description": "Library and utility to talk to iBoot/iBSS via USB on Mac OS X, Windows, and Linux",
      "agentUse": "Invoke irecovery from a shell for the documented use case: Library and utility to talk to iBoot/iBSS via USB on Mac OS X, Windows, and Linux",
      "features": [
        "Command-line interface"
      ],
      "example": "irecovery --shell",
      "website": "https://github.com/libimobiledevice/libirecovery",
      "docs": "https://github.com/libimobiledevice/libirecovery/blob/93c117c29b1f6669bc4ceca8b84e1df06449fe33/README.md",
      "stars": 670,
      "license": "LGPL-2.1",
      "checkedAt": "2026-12-06T15:40:01.210Z"
    },
    {
      "slug": "orhun-halp",
      "name": "halp",
      "repo": "orhun/halp",
      "category": "Terminal utilities",
      "command": "halp",
      "useCase": "A CLI tool to get help with CLI tools 🐙",
      "description": "A CLI tool to get help with CLI tools 🐙",
      "agentUse": "Invoke halp from a shell for the documented use case: A CLI tool to get help with CLI tools 🐙",
      "features": [
        "Command-line interface"
      ],
      "example": "halp cli_tool",
      "website": "https://github.com/orhun/halp",
      "docs": "https://github.com/orhun/halp/blob/80797eaa0706f6fdfcf5d2905bba52961ebda738/README.md",
      "stars": 767,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:40:01.634Z"
    },
    {
      "slug": "flatkey-ai-flatkey-cli",
      "name": "flatkey-cli",
      "repo": "flatkey-ai/flatkey-cli",
      "category": "Terminal utilities",
      "command": "flatkey",
      "useCase": "Flatkey media generation CLI for images, videos, audio, text, credits, and model discovery.",
      "description": "Flatkey media generation CLI for images, videos, audio, text, credits, and model discovery.",
      "agentUse": "Invoke flatkey from a shell for the documented use case: Flatkey media generation CLI for images, videos, audio, text, credits, and model discovery.",
      "features": [
        "Command-line interface"
      ],
      "example": "flatkey image generate --prompt \"editorial cover, neon city at dawn\" -o cover.png",
      "website": "https://github.com/flatkey-ai/flatkey-cli",
      "docs": "https://github.com/flatkey-ai/flatkey-cli/blob/c3d94ea3c3879c650c9ed8f95e038948010ba649/README.md",
      "stars": 866,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:01.862Z"
    },
    {
      "slug": "hukkin-mdformat",
      "name": "mdformat",
      "repo": "hukkin/mdformat",
      "category": "Testing & quality",
      "command": "mdformat",
      "useCase": "CommonMark compliant Markdown formatter",
      "description": "CommonMark compliant Markdown formatter",
      "agentUse": "Invoke mdformat from a shell for the documented use case: CommonMark compliant Markdown formatter",
      "features": [
        "Command-line interface"
      ],
      "example": "mdformat README.md CHANGELOG.md",
      "website": "https://github.com/hukkin/mdformat",
      "docs": "https://github.com/hukkin/mdformat/blob/56b24ef0c6cfdab501844925971204f858185547/README.md",
      "stars": 833,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:02.102Z"
    },
    {
      "slug": "eyeblech-cinecli",
      "name": "cinecli",
      "repo": "eyeblech/cinecli",
      "category": "Data & APIs",
      "command": "cinecli",
      "useCase": "CineCLI is a cross-platform command-line movie browser built with Python.",
      "description": "CineCLI is a cross-platform command-line movie browser built with Python.",
      "agentUse": "Invoke cinecli from a shell for the documented use case: CineCLI is a cross-platform command-line movie browser built with Python.",
      "features": [
        "Command-line interface"
      ],
      "example": "cinecli search matrix",
      "website": "https://github.com/eyeblech/cinecli",
      "docs": "https://github.com/eyeblech/cinecli/blob/1a812e42785eb9f58224f0cc7d8c58fc4b395739/README.md",
      "stars": 783,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:02.304Z"
    },
    {
      "slug": "libimobiledevice-libplist",
      "name": "libplist",
      "repo": "libimobiledevice/libplist",
      "category": "Terminal utilities",
      "command": "plistutil",
      "useCase": "A library to handle Apple Property List format in binary or XML",
      "description": "A library to handle Apple Property List format in binary or XML",
      "agentUse": "Invoke plistutil from a shell for the documented use case: A library to handle Apple Property List format in binary or XML",
      "features": [
        "Command-line interface"
      ],
      "example": "plistutil -i foobar.plist -o output.plist",
      "website": "https://github.com/libimobiledevice/libplist",
      "docs": "https://github.com/libimobiledevice/libplist/blob/32428abacb909988e8e960a8845a6430b17b6a60/README.md",
      "stars": 644,
      "license": "LGPL-2.1",
      "checkedAt": "2026-12-06T15:40:02.712Z"
    },
    {
      "slug": "lightonai-next-plaid",
      "name": "next-plaid",
      "repo": "lightonai/next-plaid",
      "category": "Code search",
      "command": "colgrep",
      "useCase": "NextPlaid, ColGREP: Multi-vector search, from database to coding agents.",
      "description": "NextPlaid, ColGREP: Multi-vector search, from database to coding agents.",
      "agentUse": "Invoke colgrep from a shell for the documented use case: NextPlaid, ColGREP: Multi-vector search, from database to coding agents.",
      "features": [
        "Command-line interface"
      ],
      "example": "colgrep \"database connection pooling\"",
      "website": "https://github.com/lightonai/next-plaid",
      "docs": "https://github.com/lightonai/next-plaid/blob/00e26aae0006b322727db277672211d9a0e3ccec/README.md",
      "stars": 628,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:40:02.941Z"
    },
    {
      "slug": "ihabunek-twitch-dl",
      "name": "twitch-dl",
      "repo": "ihabunek/twitch-dl",
      "category": "Terminal utilities",
      "command": "twitch-dl",
      "useCase": "CLI tool for downloading videos from Twitch.",
      "description": "CLI tool for downloading videos from Twitch.",
      "agentUse": "Invoke twitch-dl from a shell for the documented use case: CLI tool for downloading videos from Twitch.",
      "features": [
        "Command-line interface"
      ],
      "example": "twitch-dl videos bananasaurus_rex",
      "website": "https://github.com/ihabunek/twitch-dl",
      "docs": "https://github.com/ihabunek/twitch-dl/blob/a8232c6dae5795d52ce4646099fcd3ec03976cda/README.md",
      "stars": 759,
      "license": "GPL-3.0",
      "checkedAt": "2026-12-06T15:40:03.301Z"
    },
    {
      "slug": "trebornamor-tradingview-machine-learning-gui",
      "name": "TradingView-Machine-Learning-GUI",
      "repo": "TreborNamor/TradingView-Machine-Learning-GUI",
      "category": "Terminal utilities",
      "command": "tradingview-backtest",
      "useCase": "HyperView is a terminal-first TradingView strategy lab for downloading market data, backtesting Python strategies with Pine-like behavior, and optimizing SL/TP parameters.",
      "description": "HyperView is a terminal-first TradingView strategy lab for downloading market data, backtesting Python strategies with Pine-like behavior, and optimizing SL/TP parameters.",
      "agentUse": "Invoke tradingview-backtest from a shell for the documented use case: HyperView is a terminal-first TradingView strategy lab for downloading market data, backtesting Python strategies with Pine-like behavior, and optimizing SL/TP parameters.",
      "features": [
        "Command-line interface"
      ],
      "example": "tradingview-backtest download-data --pairs NASDAQ:NFLX NASDAQ:AAPL --timeframe 1h --session extended",
      "website": "https://github.com/TreborNamor/TradingView-Machine-Learning-GUI",
      "docs": "https://github.com/TreborNamor/TradingView-Machine-Learning-GUI/blob/04439529bab93a2b82a6777d3d0e6d28ffc1b19c/README.md",
      "stars": 1031,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:04.027Z"
    },
    {
      "slug": "supercilex-fuc",
      "name": "fuc",
      "repo": "SUPERCILEX/fuc",
      "category": "Files & documents",
      "command": "cpz",
      "useCase": "Modern, performance focused unix commands",
      "description": "Modern, performance focused unix commands",
      "agentUse": "Invoke cpz from a shell for the documented use case: Modern, performance focused unix commands",
      "features": [
        "Command-line interface"
      ],
      "example": "cpz from to",
      "website": "https://github.com/SUPERCILEX/fuc",
      "docs": "https://github.com/SUPERCILEX/fuc/blob/789ac5dbc11fb5b5df4844274d9e9b7f15536798/cpz/README.md",
      "stars": 538,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:40:04.251Z"
    },
    {
      "slug": "mattrobenolt-jinja2-cli",
      "name": "jinja2-cli",
      "repo": "mattrobenolt/jinja2-cli",
      "category": "Data & APIs",
      "command": "jinja2",
      "useCase": "The CLI for Jinja2",
      "description": "The CLI for Jinja2",
      "agentUse": "Invoke jinja2 from a shell for the documented use case: The CLI for Jinja2",
      "features": [
        "Command-line interface"
      ],
      "example": "jinja2 template.j2 data.json",
      "website": "https://github.com/mattrobenolt/jinja2-cli",
      "docs": "https://github.com/mattrobenolt/jinja2-cli/blob/de1ec69e451f411effe16898e61c7effc4af4529/README.md",
      "stars": 614,
      "license": "BSD-2-Clause",
      "checkedAt": "2026-12-06T15:40:04.621Z"
    },
    {
      "slug": "westpoint-io-lazyrsync",
      "name": "lazyrsync",
      "repo": "westpoint-io/lazyrsync",
      "category": "Files & documents",
      "command": "lazyrsync",
      "useCase": "🦀 A friendly terminal UI for rsync, written in Rust. Reusable profiles, an honest dry-run diff, and live progress, even over SSH.",
      "description": "🦀 A friendly terminal UI for rsync, written in Rust. Reusable profiles, an honest dry-run diff, and live progress, even over SSH.",
      "agentUse": "Invoke lazyrsync from a shell for the documented use case: 🦀 A friendly terminal UI for rsync, written in Rust. Reusable profiles, an honest dry-run diff, and live progress, even over SSH.",
      "features": [
        "Command-line interface"
      ],
      "example": "lazyrsync run backups",
      "website": "https://github.com/westpoint-io/lazyrsync",
      "docs": "https://github.com/westpoint-io/lazyrsync/blob/e30d96b4c7d167b6db535931db2230afd619aa93/README.md",
      "stars": 1014,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:04.876Z"
    },
    {
      "slug": "home-assistant-ecosystem-home-assistant-cli",
      "name": "home-assistant-cli",
      "repo": "home-assistant-ecosystem/home-assistant-cli",
      "category": "Terminal utilities",
      "command": "hass-cli",
      "useCase": ":computer: Command-line tool for Home Assistant",
      "description": ":computer: Command-line tool for Home Assistant",
      "agentUse": "Invoke hass-cli from a shell for the documented use case: :computer: Command-line tool for Home Assistant",
      "features": [
        "Command-line interface"
      ],
      "example": "hass-cli template",
      "website": "https://github.com/home-assistant-ecosystem/home-assistant-cli",
      "docs": "https://github.com/home-assistant-ecosystem/home-assistant-cli/blob/6174dd8de76ccd034576ba73e295d354a96fd12d/README.rst",
      "stars": 607,
      "license": null,
      "checkedAt": "2026-12-06T15:40:05.151Z"
    },
    {
      "slug": "burntsushi-bttf",
      "name": "bttf",
      "repo": "BurntSushi/bttf",
      "category": "Terminal utilities",
      "command": "bttf",
      "useCase": "A command line tool for datetime arithmetic, parsing, formatting and more.",
      "description": "A command line tool for datetime arithmetic, parsing, formatting and more.",
      "agentUse": "Invoke bttf from a shell for the documented use case: A command line tool for datetime arithmetic, parsing, formatting and more.",
      "features": [
        "Command-line interface"
      ],
      "example": "bttf time fmt -f rfc3339 now",
      "website": "https://github.com/BurntSushi/bttf",
      "docs": "https://github.com/BurntSushi/bttf/blob/fa8b5433f5a4d879d5cd3165d460533f91ecd667/README.md",
      "stars": 768,
      "license": "Unlicense",
      "checkedAt": "2026-12-06T15:40:05.501Z"
    },
    {
      "slug": "remarshal-project-remarshal",
      "name": "remarshal",
      "repo": "remarshal-project/remarshal",
      "category": "Data & APIs",
      "command": "remarshal",
      "useCase": "Convert between CBOR, JSON, MessagePack, TOML, and YAML 1.1 & 1.2",
      "description": "Convert between CBOR, JSON, MessagePack, TOML, and YAML 1.1 & 1.2",
      "agentUse": "Invoke remarshal from a shell for the documented use case: Convert between CBOR, JSON, MessagePack, TOML, and YAML 1.1 & 1.2",
      "features": [
        "Command-line interface"
      ],
      "example": "remarshal test.toml --to json",
      "website": "https://github.com/remarshal-project/remarshal",
      "docs": "https://github.com/remarshal-project/remarshal/blob/2300f5dfc39411020c86ade0d202aaea2897ccf0/README.md",
      "stars": 554,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:05.968Z"
    },
    {
      "slug": "brocode-fw",
      "name": "fw",
      "repo": "brocode/fw",
      "category": "Git & collaboration",
      "command": "fw",
      "useCase": "workspace productivity booster",
      "description": "workspace productivity booster",
      "agentUse": "Invoke fw from a shell for the documented use case: workspace productivity booster",
      "features": [
        "Command-line interface"
      ],
      "example": "fw setup DIR",
      "website": "https://github.com/brocode/fw",
      "docs": "https://github.com/brocode/fw/blob/0623107be9590251dc89c71d167bf20292cb339e/doc/usage.md",
      "stars": 565,
      "license": "WTFPL",
      "checkedAt": "2026-12-06T15:40:06.297Z"
    },
    {
      "slug": "codesnap-rs-codesnap",
      "name": "codesnap",
      "repo": "codesnap-rs/codesnap",
      "category": "Terminal utilities",
      "command": "codesnap",
      "useCase": "🦀️📸 Pure Rust tool to generate beautiful code snapshots, provide CLI and Library",
      "description": "🦀️📸 Pure Rust tool to generate beautiful code snapshots, provide CLI and Library",
      "agentUse": "Invoke codesnap from a shell for the documented use case: 🦀️📸 Pure Rust tool to generate beautiful code snapshots, provide CLI and Library",
      "features": [
        "Command-line interface"
      ],
      "example": "codesnap -f ./code_snippet.hs -o \"./output.png\"",
      "website": "https://github.com/codesnap-rs/codesnap",
      "docs": "https://github.com/codesnap-rs/codesnap/blob/3f6282fe16601125b72e07d7de5270bd8690a37b/README.md",
      "stars": 577,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:06.565Z"
    },
    {
      "slug": "esubaalew-run",
      "name": "run",
      "repo": "Esubaalew/run",
      "category": "Terminal utilities",
      "command": "run",
      "useCase": "Universal multi-language runner and smart REPL written in Rust.",
      "description": "Universal multi-language runner and smart REPL written in Rust.",
      "agentUse": "Invoke run from a shell for the documented use case: Universal multi-language runner and smart REPL written in Rust.",
      "features": [
        "Command-line interface"
      ],
      "example": "run v2 --help",
      "website": "https://github.com/Esubaalew/run",
      "docs": "https://github.com/Esubaalew/run/blob/78210629399e1a0d26488cd5b0df39ff669f9799/README.md",
      "stars": 936,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:40:07.016Z"
    },
    {
      "slug": "oskvr37-tiddl",
      "name": "tiddl",
      "repo": "oskvr37/tiddl",
      "category": "Terminal utilities",
      "command": "tiddl",
      "useCase": "Download Tidal tracks, videos, albums, playlists & artists! Tidal downloader that supports master quality.",
      "description": "Download Tidal tracks, videos, albums, playlists & artists! Tidal downloader that supports master quality.",
      "agentUse": "Invoke tiddl from a shell for the documented use case: Download Tidal tracks, videos, albums, playlists & artists! Tidal downloader that supports master quality.",
      "features": [
        "Command-line interface"
      ],
      "example": "tiddl download",
      "website": "https://github.com/oskvr37/tiddl",
      "docs": "https://github.com/oskvr37/tiddl/blob/f5c8e9658032d79be61ea1c0a5a782fe310d8546/README.md",
      "stars": 739,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:40:07.436Z"
    },
    {
      "slug": "1jehuang-mermaid-rs-renderer",
      "name": "mermaid-rs-renderer",
      "repo": "1jehuang/mermaid-rs-renderer",
      "category": "Terminal utilities",
      "command": "mermaid-rs-renderer",
      "useCase": "A fast native Rust Mermaid diagram renderer. No browser required. 500-1000x faster than mermaid-cli.",
      "description": "A fast native Rust Mermaid diagram renderer. No browser required. 500-1000x faster than mermaid-cli.",
      "agentUse": "Invoke mermaid-rs-renderer from a shell for the documented use case: A fast native Rust Mermaid diagram renderer. No browser required. 500-1000x faster than mermaid-cli.",
      "features": [
        "Command-line interface"
      ],
      "example": "mermaid-rs-renderer = \"0.3.1\"",
      "website": "https://github.com/1jehuang/mermaid-rs-renderer",
      "docs": "https://github.com/1jehuang/mermaid-rs-renderer/blob/3726ccbffe0e8032361eb9668694b24f77858060/README.md",
      "stars": 1839,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:07.729Z"
    },
    {
      "slug": "apconw-aix-db",
      "name": "Aix-DB",
      "repo": "apconw/Aix-DB",
      "category": "Terminal utilities",
      "command": "aix-db-cli",
      "useCase": "Aix-DB 基于 LangChain/LangGraph 框架，结合 MCP Skills 多智能体协作架构，实现自然语言到数据洞察的端到端转换。",
      "description": "Aix-DB 基于 LangChain/LangGraph 框架，结合 MCP Skills 多智能体协作架构，实现自然语言到数据洞察的端到端转换。",
      "agentUse": "Invoke aix-db-cli from a shell for the documented use case: Aix-DB 基于 LangChain/LangGraph 框架，结合 MCP Skills 多智能体协作架构，实现自然语言到数据洞察的端到端转换。",
      "features": [
        "Command-line interface"
      ],
      "example": "aix-db-cli datasources",
      "website": "https://github.com/apconw/Aix-DB",
      "docs": "https://github.com/apconw/Aix-DB/blob/27aab1ecc2e28f482be6a2f6069a12c44acbebb6/README.md",
      "stars": 2269,
      "license": null,
      "checkedAt": "2026-12-06T15:40:08.258Z"
    },
    {
      "slug": "kalil0321-reverse-api-engineer",
      "name": "reverse-api-engineer",
      "repo": "kalil0321/reverse-api-engineer",
      "category": "Agents & models",
      "command": "reverse-api-engineer",
      "useCase": "The agent that turns websites into APIs!",
      "description": "The agent that turns websites into APIs!",
      "agentUse": "Invoke reverse-api-engineer from a shell for the documented use case: The agent that turns websites into APIs!",
      "features": [
        "Command-line interface"
      ],
      "example": "reverse-api-engineer list --json",
      "website": "https://github.com/kalil0321/reverse-api-engineer",
      "docs": "https://github.com/kalil0321/reverse-api-engineer/blob/83308ef3103a4d8d7aa11bb8de7f2cf05ed256d8/README.md",
      "stars": 5212,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:08.506Z"
    },
    {
      "slug": "chaqchase-lla",
      "name": "lla",
      "repo": "chaqchase/lla",
      "category": "Terminal utilities",
      "command": "lla",
      "useCase": "blazing fast `ls` replacement with superpowers",
      "description": "blazing fast `ls` replacement with superpowers",
      "agentUse": "Invoke lla from a shell for the documented use case: blazing fast `ls` replacement with superpowers",
      "features": [
        "Command-line interface"
      ],
      "example": "lla init",
      "website": "https://github.com/chaqchase/lla",
      "docs": "https://github.com/chaqchase/lla/blob/d8c8c7775bd7692e6488fc47fbc6be4759785372/README.md",
      "stars": 1237,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:08.918Z"
    },
    {
      "slug": "webtorrent-webtorrent-cli",
      "name": "webtorrent-cli",
      "repo": "webtorrent/webtorrent-cli",
      "category": "Terminal utilities",
      "command": "webtorrent",
      "useCase": "WebTorrent, the streaming torrent client. For the command line.",
      "description": "WebTorrent, the streaming torrent client. For the command line.",
      "agentUse": "Invoke webtorrent from a shell for the documented use case: WebTorrent, the streaming torrent client. For the command line.",
      "features": [
        "Command-line interface"
      ],
      "example": "webtorrent download \"magnet:...\" --vlc",
      "website": "https://github.com/webtorrent/webtorrent-cli",
      "docs": "https://github.com/webtorrent/webtorrent-cli/blob/9f28def6ec0d62e8a0f061c8d31ad1b46cd71c5c/README.md",
      "stars": 1394,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:09.306Z"
    },
    {
      "slug": "mike-engel-jwt-cli",
      "name": "jwt-cli",
      "repo": "mike-engel/jwt-cli",
      "category": "Data & APIs",
      "command": "jwt",
      "useCase": "A super fast CLI tool to decode and encode JWTs built in Rust",
      "description": "A super fast CLI tool to decode and encode JWTs built in Rust",
      "agentUse": "Invoke jwt from a shell for the documented use case: A super fast CLI tool to decode and encode JWTs built in Rust",
      "features": [
        "Command-line interface"
      ],
      "example": "jwt decode -",
      "website": "https://github.com/mike-engel/jwt-cli",
      "docs": "https://github.com/mike-engel/jwt-cli/blob/6b203a2fc73b09ab50159c2be64939fe76422b6c/README.md",
      "stars": 1522,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:09.570Z"
    },
    {
      "slug": "helvesec-rmux",
      "name": "rmux",
      "repo": "Helvesec/rmux",
      "category": "Agents & models",
      "command": "rmux",
      "useCase": "Universal Rust multiplexer with a typed SDK — drive any CLI or TUI app from code. Native on Linux, macOS, and Windows.",
      "description": "Universal Rust multiplexer with a typed SDK — drive any CLI or TUI app from code. Native on Linux, macOS, and Windows.",
      "agentUse": "Invoke rmux from a shell for the documented use case: Universal Rust multiplexer with a typed SDK — drive any CLI or TUI app from code. Native on Linux, macOS, and Windows.",
      "features": [
        "Command-line interface"
      ],
      "example": "rmux list-commands",
      "website": "https://github.com/Helvesec/rmux",
      "docs": "https://github.com/Helvesec/rmux/blob/1f4571e74f36be0c033c6294d1616c7d3a6fbda1/README.md",
      "stars": 2715,
      "license": null,
      "checkedAt": "2026-12-06T15:40:09.948Z"
    },
    {
      "slug": "wbopan-moffee",
      "name": "moffee",
      "repo": "wbopan/moffee",
      "category": "Files & documents",
      "command": "moffee",
      "useCase": "moffee: Make Markdown Ready to Present",
      "description": "moffee: Make Markdown Ready to Present",
      "agentUse": "Invoke moffee from a shell for the documented use case: moffee: Make Markdown Ready to Present",
      "features": [
        "Command-line interface"
      ],
      "example": "moffee automatically breaks pages and chooses titles based on context.",
      "website": "https://github.com/wbopan/moffee",
      "docs": "https://github.com/wbopan/moffee/blob/0dbc4e691e9dc455262fdab00a5563b890b7046f/README.md",
      "stars": 1326,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:10.564Z"
    },
    {
      "slug": "code-with-beto-snapai",
      "name": "snapai",
      "repo": "Code-with-Beto/snapai",
      "category": "Terminal utilities",
      "command": "snapai",
      "useCase": "AI-powered icon generation CLI for React Native & Expo developers. Generate stunning app icons in seconds using OpenAI's latest models.",
      "description": "AI-powered icon generation CLI for React Native & Expo developers. Generate stunning app icons in seconds using OpenAI's latest models.",
      "agentUse": "Invoke snapai from a shell for the documented use case: AI-powered icon generation CLI for React Native & Expo developers. Generate stunning app icons in seconds using OpenAI's latest models.",
      "features": [
        "Command-line interface"
      ],
      "example": "snapai icon",
      "website": "https://github.com/Code-with-Beto/snapai",
      "docs": "https://github.com/Code-with-Beto/snapai/blob/a60d5393287cbf46794507e6ee0ff54d689d5976/README.md",
      "stars": 1953,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:10.814Z"
    },
    {
      "slug": "plopjs-plop",
      "name": "plop",
      "repo": "plopjs/plop",
      "category": "Terminal utilities",
      "command": "plop",
      "useCase": "Consistency Made Simple",
      "description": "Consistency Made Simple",
      "agentUse": "Invoke plop from a shell for the documented use case: Consistency Made Simple",
      "features": [
        "Command-line interface"
      ],
      "example": "plop component \"my component\" react",
      "website": "https://github.com/plopjs/plop",
      "docs": "https://github.com/plopjs/plop/blob/0c90e7ef93ffa5f40b10fe8f53d3cc23adee5a8e/README.md",
      "stars": 7688,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:11.071Z"
    },
    {
      "slug": "hatoo-oha",
      "name": "oha",
      "repo": "hatoo/oha",
      "category": "Data & APIs",
      "command": "oha",
      "useCase": "Ohayou(おはよう), HTTP load generator, inspired by rakyll/hey with tui animation.",
      "description": "Ohayou(おはよう), HTTP load generator, inspired by rakyll/hey with tui animation.",
      "agentUse": "Invoke oha from a shell for the documented use case: Ohayou(おはよう), HTTP load generator, inspired by rakyll/hey with tui animation.",
      "features": [
        "Command-line interface"
      ],
      "example": "oha -n 10 --burst-delay 2s --burst-rate 4",
      "website": "https://github.com/hatoo/oha",
      "docs": "https://github.com/hatoo/oha/blob/0d6d370ed37108385d79a4ce34c0b8a8d7c9b6fe/README.md",
      "stars": 10839,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:11.555Z"
    },
    {
      "slug": "sindresorhus-np",
      "name": "np",
      "repo": "sindresorhus/np",
      "category": "Terminal utilities",
      "command": "np",
      "useCase": "A better `npm publish`",
      "description": "A better `npm publish`",
      "agentUse": "Invoke np from a shell for the documented use case: A better `npm publish`",
      "features": [
        "Command-line interface"
      ],
      "example": "np patch",
      "website": "https://github.com/sindresorhus/np",
      "docs": "https://github.com/sindresorhus/np/blob/591e003bfc57371cfb8236694e8d784ae5d6fe5f/readme.md",
      "stars": 7711,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:11.797Z"
    },
    {
      "slug": "sloria-doitlive",
      "name": "doitlive",
      "repo": "sloria/doitlive",
      "category": "Terminal utilities",
      "command": "doitlive",
      "useCase": "Because sometimes you need to do it live",
      "description": "Because sometimes you need to do it live",
      "agentUse": "Invoke doitlive from a shell for the documented use case: Because sometimes you need to do it live",
      "features": [
        "Command-line interface"
      ],
      "example": "doitlive play session.sh",
      "website": "https://github.com/sloria/doitlive",
      "docs": "https://github.com/sloria/doitlive/blob/168333b454bc4bf95c1a9f0e4c3aa3f07c1768d1/README.rst",
      "stars": 3575,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:12.096Z"
    },
    {
      "slug": "xampprocky-tokei",
      "name": "tokei",
      "repo": "XAMPPRocky/tokei",
      "category": "Terminal utilities",
      "command": "tokei",
      "useCase": "Count your code, quickly.",
      "description": "Count your code, quickly.",
      "agentUse": "Invoke tokei from a shell for the documented use case: Count your code, quickly.",
      "features": [
        "Command-line interface"
      ],
      "example": "tokei ./foo",
      "website": "https://github.com/XAMPPRocky/tokei",
      "docs": "https://github.com/XAMPPRocky/tokei/blob/c14f744716272fadeb27a74443cdffa0af35f82f/README.md",
      "stars": 15246,
      "license": null,
      "checkedAt": "2026-12-06T15:40:12.314Z"
    },
    {
      "slug": "ducaale-xh",
      "name": "xh",
      "repo": "ducaale/xh",
      "category": "Data & APIs",
      "command": "xh",
      "useCase": "Friendly and fast tool for sending HTTP requests",
      "description": "Friendly and fast tool for sending HTTP requests",
      "agentUse": "Invoke xh from a shell for the documented use case: Friendly and fast tool for sending HTTP requests",
      "features": [
        "Command-line interface"
      ],
      "example": "xh httpbin.org/json",
      "website": "https://github.com/ducaale/xh",
      "docs": "https://github.com/ducaale/xh/blob/2404aceecc08b0b2d100fedc96f57745cd5904dc/README.md",
      "stars": 8330,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:12.797Z"
    },
    {
      "slug": "jhspetersson-fselect",
      "name": "fselect",
      "repo": "jhspetersson/fselect",
      "category": "Data & APIs",
      "command": "fselect",
      "useCase": "Find files with SQL-like queries",
      "description": "Find files with SQL-like queries",
      "agentUse": "Invoke fselect from a shell for the documented use case: Find files with SQL-like queries",
      "features": [
        "Command-line interface"
      ],
      "example": "fselect --plocate \"name, size from /home where size gt 100mb\"",
      "website": "https://github.com/jhspetersson/fselect",
      "docs": "https://github.com/jhspetersson/fselect/blob/e5919213058e239eb3dfa36bfbe1e70d56d3341c/docs/usage.md",
      "stars": 4482,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:40:13.003Z"
    },
    {
      "slug": "kuberwastaken-claurst",
      "name": "claurst",
      "repo": "Kuberwastaken/claurst",
      "category": "Terminal utilities",
      "command": "claurst",
      "useCase": "Agentic Coding for Builders who Ship",
      "description": "Agentic Coding for Builders who Ship",
      "agentUse": "Invoke claurst from a shell for the documented use case: Agentic Coding for Builders who Ship",
      "features": [
        "Command-line interface"
      ],
      "example": "claurst -p \"explain this codebase\"",
      "website": "https://github.com/Kuberwastaken/claurst",
      "docs": "https://github.com/Kuberwastaken/claurst/blob/b0637c97ec34144387cbf2f74f65df6d16a6cef1/README.md",
      "stars": 10359,
      "license": "GPL-3.0",
      "checkedAt": "2026-12-06T15:40:13.235Z"
    },
    {
      "slug": "pycqa-isort",
      "name": "isort",
      "repo": "PyCQA/isort",
      "category": "Testing & quality",
      "command": "isort",
      "useCase": "A Python utility / library to sort imports.",
      "description": "A Python utility / library to sort imports.",
      "agentUse": "Invoke isort from a shell for the documented use case: A Python utility / library to sort imports.",
      "features": [
        "Command-line interface"
      ],
      "example": "isort mypythonfile.py mypythonfile2.py",
      "website": "https://github.com/PyCQA/isort",
      "docs": "https://github.com/PyCQA/isort/blob/131f4adcd5582bfc53928ab0d740eceb8b506b6c/README.md",
      "stars": 6967,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:13.448Z"
    },
    {
      "slug": "svg-svgo",
      "name": "svgo",
      "repo": "svg/svgo",
      "category": "Terminal utilities",
      "command": "svgo",
      "useCase": "SVG Optimizer for Node.js and CLI. ⚙️",
      "description": "SVG Optimizer for Node.js and CLI. ⚙️",
      "agentUse": "Invoke svgo from a shell for the documented use case: SVG Optimizer for Node.js and CLI. ⚙️",
      "features": [
        "Command-line interface"
      ],
      "example": "svgo one.svg two.svg -o one.min.svg two.min.svg",
      "website": "https://github.com/svg/svgo",
      "docs": "https://github.com/svg/svgo/blob/e4cb29bebcc9820ac979dfc05106b512cc5de986/README.md",
      "stars": 22859,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:13.683Z"
    },
    {
      "slug": "str4d-rage",
      "name": "rage",
      "repo": "str4d/rage",
      "category": "Files & documents",
      "command": "rage",
      "useCase": "A simple, secure and modern file encryption tool (and Rust library) with small explicit keys, no config options, and UNIX-style composability.",
      "description": "A simple, secure and modern file encryption tool (and Rust library) with small explicit keys, no config options, and UNIX-style composability.",
      "agentUse": "Invoke rage from a shell for the documented use case: A simple, secure and modern file encryption tool (and Rust library) with small explicit keys, no config options, and UNIX-style composability.",
      "features": [
        "Command-line interface"
      ],
      "example": "rage -p -o example.png.age example.png",
      "website": "https://github.com/str4d/rage",
      "docs": "https://github.com/str4d/rage/blob/b5b68c4f4f7ea5c368bc060f6fe0237549c3a13f/README.md",
      "stars": 3778,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:40:14.061Z"
    },
    {
      "slug": "google-zx",
      "name": "zx",
      "repo": "google/zx",
      "category": "Terminal utilities",
      "command": "zx",
      "useCase": "A tool for writing better scripts",
      "description": "A tool for writing better scripts",
      "agentUse": "Invoke zx from a shell for the documented use case: A tool for writing better scripts",
      "features": [
        "Command-line interface"
      ],
      "example": "zx ./script.mjs",
      "website": "https://github.com/google/zx",
      "docs": "https://github.com/google/zx/blob/65fc542d88baac578967e22bea28cb610976578c/docs/getting-started.md",
      "stars": 45883,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:40:14.323Z"
    },
    {
      "slug": "vi-websocat",
      "name": "websocat",
      "repo": "vi/websocat",
      "category": "Terminal utilities",
      "command": "websocat",
      "useCase": "Command-line client for WebSockets, like netcat (or curl) for ws:// with advanced socat-like functions",
      "description": "Command-line client for WebSockets, like netcat (or curl) for ws:// with advanced socat-like functions",
      "agentUse": "Invoke websocat from a shell for the documented use case: Command-line client for WebSockets, like netcat (or curl) for ws:// with advanced socat-like functions",
      "features": [
        "Command-line interface"
      ],
      "example": "websocat ws://ws.vi-server.org/mirror",
      "website": "https://github.com/vi/websocat",
      "docs": "https://github.com/vi/websocat/blob/3a3574cd2f5d17857d87f3982e72c3ede159dde0/README.md",
      "stars": 8766,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:14.556Z"
    },
    {
      "slug": "veirt-weathr",
      "name": "weathr",
      "repo": "Veirt/weathr",
      "category": "Terminal utilities",
      "command": "weathr",
      "useCase": "a terminal weather app with ascii animation",
      "description": "a terminal weather app with ascii animation",
      "agentUse": "Invoke weathr from a shell for the documented use case: a terminal weather app with ascii animation",
      "features": [
        "Command-line interface"
      ],
      "example": "weathr --simulate rain",
      "website": "https://github.com/Veirt/weathr",
      "docs": "https://github.com/Veirt/weathr/blob/7d403a0c4039aca37ff4609ffe613e39552307f2/README.md",
      "stars": 3107,
      "license": "GPL-3.0",
      "checkedAt": "2026-12-06T15:40:14.874Z"
    },
    {
      "slug": "conventional-changelog-standard-version",
      "name": "standard-version",
      "repo": "conventional-changelog/standard-version",
      "category": "Git & collaboration",
      "command": "standard-version",
      "useCase": ":trophy: Automate versioning and CHANGELOG generation, with semver.org and conventionalcommits.org",
      "description": ":trophy: Automate versioning and CHANGELOG generation, with semver.org and conventionalcommits.org",
      "agentUse": "Invoke standard-version from a shell for the documented use case: :trophy: Automate versioning and CHANGELOG generation, with semver.org and conventionalcommits.org",
      "features": [
        "Command-line interface"
      ],
      "example": "standard-version --first-release",
      "website": "https://github.com/conventional-changelog/standard-version",
      "docs": "https://github.com/conventional-changelog/standard-version/blob/d70752c463991d34fa192e0332d7e4efacad78ba/README.md",
      "stars": 7984,
      "license": "ISC",
      "checkedAt": "2026-12-06T15:40:15.170Z"
    },
    {
      "slug": "robinmoisson-staticrypt",
      "name": "staticrypt",
      "repo": "robinmoisson/staticrypt",
      "category": "Security & secrets",
      "command": "staticrypt",
      "useCase": "Password protect a static HTML page, decrypted in-browser in JS with no dependency. No server logic needed.",
      "description": "Password protect a static HTML page, decrypted in-browser in JS with no dependency. No server logic needed.",
      "agentUse": "Invoke staticrypt from a shell for the documented use case: Password protect a static HTML page, decrypted in-browser in JS with no dependency. No server logic needed.",
      "features": [
        "Command-line interface"
      ],
      "example": "staticrypt test.html",
      "website": "https://github.com/robinmoisson/staticrypt",
      "docs": "https://github.com/robinmoisson/staticrypt/blob/3594426d316af37dcd94f3e0ffb0c9cd6c3c5d9f/README.md",
      "stars": 8085,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:15.469Z"
    },
    {
      "slug": "campfirein-byterover-cli",
      "name": "byterover-cli",
      "repo": "campfirein/byterover-cli",
      "category": "Agents & models",
      "command": "brv",
      "useCase": "ByteRover CLI (brv) - The portable memory layer for  autonomous coding agents (formerly Cipher)",
      "description": "ByteRover CLI (brv) - The portable memory layer for  autonomous coding agents (formerly Cipher)",
      "agentUse": "Invoke brv from a shell for the documented use case: ByteRover CLI (brv) - The portable memory layer for  autonomous coding agents (formerly Cipher)",
      "features": [
        "Command-line interface"
      ],
      "example": "brv settings list",
      "website": "https://github.com/campfirein/byterover-cli",
      "docs": "https://github.com/campfirein/byterover-cli/blob/1052ac1a5dd0fde4da8693d4712064f7876c269c/README.md",
      "stars": 4942,
      "license": null,
      "checkedAt": "2026-12-06T15:40:15.737Z"
    },
    {
      "slug": "sharkdp-vivid",
      "name": "vivid",
      "repo": "sharkdp/vivid",
      "category": "Terminal utilities",
      "command": "vivid",
      "useCase": "A themeable LS_COLORS generator with a rich filetype datebase",
      "description": "A themeable LS_COLORS generator with a rich filetype datebase",
      "agentUse": "Invoke vivid from a shell for the documented use case: A themeable LS_COLORS generator with a rich filetype datebase",
      "features": [
        "Command-line interface"
      ],
      "example": "vivid generate path/to/my_theme.yml",
      "website": "https://github.com/sharkdp/vivid",
      "docs": "https://github.com/sharkdp/vivid/blob/cdadaeeda1366ce1979a94192220748e248cde00/README.md",
      "stars": 2294,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:40:16.009Z"
    },
    {
      "slug": "pvolok-dekit",
      "name": "dekit",
      "repo": "pvolok/dekit",
      "category": "Terminal utilities",
      "command": "dekit",
      "useCase": "Run multiple commands in parallel",
      "description": "Run multiple commands in parallel",
      "agentUse": "Invoke dekit from a shell for the documented use case: Run multiple commands in parallel",
      "features": [
        "Command-line interface"
      ],
      "example": "dekit mprocs ...",
      "website": "https://github.com/pvolok/dekit",
      "docs": "https://github.com/pvolok/dekit/blob/775ac72a1b65f3201f08bb6ac567462df7069a47/README.md",
      "stars": 2838,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:16.460Z"
    },
    {
      "slug": "whyisdifficult-jiratui",
      "name": "jiratui",
      "repo": "whyisdifficult/jiratui",
      "category": "Terminal utilities",
      "command": "jiratui",
      "useCase": "A Textual User Interface for interacting with Atlassian Jira from your shell",
      "description": "A Textual User Interface for interacting with Atlassian Jira from your shell",
      "agentUse": "Invoke jiratui from a shell for the documented use case: A Textual User Interface for interacting with Atlassian Jira from your shell",
      "features": [
        "Command-line interface"
      ],
      "example": "jiratui ui",
      "website": "https://github.com/whyisdifficult/jiratui",
      "docs": "https://github.com/whyisdifficult/jiratui/blob/de1edf1988e666df778e623efa9d9799cd5863a1/README.md",
      "stars": 1732,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:16.878Z"
    },
    {
      "slug": "maxcurzi-tplay",
      "name": "tplay",
      "repo": "maxcurzi/tplay",
      "category": "Terminal utilities",
      "command": "tplay",
      "useCase": "A terminal ASCII media player. View images, gifs, videos, webcam, YouTube, etc.. directly in the terminal as ASCII art.",
      "description": "A terminal ASCII media player. View images, gifs, videos, webcam, YouTube, etc.. directly in the terminal as ASCII art.",
      "agentUse": "Invoke tplay from a shell for the documented use case: A terminal ASCII media player. View images, gifs, videos, webcam, YouTube, etc.. directly in the terminal as ASCII art.",
      "features": [
        "Command-line interface"
      ],
      "example": "tplay ./image.png",
      "website": "https://github.com/maxcurzi/tplay",
      "docs": "https://github.com/maxcurzi/tplay/blob/c62dca0da1696e57eb9726cfe08354311587fb7f/README.md",
      "stars": 708,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:17.269Z"
    },
    {
      "slug": "blacknon-hwatch",
      "name": "hwatch",
      "repo": "blacknon/hwatch",
      "category": "Terminal utilities",
      "command": "hwatch",
      "useCase": "hwatch: alternative watch command with history, diff view, JSONL logging, and change hooks. since 2018.",
      "description": "hwatch: alternative watch command with history, diff view, JSONL logging, and change hooks. since 2018.",
      "agentUse": "Invoke hwatch from a shell for the documented use case: hwatch: alternative watch command with history, diff view, JSONL logging, and change hooks. since 2018.",
      "features": [
        "Command-line interface"
      ],
      "example": "hwatch -K ctrl-p=history_pane_up -K ctrl-n=history_pane_down command...",
      "website": "https://github.com/blacknon/hwatch",
      "docs": "https://github.com/blacknon/hwatch/blob/aeed51e5e5d138880e2a473af86effa42bfe3ce6/README.md",
      "stars": 1098,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:17.560Z"
    },
    {
      "slug": "jacek-kurlit-pik",
      "name": "pik",
      "repo": "jacek-kurlit/pik",
      "category": "Terminal utilities",
      "command": "pik",
      "useCase": "Process Interactive Kill",
      "description": "Process Interactive Kill",
      "agentUse": "Invoke pik from a shell for the documented use case: Process Interactive Kill",
      "features": [
        "Command-line interface"
      ],
      "example": "pik -- -foo",
      "website": "https://github.com/jacek-kurlit/pik",
      "docs": "https://github.com/jacek-kurlit/pik/blob/2d50f78447a758f89b921770e67594dbee08b5d4/README.md",
      "stars": 591,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:17.890Z"
    },
    {
      "slug": "orhun-systeroid",
      "name": "systeroid",
      "repo": "orhun/systeroid",
      "category": "Terminal utilities",
      "command": "systeroid",
      "useCase": "A more powerful alternative to sysctl(8) with a terminal user interface 🐧",
      "description": "A more powerful alternative to sysctl(8) with a terminal user interface 🐧",
      "agentUse": "Invoke systeroid from a shell for the documented use case: A more powerful alternative to sysctl(8) with a terminal user interface 🐧",
      "features": [
        "Command-line interface"
      ],
      "example": "systeroid -A",
      "website": "https://github.com/orhun/systeroid",
      "docs": "https://github.com/orhun/systeroid/blob/ecc9365429ff1564c485a37c2e477723865634e1/README.md",
      "stars": 1476,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:40:18.154Z"
    },
    {
      "slug": "kavehtehrani-cloudflare-speed-cli",
      "name": "cloudflare-speed-cli",
      "repo": "kavehtehrani/cloudflare-speed-cli",
      "category": "Testing & quality",
      "command": "cloudflare-speed-cli",
      "useCase": "CLI for internet speed test via cloudflare",
      "description": "CLI for internet speed test via cloudflare",
      "agentUse": "Invoke cloudflare-speed-cli from a shell for the documented use case: CLI for internet speed test via cloudflare",
      "features": [
        "Command-line interface"
      ],
      "example": "cloudflare-speed-cli --text",
      "website": "https://github.com/kavehtehrani/cloudflare-speed-cli",
      "docs": "https://github.com/kavehtehrani/cloudflare-speed-cli/blob/89c2b2afa0647bbf0d9a09e38c885c52e7234a70/README.md",
      "stars": 1107,
      "license": "GPL-3.0",
      "checkedAt": "2026-12-06T15:40:18.463Z"
    },
    {
      "slug": "josuebarretogit-manga-tui",
      "name": "manga-tui",
      "repo": "josueBarretogit/manga-tui",
      "category": "Browser automation",
      "command": "manga-tui",
      "useCase": "Terminal-based manga reader and downloader with image rendering support ",
      "description": "Terminal-based manga reader and downloader with image rendering support ",
      "agentUse": "Invoke manga-tui from a shell for the documented use case: Terminal-based manga reader and downloader with image rendering support ",
      "features": [
        "Command-line interface"
      ],
      "example": "manga-tui -p weebcentral",
      "website": "https://github.com/josueBarretogit/manga-tui",
      "docs": "https://github.com/josueBarretogit/manga-tui/blob/d0fcc714e0e2ddf885d6f7e1ef61dbb75a29a86e/README.md",
      "stars": 959,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:18.857Z"
    },
    {
      "slug": "karimknaebel-turm",
      "name": "turm",
      "repo": "karimknaebel/turm",
      "category": "Terminal utilities",
      "command": "turm",
      "useCase": "TUI for the Slurm Workload Manager",
      "description": "TUI for the Slurm Workload Manager",
      "agentUse": "Invoke turm from a shell for the documented use case: TUI for the Slurm Workload Manager",
      "features": [
        "Command-line interface"
      ],
      "example": "turm --me --sort=-id --states=ALL",
      "website": "https://github.com/karimknaebel/turm",
      "docs": "https://github.com/karimknaebel/turm/blob/4e648dbd500674a55277fd7dfe3357d56228c759/README.md",
      "stars": 521,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:19.222Z"
    },
    {
      "slug": "jrnxf-thokr",
      "name": "thokr",
      "repo": "jrnxf/thokr",
      "category": "Terminal utilities",
      "command": "thokr",
      "useCase": "✨ sleek typing tui with visualized results and historical logging",
      "description": "✨ sleek typing tui with visualized results and historical logging",
      "agentUse": "Invoke thokr from a shell for the documented use case: ✨ sleek typing tui with visualized results and historical logging",
      "features": [
        "Command-line interface"
      ],
      "example": "thokr -w 100",
      "website": "https://github.com/jrnxf/thokr",
      "docs": "https://github.com/jrnxf/thokr/blob/0ebf43b7b1938bfbedddc4fe7ea7f796b1e241e1/README.md",
      "stars": 605,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:19.569Z"
    },
    {
      "slug": "yassinebridi-serpl",
      "name": "serpl",
      "repo": "yassinebridi/serpl",
      "category": "Code search",
      "command": "serpl",
      "useCase": "A simple terminal UI for search and replace, ala VS Code.",
      "description": "A simple terminal UI for search and replace, ala VS Code.",
      "agentUse": "Invoke serpl from a shell for the documented use case: A simple terminal UI for search and replace, ala VS Code.",
      "features": [
        "Command-line interface"
      ],
      "example": "serpl --project-root /path/to/project",
      "website": "https://github.com/yassinebridi/serpl",
      "docs": "https://github.com/yassinebridi/serpl/blob/aff9a23223b51b320b6d1f3143f67261c339f4b8/README.md",
      "stars": 866,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:19.757Z"
    },
    {
      "slug": "ccgauche-ytermusic",
      "name": "ytermusic",
      "repo": "ccgauche/ytermusic",
      "category": "Terminal utilities",
      "command": "ytermusic",
      "useCase": "An in terminal youtube music client with focus on privacy, simplicity and performance",
      "description": "An in terminal youtube music client with focus on privacy, simplicity and performance",
      "agentUse": "Invoke ytermusic from a shell for the documented use case: An in terminal youtube music client with focus on privacy, simplicity and performance",
      "features": [
        "Command-line interface"
      ],
      "example": "ytermusic --fix-db",
      "website": "https://github.com/ccgauche/ytermusic",
      "docs": "https://github.com/ccgauche/ytermusic/blob/0663348365ebf5a5ebb354ecc6544b142c5c478b/README.md",
      "stars": 697,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:40:20.236Z"
    },
    {
      "slug": "juftin-browsr",
      "name": "browsr",
      "repo": "juftin/browsr",
      "category": "Files & documents",
      "command": "browsr",
      "useCase": "🗂️ a pleasant file explorer in your terminal supporting all filesystems",
      "description": "🗂️ a pleasant file explorer in your terminal supporting all filesystems",
      "agentUse": "Invoke browsr from a shell for the documented use case: 🗂️ a pleasant file explorer in your terminal supporting all filesystems",
      "features": [
        "Command-line interface"
      ],
      "example": "browsr github://juftin:browsr",
      "website": "https://github.com/juftin/browsr",
      "docs": "https://github.com/juftin/browsr/blob/e2423d837c4cb67a3e82152140f16386d967e5bd/README.md",
      "stars": 649,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:20.511Z"
    },
    {
      "slug": "max-niederman-ttyper",
      "name": "ttyper",
      "repo": "max-niederman/ttyper",
      "category": "Testing & quality",
      "command": "ttyper",
      "useCase": "Terminal-based typing test.",
      "description": "Terminal-based typing test.",
      "agentUse": "Invoke ttyper from a shell for the documented use case: Terminal-based typing test.",
      "features": [
        "Command-line interface"
      ],
      "example": "ttyper 1.6.1",
      "website": "https://github.com/max-niederman/ttyper",
      "docs": "https://github.com/max-niederman/ttyper/blob/e218bad9d5c546ff31c1b2a141a42c2eebf50d23/README.md",
      "stars": 1622,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:20.772Z"
    },
    {
      "slug": "zdk-lowfat",
      "name": "lowfat",
      "repo": "zdk/lowfat",
      "category": "Agents & models",
      "command": "lowfat",
      "useCase": "lowfat - slim your command output. strips noise, saves tokens.",
      "description": "lowfat - slim your command output. strips noise, saves tokens.",
      "agentUse": "Invoke lowfat from a shell for the documented use case: lowfat - slim your command output. strips noise, saves tokens.",
      "features": [
        "Command-line interface"
      ],
      "example": "lowfat git status",
      "website": "https://github.com/zdk/lowfat",
      "docs": "https://github.com/zdk/lowfat/blob/3a0de90cce463a4f5d9c968774507097570b9270/README.md",
      "stars": 590,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:40:21.012Z"
    },
    {
      "slug": "promptdriven-pdd",
      "name": "pdd",
      "repo": "promptdriven/pdd",
      "category": "Files & documents",
      "command": "pdd",
      "useCase": " Prompt Driven Development (PDD): The Last Programming Language™. Prompt files are source; code is generated output.",
      "description": " Prompt Driven Development (PDD): The Last Programming Language™. Prompt files are source; code is generated output.",
      "agentUse": "Invoke pdd from a shell for the documented use case:  Prompt Driven Development (PDD): The Last Programming Language™. Prompt files are source; code is generated output.",
      "features": [
        "Command-line interface"
      ],
      "example": "pdd checkup demo/prompts/prompt_lint_python.prompt --apply",
      "website": "https://github.com/promptdriven/pdd",
      "docs": "https://github.com/promptdriven/pdd/blob/d6730c73bb604da19c496d36263a22a46d96aa22/demo/README.md",
      "stars": 1333,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:21.545Z"
    },
    {
      "slug": "vercel-labs-opensrc",
      "name": "opensrc",
      "repo": "vercel-labs/opensrc",
      "category": "Agents & models",
      "command": "opensrc",
      "useCase": "Fetch source code for npm packages to give AI coding agents deeper context",
      "description": "Fetch source code for npm packages to give AI coding agents deeper context",
      "agentUse": "Invoke opensrc from a shell for the documented use case: Fetch source code for npm packages to give AI coding agents deeper context",
      "features": [
        "Command-line interface"
      ],
      "example": "opensrc path",
      "website": "https://github.com/vercel-labs/opensrc",
      "docs": "https://github.com/vercel-labs/opensrc/blob/b51de60867e806da1839b33dd29c29424f12521b/README.md",
      "stars": 3044,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:40:21.796Z"
    },
    {
      "slug": "fast-editor-lynkr",
      "name": "Lynkr",
      "repo": "Fast-Editor/Lynkr",
      "category": "Agents & models",
      "command": "lynkr",
      "useCase": "Streamline your workflow with Lynkr, a CLI tool that acts as an HTTP proxy for efficient code interactions using Claude Code CLI.",
      "description": "Streamline your workflow with Lynkr, a CLI tool that acts as an HTTP proxy for efficient code interactions using Claude Code CLI.",
      "agentUse": "Invoke lynkr from a shell for the documented use case: Streamline your workflow with Lynkr, a CLI tool that acts as an HTTP proxy for efficient code interactions using Claude Code CLI.",
      "features": [
        "Command-line interface"
      ],
      "example": "lynkr wrap claude",
      "website": "https://github.com/Fast-Editor/Lynkr",
      "docs": "https://github.com/Fast-Editor/Lynkr/blob/23cc328c1838451b931309593a55fc6379d8ff24/README.md",
      "stars": 643,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:40:22.018Z"
    },
    {
      "slug": "xiufengsun-tokentracker",
      "name": "TokenTracker",
      "repo": "xiufengsun/TokenTracker",
      "category": "Terminal utilities",
      "command": "tracker",
      "useCase": "Local-first AI token usage & cost tracker for 31 coding tools incl. Claude Code, Codex, Cursor, Gemini & DeepSeek Harness—with native apps. Never reads prompts.",
      "description": "Local-first AI token usage & cost tracker for 31 coding tools incl. Claude Code, Codex, Cursor, Gemini & DeepSeek Harness—with native apps. Never reads prompts.",
      "agentUse": "Invoke tracker from a shell for the documented use case: Local-first AI token usage & cost tracker for 31 coding tools incl. Claude Code, Codex, Cursor, Gemini & DeepSeek Harness—with native apps. Never reads prompts.",
      "features": [
        "Command-line interface"
      ],
      "example": "tracker serve",
      "website": "https://github.com/xiufengsun/TokenTracker",
      "docs": "https://github.com/xiufengsun/TokenTracker/blob/e889dc3b0507c17ecda9dfa26fe2fa312a8d945d/TokenTrackerWin/README.md",
      "stars": 2330,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:22.509Z"
    },
    {
      "slug": "manojmallick-sigmap",
      "name": "sigmap",
      "repo": "manojmallick/sigmap",
      "category": "Agents & models",
      "command": "sigmap",
      "useCase": "~97% token reduction for AI coding sessions — zero deps, 33 languages, MCP server",
      "description": "~97% token reduction for AI coding sessions — zero deps, 33 languages, MCP server",
      "agentUse": "Invoke sigmap from a shell for the documented use case: ~97% token reduction for AI coding sessions — zero deps, 33 languages, MCP server",
      "features": [
        "Command-line interface"
      ],
      "example": "sigmap --mcp",
      "website": "https://github.com/manojmallick/sigmap",
      "docs": "https://github.com/manojmallick/sigmap/blob/03d5008bc1e73d36efa7a3f8640493261c680a87/README.md",
      "stars": 649,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:22.880Z"
    },
    {
      "slug": "eli64s-readme-ai",
      "name": "readme-ai",
      "repo": "eli64s/readme-ai",
      "category": "Files & documents",
      "command": "readmeai",
      "useCase": "README file generator, powered by AI.",
      "description": "README file generator, powered by AI.",
      "agentUse": "Invoke readmeai from a shell for the documented use case: README file generator, powered by AI.",
      "features": [
        "Command-line interface"
      ],
      "example": "readmeai 1.0.0",
      "website": "https://github.com/eli64s/readme-ai",
      "docs": "https://github.com/eli64s/readme-ai/blob/6f507b5f87795799649cfe5eb78d8644f8c2eac8/README.md",
      "stars": 3017,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:23.133Z"
    },
    {
      "slug": "ojuschugh1-sqz",
      "name": "sqz",
      "repo": "ojuschugh1/sqz",
      "category": "Agents & models",
      "command": "sqz",
      "useCase": "Compress LLM context to save tokens and reduce costs",
      "description": "Compress LLM context to save tokens and reduce costs",
      "agentUse": "Invoke sqz from a shell for the documented use case: Compress LLM context to save tokens and reduce costs",
      "features": [
        "Command-line interface"
      ],
      "example": "sqz gain",
      "website": "https://github.com/ojuschugh1/sqz",
      "docs": "https://github.com/ojuschugh1/sqz/blob/9461782e6b5998bda68b49c92c864cf4900848b2/README.md",
      "stars": 680,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:40:23.333Z"
    },
    {
      "slug": "liaohch3-claude-tap",
      "name": "claude-tap",
      "repo": "liaohch3/claude-tap",
      "category": "Agents & models",
      "command": "claude-tap",
      "useCase": "Intercept and inspect Coding Agent API traffic from Claude Code, Codex CLI, Gemini CLI, Cursor CLI, OpenCode, Kimi/Kimi Code, Pi, and Hermes in a local trace viewer.",
      "description": "Intercept and inspect Coding Agent API traffic from Claude Code, Codex CLI, Gemini CLI, Cursor CLI, OpenCode, Kimi/Kimi Code, Pi, and Hermes in a local trace viewer.",
      "agentUse": "Invoke claude-tap from a shell for the documented use case: Intercept and inspect Coding Agent API traffic from Claude Code, Codex CLI, Gemini CLI, Cursor CLI, OpenCode, Kimi/Kimi Code, Pi, and Hermes in a local trace viewer.",
      "features": [
        "Command-line interface"
      ],
      "example": "claude-tap --tap-no-live",
      "website": "https://github.com/liaohch3/claude-tap",
      "docs": "https://github.com/liaohch3/claude-tap/blob/a05e5582a5ab79314fef02244091da776badc707/README.md",
      "stars": 3384,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:24.083Z"
    },
    {
      "slug": "micahkepe-jsongrep",
      "name": "jsongrep",
      "repo": "micahkepe/jsongrep",
      "category": "Data & APIs",
      "command": "jg",
      "useCase": "A path query language for JSON, YAML, TOML, and other serialization formats.",
      "description": "A path query language for JSON, YAML, TOML, and other serialization formats.",
      "agentUse": "Invoke jg from a shell for the documented use case: A path query language for JSON, YAML, TOML, and other serialization formats.",
      "features": [
        "Command-line interface"
      ],
      "example": "jg 'dependencies.*.version' Cargo.toml",
      "website": "https://github.com/micahkepe/jsongrep",
      "docs": "https://github.com/micahkepe/jsongrep/blob/2c913fa21c2a264311ff8b1c44ed5fd4f68363e5/README.md",
      "stars": 678,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:24.274Z"
    },
    {
      "slug": "afc163-fanyi",
      "name": "fanyi",
      "repo": "afc163/fanyi",
      "category": "Terminal utilities",
      "command": "fy",
      "useCase": "A 🇨🇳 and 🇺🇸 translator in your command line",
      "description": "A 🇨🇳 and 🇺🇸 translator in your command line",
      "agentUse": "Invoke fy from a shell for the documented use case: A 🇨🇳 and 🇺🇸 translator in your command line",
      "features": [
        "Command-line interface"
      ],
      "example": "fy word",
      "website": "https://github.com/afc163/fanyi",
      "docs": "https://github.com/afc163/fanyi/blob/c853e6bc9bedef2eb92d948816118f311cd4cacd/README.md",
      "stars": 1554,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:24.513Z"
    },
    {
      "slug": "commitizen-cz-cli",
      "name": "cz-cli",
      "repo": "commitizen/cz-cli",
      "category": "Git & collaboration",
      "command": "commitizen",
      "useCase": "The commitizen command line utility. #BlackLivesMatter",
      "description": "The commitizen command line utility. #BlackLivesMatter",
      "agentUse": "Invoke commitizen from a shell for the documented use case: The commitizen command line utility. #BlackLivesMatter",
      "features": [
        "Command-line interface"
      ],
      "example": "commitizen init cz-conventional-changelog --save-dev --save-exact",
      "website": "https://github.com/commitizen/cz-cli",
      "docs": "https://github.com/commitizen/cz-cli/blob/1a8c49c02c9d52d1b4ef8cdabefb538088ddea03/README.md",
      "stars": 17504,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:25.034Z"
    },
    {
      "slug": "haidaram-ansible-playbook-grapher",
      "name": "ansible-playbook-grapher",
      "repo": "haidaraM/ansible-playbook-grapher",
      "category": "Terminal utilities",
      "command": "ansible-playbook-grapher",
      "useCase": "A command line tool to create a graph representing your Ansible playbook tasks and roles",
      "description": "A command line tool to create a graph representing your Ansible playbook tasks and roles",
      "agentUse": "Invoke ansible-playbook-grapher from a shell for the documented use case: A command line tool to create a graph representing your Ansible playbook tasks and roles",
      "features": [
        "Command-line interface"
      ],
      "example": "ansible-playbook-grapher tests/fixtures/example.yml",
      "website": "https://github.com/haidaraM/ansible-playbook-grapher",
      "docs": "https://github.com/haidaraM/ansible-playbook-grapher/blob/3bf87a820b939c74301213fb4667fbbf043c2d0e/README.md",
      "stars": 767,
      "license": "GPL-3.0",
      "checkedAt": "2026-12-06T15:40:25.512Z"
    },
    {
      "slug": "abey79-vpype",
      "name": "vpype",
      "repo": "abey79/vpype",
      "category": "Files & documents",
      "command": "vpype",
      "useCase": "The Swiss-Army-knife command-line tool for plotter vector graphics.",
      "description": "The Swiss-Army-knife command-line tool for plotter vector graphics.",
      "agentUse": "Invoke vpype from a shell for the documented use case: The Swiss-Army-knife command-line tool for plotter vector graphics.",
      "features": [
        "Command-line interface"
      ],
      "example": "vpype -I examples/grid.vpy",
      "website": "https://github.com/abey79/vpype",
      "docs": "https://github.com/abey79/vpype/blob/e593ff05c2b13e48be2b3aa10e1c8d71c1b21dc0/README.md",
      "stars": 990,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:25.773Z"
    },
    {
      "slug": "jkfran-killport",
      "name": "killport",
      "repo": "jkfran/killport",
      "category": "Terminal utilities",
      "command": "killport",
      "useCase": "A command-line tool to kill processes and containers running on specified ports.",
      "description": "A command-line tool to kill processes and containers running on specified ports.",
      "agentUse": "Invoke killport from a shell for the documented use case: A command-line tool to kill processes and containers running on specified ports.",
      "features": [
        "Command-line interface"
      ],
      "example": "killport 8080",
      "website": "https://github.com/jkfran/killport",
      "docs": "https://github.com/jkfran/killport/blob/ca21e877444391b0dfd4846865c545e8f2068533/README.md",
      "stars": 1842,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:26.173Z"
    },
    {
      "slug": "orhun-menyoki",
      "name": "menyoki",
      "repo": "orhun/menyoki",
      "category": "Terminal utilities",
      "command": "menyoki",
      "useCase": "Screen{shot,cast} and perform ImageOps on the command line 🌱 🏞️",
      "description": "Screen{shot,cast} and perform ImageOps on the command line 🌱 🏞️",
      "agentUse": "Invoke menyoki from a shell for the documented use case: Screen{shot,cast} and perform ImageOps on the command line 🌱 🏞️",
      "features": [
        "Command-line interface"
      ],
      "example": "menyoki - image analysis report",
      "website": "https://github.com/orhun/menyoki",
      "docs": "https://github.com/orhun/menyoki/blob/1183d7e66956f66fb12e7410cc151ccbe83f7055/README.md",
      "stars": 676,
      "license": "GPL-3.0",
      "checkedAt": "2026-12-06T15:40:26.394Z"
    },
    {
      "slug": "textualize-rich-cli",
      "name": "rich-cli",
      "repo": "Textualize/rich-cli",
      "category": "Files & documents",
      "command": "rich",
      "useCase": "Rich-cli is a command line toolbox for fancy output in the terminal",
      "description": "Rich-cli is a command line toolbox for fancy output in the terminal",
      "agentUse": "Invoke rich from a shell for the documented use case: Rich-cli is a command line toolbox for fancy output in the terminal",
      "features": [
        "Command-line interface"
      ],
      "example": "rich loop.py",
      "website": "https://github.com/Textualize/rich-cli",
      "docs": "https://github.com/Textualize/rich-cli/blob/46f4d2469097be395558768714a5f07ebccf1412/README.md",
      "stars": 3782,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:26.594Z"
    },
    {
      "slug": "tldr-pages-tldr-python-client",
      "name": "tldr-python-client",
      "repo": "tldr-pages/tldr-python-client",
      "category": "Terminal utilities",
      "command": "tldr",
      "useCase": "Official Python command-line client for tldr pages 🐍.",
      "description": "Official Python command-line client for tldr pages 🐍.",
      "agentUse": "Invoke tldr from a shell for the documented use case: Official Python command-line client for tldr pages 🐍.",
      "features": [
        "Command-line interface"
      ],
      "example": "tldr --clear-cache",
      "website": "https://github.com/tldr-pages/tldr-python-client",
      "docs": "https://github.com/tldr-pages/tldr-python-client/blob/85eda9793fff693caf0b5c9099950b6b1aec9982/README.md",
      "stars": 760,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:26.812Z"
    },
    {
      "slug": "glomatico-gamdl",
      "name": "gamdl",
      "repo": "glomatico/gamdl",
      "category": "Terminal utilities",
      "command": "gamdl",
      "useCase": "A command-line app for downloading Apple Music songs, music videos and post videos.",
      "description": "A command-line app for downloading Apple Music songs, music videos and post videos.",
      "agentUse": "Invoke gamdl from a shell for the documented use case: A command-line app for downloading Apple Music songs, music videos and post videos.",
      "features": [
        "Command-line interface"
      ],
      "example": "gamdl \"https://music.apple.com/us/album/never-gonna-give-you-up-2022-remaster/1624945511?i=1624945512\"",
      "website": "https://github.com/glomatico/gamdl",
      "docs": "https://github.com/glomatico/gamdl/blob/478c3f26464b499f3a6b875c4ceb1d3c9fc2eefc/README.md",
      "stars": 2806,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:27.045Z"
    },
    {
      "slug": "ttytm-wthrr-the-weathercrab",
      "name": "wthrr-the-weathercrab",
      "repo": "ttytm/wthrr-the-weathercrab",
      "category": "Terminal utilities",
      "command": "wthrr",
      "useCase": "🌞 🦀 🌙 Weather companion for the terminal. Rust app. ",
      "description": "🌞 🦀 🌙 Weather companion for the terminal. Rust app. ",
      "agentUse": "Invoke wthrr from a shell for the documented use case: 🌞 🦀 🌙 Weather companion for the terminal. Rust app. ",
      "features": [
        "Command-line interface"
      ],
      "example": "wthrr melbourne",
      "website": "https://github.com/ttytm/wthrr-the-weathercrab",
      "docs": "https://github.com/ttytm/wthrr-the-weathercrab/blob/8c71fe8930f534f12ad66e0bcb119667717e2a0f/README.md",
      "stars": 501,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:27.486Z"
    },
    {
      "slug": "usewhale-whale",
      "name": "Whale",
      "repo": "usewhale/Whale",
      "category": "Agents & models",
      "command": "whale",
      "useCase": "Whale — blazingly fast, terminal-first AI coding agent for DeepSeek. ~98% prompt cache hit rate, 1M context, MCP tools, dynamic workflows.",
      "description": "Whale — blazingly fast, terminal-first AI coding agent for DeepSeek. ~98% prompt cache hit rate, 1M context, MCP tools, dynamic workflows.",
      "agentUse": "Invoke whale from a shell for the documented use case: Whale — blazingly fast, terminal-first AI coding agent for DeepSeek. ~98% prompt cache hit rate, 1M context, MCP tools, dynamic workflows.",
      "features": [
        "Command-line interface"
      ],
      "example": "whale setup",
      "website": "https://github.com/usewhale/Whale",
      "docs": "https://github.com/usewhale/Whale/blob/676a0a228882c457ff4dc00d9d285d972aea4a43/README.md",
      "stars": 933,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:27.730Z"
    },
    {
      "slug": "sassman-t-rec-rs",
      "name": "t-rec-rs",
      "repo": "sassman/t-rec-rs",
      "category": "Terminal utilities",
      "command": "t-rec",
      "useCase": "Blazingly fast terminal recorder that generates animated gif images for the web written in rust",
      "description": "Blazingly fast terminal recorder that generates animated gif images for the web written in rust",
      "agentUse": "Invoke t-rec from a shell for the documented use case: Blazingly fast terminal recorder that generates animated gif images for the web written in rust",
      "features": [
        "Command-line interface"
      ],
      "example": "t-rec 0.4.3",
      "website": "https://github.com/sassman/t-rec-rs",
      "docs": "https://github.com/sassman/t-rec-rs/blob/c46cbb5bf5b296f36dfc7dbae530b47128364660/README.md",
      "stars": 1259,
      "license": "GPL-3.0",
      "checkedAt": "2026-12-06T15:40:28.071Z"
    },
    {
      "slug": "opendev-to-opendev",
      "name": "opendev",
      "repo": "opendev-to/opendev",
      "category": "Agents & models",
      "command": "opendev",
      "useCase": "Open-Source Coding Agent in the terminal",
      "description": "Open-Source Coding Agent in the terminal",
      "agentUse": "Invoke opendev from a shell for the documented use case: Open-Source Coding Agent in the terminal",
      "features": [
        "Command-line interface"
      ],
      "example": "opendev run ui",
      "website": "https://github.com/opendev-to/opendev",
      "docs": "https://github.com/opendev-to/opendev/blob/d32c660e4eed1a8e988d1fd58da88e41ba641d08/README.md",
      "stars": 856,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:28.473Z"
    },
    {
      "slug": "dtnewman-zev",
      "name": "zev",
      "repo": "dtnewman/zev",
      "category": "Agents & models",
      "command": "zev",
      "useCase": "A simple CLI tool to help you remember terminal commands",
      "description": "A simple CLI tool to help you remember terminal commands",
      "agentUse": "Invoke zev from a shell for the documented use case: A simple CLI tool to help you remember terminal commands",
      "features": [
        "Command-line interface"
      ],
      "example": "zev 'show all running python processes'",
      "website": "https://github.com/dtnewman/zev",
      "docs": "https://github.com/dtnewman/zev/blob/af4f098d8805226fde5f8f15ea2cb540f8293128/README.md",
      "stars": 723,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:28.687Z"
    },
    {
      "slug": "lsd-rs-lsd",
      "name": "lsd",
      "repo": "lsd-rs/lsd",
      "category": "Terminal utilities",
      "command": "lsd",
      "useCase": "The next gen ls command",
      "description": "The next gen ls command",
      "agentUse": "Invoke lsd from a shell for the documented use case: The next gen ls command",
      "features": [
        "Command-line interface"
      ],
      "example": "lsd --icon never --ignore-config",
      "website": "https://github.com/lsd-rs/lsd",
      "docs": "https://github.com/lsd-rs/lsd/blob/4b6c14a110fe0fd544ec0204501b5fd3a5d6218f/README.md",
      "stars": 16428,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:40:29.134Z"
    },
    {
      "slug": "lsof-org-lsof",
      "name": "lsof",
      "repo": "lsof-org/lsof",
      "category": "Files & documents",
      "command": "lsof",
      "useCase": "LiSt Open Files",
      "description": "LiSt Open Files",
      "agentUse": "Invoke lsof from a shell for the documented use case: LiSt Open Files",
      "features": [
        "Command-line interface"
      ],
      "example": "lsof -p 18083",
      "website": "https://github.com/lsof-org/lsof",
      "docs": "https://github.com/lsof-org/lsof/blob/1ebf257c64db1b2ece5e4d5e922ed711c692f161/README.md",
      "stars": 580,
      "license": null,
      "checkedAt": "2026-12-06T15:40:29.358Z"
    },
    {
      "slug": "dannote-figma-use",
      "name": "figma-use",
      "repo": "dannote/figma-use",
      "category": "Terminal utilities",
      "command": "figma-use",
      "useCase": "Control Figma from the command line. Full read/write access for AI agents — create shapes, text, components, set styles, export images. 100+ commands.",
      "description": "Control Figma from the command line. Full read/write access for AI agents — create shapes, text, components, set styles, export images. 100+ commands.",
      "agentUse": "Invoke figma-use from a shell for the documented use case: Control Figma from the command line. Full read/write access for AI agents — create shapes, text, components, set styles, export images. 100+ commands.",
      "features": [
        "Command-line interface"
      ],
      "example": "figma-use set layout 1:23 --mode GRID --cols \"1fr 1fr 1fr\" --gap 16",
      "website": "https://github.com/dannote/figma-use",
      "docs": "https://github.com/dannote/figma-use/blob/7bfa9ba3ea7c56c5c8ca6cd5085c6e56a0735027/README.md",
      "stars": 615,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:29.545Z"
    },
    {
      "slug": "openresty-luajit2",
      "name": "luajit2",
      "repo": "openresty/luajit2",
      "category": "Terminal utilities",
      "command": "luajit",
      "useCase": "OpenResty's Branch of LuaJIT 2",
      "description": "OpenResty's Branch of LuaJIT 2",
      "agentUse": "Invoke luajit from a shell for the documented use case: OpenResty's Branch of LuaJIT 2",
      "features": [
        "Command-line interface"
      ],
      "example": "luajit -bl a.lua'",
      "website": "https://github.com/openresty/luajit2",
      "docs": "https://github.com/openresty/luajit2/blob/f75bf45e8b869a8ee4562ab0183322c3ebf2d9f3/README.md",
      "stars": 1461,
      "license": null,
      "checkedAt": "2026-12-06T15:40:29.913Z"
    },
    {
      "slug": "lycheeverse-lychee",
      "name": "lychee",
      "repo": "lycheeverse/lychee",
      "category": "Files & documents",
      "command": "lychee",
      "useCase": "⚡ Fast, async, stream-based link checker written in Rust. Finds broken URLs and mail addresses inside Markdown, HTML, reStructuredText, websites and more!",
      "description": "⚡ Fast, async, stream-based link checker written in Rust. Finds broken URLs and mail addresses inside Markdown, HTML, reStructuredText, websites and more!",
      "agentUse": "Invoke lychee from a shell for the documented use case: ⚡ Fast, async, stream-based link checker written in Rust. Finds broken URLs and mail addresses inside Markdown, HTML, reStructuredText, websites and more!",
      "features": [
        "Command-line interface"
      ],
      "example": "lychee .",
      "website": "https://github.com/lycheeverse/lychee",
      "docs": "https://github.com/lycheeverse/lychee/blob/694caf580f2bd7c4497565ca8f26f4dcd8d5da6d/README.md",
      "stars": 4184,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:40:30.344Z"
    },
    {
      "slug": "waydabber-m1ddc",
      "name": "m1ddc",
      "repo": "waydabber/m1ddc",
      "category": "Terminal utilities",
      "command": "m1ddc",
      "useCase": "This little tool controls external displays (connected via USB-C/DisplayPort Alt Mode) using DDC/CI on Apple Silicon Macs. Useful to embed in various scripts.",
      "description": "This little tool controls external displays (connected via USB-C/DisplayPort Alt Mode) using DDC/CI on Apple Silicon Macs. Useful to embed in various scripts.",
      "agentUse": "Invoke m1ddc from a shell for the documented use case: This little tool controls external displays (connected via USB-C/DisplayPort Alt Mode) using DDC/CI on Apple Silicon Macs. Useful to embed in various scripts.",
      "features": [
        "Command-line interface"
      ],
      "example": "m1ddc set contrast 5",
      "website": "https://github.com/waydabber/m1ddc",
      "docs": "https://github.com/waydabber/m1ddc/blob/04d949794102eb8df01ad3681afff6464a3eede2/README.md",
      "stars": 787,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:31.000Z"
    },
    {
      "slug": "lra-mackup",
      "name": "mackup",
      "repo": "lra/mackup",
      "category": "Files & documents",
      "command": "mackup",
      "useCase": "Backup and keep your application settings in sync.",
      "description": "Backup and keep your application settings in sync.",
      "agentUse": "Invoke mackup from a shell for the documented use case: Backup and keep your application settings in sync.",
      "features": [
        "Command-line interface"
      ],
      "example": "mackup backup",
      "website": "https://github.com/lra/mackup",
      "docs": "https://github.com/lra/mackup/blob/9fc154052c2b026e4e912ef73fb6d396e4993699/README.md",
      "stars": 15363,
      "license": "GPL-3.0",
      "checkedAt": "2026-12-06T15:40:31.217Z"
    },
    {
      "slug": "soxoj-maigret",
      "name": "maigret",
      "repo": "soxoj/maigret",
      "category": "Terminal utilities",
      "command": "maigret",
      "useCase": "🕵️‍♂️ Collect a dossier on a person by username from 6K websites",
      "description": "🕵️‍♂️ Collect a dossier on a person by username from 6K websites",
      "agentUse": "Invoke maigret from a shell for the documented use case: 🕵️‍♂️ Collect a dossier on a person by username from 6K websites",
      "features": [
        "Command-line interface"
      ],
      "example": "maigret username",
      "website": "https://github.com/soxoj/maigret",
      "docs": "https://github.com/soxoj/maigret/blob/38bbf5cc735439bb0a3c8d8d60e4f900ade7cf96/README.md",
      "stars": 41636,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:31.654Z"
    },
    {
      "slug": "kovetskiy-mark",
      "name": "mark",
      "repo": "kovetskiy/mark",
      "category": "Git & collaboration",
      "command": "mark",
      "useCase": "Sync your markdown files with Confluence pages.",
      "description": "Sync your markdown files with Confluence pages.",
      "agentUse": "Invoke mark from a shell for the documented use case: Sync your markdown files with Confluence pages.",
      "features": [
        "Command-line interface"
      ],
      "example": "mark --features=mermaid --features=mention --features=frontmatter",
      "website": "https://github.com/kovetskiy/mark",
      "docs": "https://github.com/kovetskiy/mark/blob/2d69a795ecd0073abad5d4f2670c681b1137988e/README.md",
      "stars": 1623,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:40:31.873Z"
    },
    {
      "slug": "arcangel0-eva",
      "name": "EVA",
      "repo": "ARCANGEL0/EVA",
      "category": "Agents & models",
      "command": "eva",
      "useCase": "EVA is an AI-assisted penetration testing agent that enhances offensive security workflows by providing structured attack guidance, contextual analysis, and multi-backend AI integration.",
      "description": "EVA is an AI-assisted penetration testing agent that enhances offensive security workflows by providing structured attack guidance, contextual analysis, and multi-backend AI integration.",
      "agentUse": "Invoke eva from a shell for the documented use case: EVA is an AI-assisted penetration testing agent that enhances offensive security workflows by providing structured attack guidance, contextual analysis, and multi-backend AI integration.",
      "features": [
        "Command-line interface"
      ],
      "example": "eva --config",
      "website": "https://github.com/ARCANGEL0/EVA",
      "docs": "https://github.com/ARCANGEL0/EVA/blob/3651649b955103e0ea044106bb218ca7ab4c546a/README.md",
      "stars": 547,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:32.474Z"
    },
    {
      "slug": "enulus-openpackage",
      "name": "OpenPackage",
      "repo": "enulus/OpenPackage",
      "category": "Agents & models",
      "command": "opkg",
      "useCase": "The open, universal, coding agent skills, agents, rules, and commands organizer and package manager.",
      "description": "The open, universal, coding agent skills, agents, rules, and commands organizer and package manager.",
      "agentUse": "Invoke opkg from a shell for the documented use case: The open, universal, coding agent skills, agents, rules, and commands organizer and package manager.",
      "features": [
        "Command-line interface"
      ],
      "example": "opkg new",
      "website": "https://github.com/enulus/OpenPackage",
      "docs": "https://github.com/enulus/OpenPackage/blob/399187d6cc4f4c86391fa07ff23b5387f898d2bf/specs/README.md",
      "stars": 620,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:40:32.987Z"
    },
    {
      "slug": "afshinm-zerobox",
      "name": "zerobox",
      "repo": "afshinm/zerobox",
      "category": "Agents & models",
      "command": "zerobox",
      "useCase": "Lightweight, cross-platform process sandboxing powered by OpenAI Codex's runtime. Sandbox any command with file, network, and credential controls.",
      "description": "Lightweight, cross-platform process sandboxing powered by OpenAI Codex's runtime. Sandbox any command with file, network, and credential controls.",
      "agentUse": "Invoke zerobox from a shell for the documented use case: Lightweight, cross-platform process sandboxing powered by OpenAI Codex's runtime. Sandbox any command with file, network, and credential controls.",
      "features": [
        "Command-line interface"
      ],
      "example": "zerobox --allow-write=. -- node script.js",
      "website": "https://github.com/afshinm/zerobox",
      "docs": "https://github.com/afshinm/zerobox/blob/9a7affd6c68fb2541c7c709559c40e08ba0a1872/README.md",
      "stars": 734,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:40:33.382Z"
    },
    {
      "slug": "kaifcodec-ytconverter",
      "name": "ytconverter",
      "repo": "kaifcodec/ytconverter",
      "category": "Terminal utilities",
      "command": "ytconverter",
      "useCase": "The ytconverter is a CLI tool for downloading YouTube videos in various format directly from the terminal. It leverages popular libraries (yt-dlp) and frameworks within the Python ecosystem to handle video downloading, format conversion, metadata handling and many more!",
      "description": "The ytconverter is a CLI tool for downloading YouTube videos in various format directly from the terminal. It leverages popular libraries (yt-dlp) and frameworks within the Python ecosystem to handle video downloading, format conversion, metadata handling and many more!",
      "agentUse": "Invoke ytconverter from a shell for the documented use case: The ytconverter is a CLI tool for downloading YouTube videos in various format directly from the terminal. It leverages popular libraries (yt-dlp) and frameworks within the Python ecosystem to handle video downloading, format conversion, metadata handling and many more!",
      "features": [
        "Command-line interface"
      ],
      "example": "ytconverter -S",
      "website": "https://github.com/kaifcodec/ytconverter",
      "docs": "https://github.com/kaifcodec/ytconverter/blob/a5017652d358cc939db98232002b2e0754c091fe/README.md",
      "stars": 690,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:33.622Z"
    },
    {
      "slug": "glomatico-votify",
      "name": "votify",
      "repo": "glomatico/votify",
      "category": "Terminal utilities",
      "command": "votify",
      "useCase": "A command-line app for downloading songs, podcasts and videos from Spotify.",
      "description": "A command-line app for downloading songs, podcasts and videos from Spotify.",
      "agentUse": "Invoke votify from a shell for the documented use case: A command-line app for downloading songs, podcasts and videos from Spotify.",
      "features": [
        "Command-line interface"
      ],
      "example": "votify \"https://open.spotify.com/track/18gqCQzqYb0zvurQPlRkpo\"",
      "website": "https://github.com/glomatico/votify",
      "docs": "https://github.com/glomatico/votify/blob/db14e4d1aa01456e0ec3b55d6f7268787ba2e2c4/README.md",
      "stars": 948,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:33.849Z"
    },
    {
      "slug": "ferrislucas-promptr",
      "name": "promptr",
      "repo": "ferrislucas/promptr",
      "category": "Terminal utilities",
      "command": "promptr",
      "useCase": "Promptr is a CLI tool that applies plain language instructions to the filesystem. Instructions can utilize a liquidjs based templating system. Use cases include refactoring, code generation, and experimentation.",
      "description": "Promptr is a CLI tool that applies plain language instructions to the filesystem. Instructions can utilize a liquidjs based templating system. Use cases include refactoring, code generation, and experimentation.",
      "agentUse": "Invoke promptr from a shell for the documented use case: Promptr is a CLI tool that applies plain language instructions to the filesystem. Instructions can utilize a liquidjs based templating system. Use cases include refactoring, code generation, and experimentation.",
      "features": [
        "Command-line interface"
      ],
      "example": "promptr -p my_prompt.txt",
      "website": "https://github.com/ferrislucas/promptr",
      "docs": "https://github.com/ferrislucas/promptr/blob/1459f515ff27905e53df0291ffd72664e3ee10d1/README.md",
      "stars": 953,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:34.107Z"
    },
    {
      "slug": "str4d-age-plugin-yubikey",
      "name": "age-plugin-yubikey",
      "repo": "str4d/age-plugin-yubikey",
      "category": "Security & secrets",
      "command": "age-plugin-yubikey",
      "useCase": "YubiKey plugin for age",
      "description": "YubiKey plugin for age",
      "agentUse": "Invoke age-plugin-yubikey from a shell for the documented use case: YubiKey plugin for age",
      "features": [
        "Command-line interface"
      ],
      "example": "age-plugin-yubikey --generate",
      "website": "https://github.com/str4d/age-plugin-yubikey",
      "docs": "https://github.com/str4d/age-plugin-yubikey/blob/cafbc75fbd309e6f7ab62749052f98a91a89764e/README.md",
      "stars": 1057,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:40:34.455Z"
    },
    {
      "slug": "svetlitski-fcp",
      "name": "fcp",
      "repo": "Svetlitski/fcp",
      "category": "Files & documents",
      "command": "fcp",
      "useCase": "A significantly faster alternative to the classic Unix cp(1) command, copying large files and directories in a fraction of the time.",
      "description": "A significantly faster alternative to the classic Unix cp(1) command, copying large files and directories in a fraction of the time.",
      "agentUse": "Invoke fcp from a shell for the documented use case: A significantly faster alternative to the classic Unix cp(1) command, copying large files and directories in a fraction of the time.",
      "features": [
        "Command-line interface"
      ],
      "example": "fcp 0.2.1",
      "website": "https://github.com/Svetlitski/fcp",
      "docs": "https://github.com/Svetlitski/fcp/blob/f8db0603ff0fb66d34d3c461b8e6239b72e1cad2/README.md",
      "stars": 865,
      "license": "BSD-3-Clause",
      "checkedAt": "2026-12-06T15:40:34.679Z"
    },
    {
      "slug": "jackwener-xhs-cli",
      "name": "xhs-cli",
      "repo": "jackwener/xhs-cli",
      "category": "Terminal utilities",
      "command": "xhs",
      "useCase": "小红书命令行工具 — 搜索、阅读、点赞、收藏、评论，全在终端完成 | Xiaohongshu CLI",
      "description": "小红书命令行工具 — 搜索、阅读、点赞、收藏、评论，全在终端完成 | Xiaohongshu CLI",
      "agentUse": "Invoke xhs from a shell for the documented use case: 小红书命令行工具 — 搜索、阅读、点赞、收藏、评论，全在终端完成 | Xiaohongshu CLI",
      "features": [
        "Command-line interface"
      ],
      "example": "xhs status",
      "website": "https://github.com/jackwener/xhs-cli",
      "docs": "https://github.com/jackwener/xhs-cli/blob/3ce71415dc0816ebb4c3f547baf6c08fb3d5cb5a/README.md",
      "stars": 711,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:40:35.109Z"
    },
    {
      "slug": "markserv-markserv",
      "name": "markserv",
      "repo": "markserv/markserv",
      "category": "Git & collaboration",
      "command": "markserv",
      "useCase": "🏁  serve markdown as html (GitHub style), index directories, live-reload as you edit",
      "description": "🏁  serve markdown as html (GitHub style), index directories, live-reload as you edit",
      "agentUse": "Invoke markserv from a shell for the documented use case: 🏁  serve markdown as html (GitHub style), index directories, live-reload as you edit",
      "features": [
        "Command-line interface"
      ],
      "example": "markserv README.md",
      "website": "https://github.com/markserv/markserv",
      "docs": "https://github.com/markserv/markserv/blob/f295bf093a79e745af0bf26bcd4a8a08e011eb34/README.md",
      "stars": 639,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:35.552Z"
    },
    {
      "slug": "ynqa-sig",
      "name": "sig",
      "repo": "ynqa/sig",
      "category": "Code search",
      "command": "sig",
      "useCase": "Interactive grep (for streaming)",
      "description": "Interactive grep (for streaming)",
      "agentUse": "Invoke sig from a shell for the documented use case: Interactive grep (for streaming)",
      "features": [
        "Command-line interface"
      ],
      "example": "sig --cmd \"stern --context kind-kind etcd\"",
      "website": "https://github.com/ynqa/sig",
      "docs": "https://github.com/ynqa/sig/blob/e002a10c8334686ab55b4b2e91d442840a6f2923/README.md",
      "stars": 775,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:36.011Z"
    },
    {
      "slug": "noisrucer-girok",
      "name": "girok",
      "repo": "noisrucer/girok",
      "category": "Productivity & communication",
      "command": "girok",
      "useCase": "A powerful and beautiful CLI scheduler",
      "description": "A powerful and beautiful CLI scheduler",
      "agentUse": "Invoke girok from a shell for the documented use case: A powerful and beautiful CLI scheduler",
      "features": [
        "Command-line interface"
      ],
      "example": "girok addtask --help",
      "website": "https://github.com/noisrucer/girok",
      "docs": "https://github.com/noisrucer/girok/blob/f645cdfdab97f31eb8adce9cc434a5e030dc849a/README.md",
      "stars": 503,
      "license": "GPL-3.0",
      "checkedAt": "2026-12-06T15:40:36.245Z"
    },
    {
      "slug": "rtfpessoa-diff2html-cli",
      "name": "diff2html-cli",
      "repo": "rtfpessoa/diff2html-cli",
      "category": "Git & collaboration",
      "command": "diff2html",
      "useCase": "Pretty diff to html javascript cli (diff2html-cli)",
      "description": "Pretty diff to html javascript cli (diff2html-cli)",
      "agentUse": "Invoke diff2html from a shell for the documented use case: Pretty diff to html javascript cli (diff2html-cli)",
      "features": [
        "Command-line interface"
      ],
      "example": "diff2html -i file -- my-file-diff.diff",
      "website": "https://github.com/rtfpessoa/diff2html-cli",
      "docs": "https://github.com/rtfpessoa/diff2html-cli/blob/18add5d220d624022dd24a303c55f4a63547b65b/README.md",
      "stars": 612,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:36.873Z"
    },
    {
      "slug": "zackees-transcribe-anything",
      "name": "transcribe-anything",
      "repo": "zackees/transcribe-anything",
      "category": "Files & documents",
      "command": "transcribe-anything",
      "useCase": "Multi-backend whisper app. Blazing fast. Mac-arm optimized. Easy install. Input a local file or url and this service will transcribe it using Whisper AI. Completely private and Free 🤯🤯🤯",
      "description": "Multi-backend whisper app. Blazing fast. Mac-arm optimized. Easy install. Input a local file or url and this service will transcribe it using Whisper AI. Completely private and Free 🤯🤯🤯",
      "agentUse": "Invoke transcribe-anything from a shell for the documented use case: Multi-backend whisper app. Blazing fast. Mac-arm optimized. Easy install. Input a local file or url and this service will transcribe it using Whisper AI. Completely private and Free 🤯🤯🤯",
      "features": [
        "Command-line interface"
      ],
      "example": "transcribe-anything video.mp4 --device xpu",
      "website": "https://github.com/zackees/transcribe-anything",
      "docs": "https://github.com/zackees/transcribe-anything/blob/4bcdcfb8c15ec3f22dea2b6b3fd311fded47abdc/README.md",
      "stars": 1490,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:37.190Z"
    },
    {
      "slug": "ionic-team-ionic-cli",
      "name": "ionic-cli",
      "repo": "ionic-team/ionic-cli",
      "category": "Terminal utilities",
      "command": "ionic",
      "useCase": "The Ionic command-line interface",
      "description": "The Ionic command-line interface",
      "agentUse": "Invoke ionic from a shell for the documented use case: The Ionic command-line interface",
      "features": [
        "Command-line interface"
      ],
      "example": "ionic cordova --help",
      "website": "https://github.com/ionic-team/ionic-cli",
      "docs": "https://github.com/ionic-team/ionic-cli/blob/54a76b5acccce994946c1cba6603d70918f1513d/README.md",
      "stars": 1999,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:37.473Z"
    },
    {
      "slug": "inlife-nexrender",
      "name": "nexrender",
      "repo": "inlife/nexrender",
      "category": "Data & APIs",
      "command": "nexrender-cli",
      "useCase": "📹  Data-driven render automation for After Effects",
      "description": "📹  Data-driven render automation for After Effects",
      "agentUse": "Invoke nexrender-cli from a shell for the documented use case: 📹  Data-driven render automation for After Effects",
      "features": [
        "Command-line interface"
      ],
      "example": "nexrender-cli --file myjob.json",
      "website": "https://github.com/inlife/nexrender",
      "docs": "https://github.com/inlife/nexrender/blob/f17a178f61391f744fdd78b25f7ed6e32c196110/README.md",
      "stars": 1867,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:37.731Z"
    },
    {
      "slug": "randy3k-radian",
      "name": "radian",
      "repo": "randy3k/radian",
      "category": "Terminal utilities",
      "command": "radian",
      "useCase": "A 21 century R console",
      "description": "A 21 century R console",
      "agentUse": "Invoke radian from a shell for the documented use case: A 21 century R console",
      "features": [
        "Command-line interface"
      ],
      "example": "radian --r-binary=/path/to/R",
      "website": "https://github.com/randy3k/radian",
      "docs": "https://github.com/randy3k/radian/blob/a7cb91a99b2361404f3baab031cc18b935353660/README.md",
      "stars": 2298,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:38.129Z"
    },
    {
      "slug": "tencent-feflow",
      "name": "feflow",
      "repo": "Tencent/feflow",
      "category": "Testing & quality",
      "command": "fef",
      "useCase": "🚀 A command line tool aims to improve front-end engineer workflow and standard, powered by TypeScript.",
      "description": "🚀 A command line tool aims to improve front-end engineer workflow and standard, powered by TypeScript.",
      "agentUse": "Invoke fef from a shell for the documented use case: 🚀 A command line tool aims to improve front-end engineer workflow and standard, powered by TypeScript.",
      "features": [
        "Command-line interface"
      ],
      "example": "fef info",
      "website": "https://github.com/Tencent/feflow",
      "docs": "https://github.com/Tencent/feflow/blob/bfc4bd31427bf8add7134802b7b14ab079f9b86c/README.md",
      "stars": 1388,
      "license": null,
      "checkedAt": "2026-12-06T15:40:38.463Z"
    },
    {
      "slug": "jakwai01-lurk",
      "name": "lurk",
      "repo": "JakWai01/lurk",
      "category": "Terminal utilities",
      "command": "lurk",
      "useCase": "A pretty (simple) alternative to strace.",
      "description": "A pretty (simple) alternative to strace.",
      "agentUse": "Invoke lurk from a shell for the documented use case: A pretty (simple) alternative to strace.",
      "features": [
        "Command-line interface"
      ],
      "example": "lurk 0.2.7",
      "website": "https://github.com/JakWai01/lurk",
      "docs": "https://github.com/JakWai01/lurk/blob/64a01ebbc71b450ba88f8e41b759aeadd4fcf4fd/README.md",
      "stars": 1161,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:40:38.826Z"
    },
    {
      "slug": "statoscope-statoscope",
      "name": "statoscope",
      "repo": "statoscope/statoscope",
      "category": "Terminal utilities",
      "command": "statoscope",
      "useCase": "Statoscope is a toolkit to analyze and validate webpack bundle",
      "description": "Statoscope is a toolkit to analyze and validate webpack bundle",
      "agentUse": "Invoke statoscope from a shell for the documented use case: Statoscope is a toolkit to analyze and validate webpack bundle",
      "features": [
        "Command-line interface"
      ],
      "example": "statoscope validate --input path/to/stats.json",
      "website": "https://github.com/statoscope/statoscope",
      "docs": "https://github.com/statoscope/statoscope/blob/f95565b117288719c65ca563ac0c20c508e404f7/packages/cli/README.md",
      "stars": 1577,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:39.239Z"
    },
    {
      "slug": "dosisod-refurb",
      "name": "refurb",
      "repo": "dosisod/refurb",
      "category": "Testing & quality",
      "command": "refurb",
      "useCase": "A tool for refurbishing and modernizing Python codebases",
      "description": "A tool for refurbishing and modernizing Python codebases",
      "agentUse": "Invoke refurb from a shell for the documented use case: A tool for refurbishing and modernizing Python codebases",
      "features": [
        "Command-line interface"
      ],
      "example": "refurb main.py",
      "website": "https://github.com/dosisod/refurb",
      "docs": "https://github.com/dosisod/refurb/blob/0dbb127465ca9398b6c89c32a7fd86d78ca755c4/README.md",
      "stars": 2534,
      "license": "GPL-3.0",
      "checkedAt": "2026-12-06T15:40:39.670Z"
    },
    {
      "slug": "whchien-ai-trader",
      "name": "ai-trader",
      "repo": "whchien/ai-trader",
      "category": "Terminal utilities",
      "command": "ai-trader",
      "useCase": "Backtrader-powered backtesting framework for algorithmic trading, featuring 20+ strategies, multi-market support, CLI tools, and an integrated MCP server for professional traders.",
      "description": "Backtrader-powered backtesting framework for algorithmic trading, featuring 20+ strategies, multi-market support, CLI tools, and an integrated MCP server for professional traders.",
      "agentUse": "Invoke ai-trader from a shell for the documented use case: Backtrader-powered backtesting framework for algorithmic trading, featuring 20+ strategies, multi-market support, CLI tools, and an integrated MCP server for professional traders.",
      "features": [
        "Command-line interface"
      ],
      "example": "ai-trader run config/backtest/classic/sma_example.yaml",
      "website": "https://github.com/whchien/ai-trader",
      "docs": "https://github.com/whchien/ai-trader/blob/7681fe331fb638beab1ae20d3552c802bbaa9174/README.md",
      "stars": 1145,
      "license": "GPL-3.0",
      "checkedAt": "2026-12-06T15:40:39.933Z"
    },
    {
      "slug": "livecycle-preevy",
      "name": "preevy",
      "repo": "livecycle/preevy",
      "category": "Cloud & deployment",
      "command": "preevy",
      "useCase": "Quickly deploy preview environments to the cloud!",
      "description": "Quickly deploy preview environments to the cloud!",
      "agentUse": "Invoke preevy from a shell for the documented use case: Quickly deploy preview environments to the cloud!",
      "features": [
        "Command-line interface"
      ],
      "example": "preevy init",
      "website": "https://github.com/livecycle/preevy",
      "docs": "https://github.com/livecycle/preevy/blob/4494835434556958b8be85f121e391d6d7968676/README.md",
      "stars": 2241,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:40:40.488Z"
    },
    {
      "slug": "notjoemartinez-yt-fts",
      "name": "yt-fts",
      "repo": "NotJoeMartinez/yt-fts",
      "category": "Agents & models",
      "command": "yt-fts",
      "useCase": "YouTube Full Text Search - Search all of YouTube from the command line",
      "description": "YouTube Full Text Search - Search all of YouTube from the command line",
      "agentUse": "Invoke yt-fts from a shell for the documented use case: YouTube Full Text Search - Search all of YouTube from the command line",
      "features": [
        "Command-line interface"
      ],
      "example": "yt-fts download --jobs 5 \"https://www.youtube.com/@3blue1brown\"",
      "website": "https://github.com/NotJoeMartinez/yt-fts",
      "docs": "https://github.com/NotJoeMartinez/yt-fts/blob/7fbc0088f30672b6fbfe2ea7351fa42bafe1f886/README.md",
      "stars": 1814,
      "license": "Unlicense",
      "checkedAt": "2026-12-06T15:40:40.854Z"
    },
    {
      "slug": "splx-ai-agentic-radar",
      "name": "agentic-radar",
      "repo": "splx-ai/agentic-radar",
      "category": "Agents & models",
      "command": "agentic-radar",
      "useCase": "A security scanner for your LLM agentic workflows",
      "description": "A security scanner for your LLM agentic workflows",
      "agentUse": "Invoke agentic-radar from a shell for the documented use case: A security scanner for your LLM agentic workflows",
      "features": [
        "Command-line interface"
      ],
      "example": "agentic-radar scan langgraph -i path/to/langgraph/example/folder -o report.html",
      "website": "https://github.com/splx-ai/agentic-radar",
      "docs": "https://github.com/splx-ai/agentic-radar/blob/65a7e4bd01e2034c7cb52e9620eeed287688cc53/README.md",
      "stars": 1079,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:40:41.121Z"
    },
    {
      "slug": "sharkdp-pastel",
      "name": "pastel",
      "repo": "sharkdp/pastel",
      "category": "Terminal utilities",
      "command": "pastel",
      "useCase": "A command-line tool to generate, analyze, convert and manipulate colors",
      "description": "A command-line tool to generate, analyze, convert and manipulate colors",
      "agentUse": "Invoke pastel from a shell for the documented use case: A command-line tool to generate, analyze, convert and manipulate colors",
      "features": [
        "Command-line interface"
      ],
      "example": "pastel lighten 0.2 orchid orange lawngreen",
      "website": "https://github.com/sharkdp/pastel",
      "docs": "https://github.com/sharkdp/pastel/blob/01d4252aa794f1331834948f133e75c64532be46/README.md",
      "stars": 6680,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:40:41.506Z"
    },
    {
      "slug": "reorx-httpstat",
      "name": "httpstat",
      "repo": "reorx/httpstat",
      "category": "Data & APIs",
      "command": "httpstat",
      "useCase": "curl statistics made simple",
      "description": "curl statistics made simple",
      "agentUse": "Invoke httpstat from a shell for the documented use case: curl statistics made simple",
      "features": [
        "Command-line interface"
      ],
      "example": "httpstat httpbin.org/get",
      "website": "https://github.com/reorx/httpstat",
      "docs": "https://github.com/reorx/httpstat/blob/b37cd4655c0b0595dbf5be4466abd1dcbc202b84/README.md",
      "stars": 6221,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:41.742Z"
    },
    {
      "slug": "sindresorhus-create-dmg",
      "name": "create-dmg",
      "repo": "sindresorhus/create-dmg",
      "category": "Terminal utilities",
      "command": "create-dmg",
      "useCase": "Create a good-looking DMG for your macOS app in seconds",
      "description": "Create a good-looking DMG for your macOS app in seconds",
      "agentUse": "Invoke create-dmg from a shell for the documented use case: Create a good-looking DMG for your macOS app in seconds",
      "features": [
        "Command-line interface"
      ],
      "example": "create-dmg 'Lungo.app'",
      "website": "https://github.com/sindresorhus/create-dmg",
      "docs": "https://github.com/sindresorhus/create-dmg/blob/0da89d104885daf019498a17da6e1c0203c2a9ed/readme.md",
      "stars": 5399,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:41.924Z"
    },
    {
      "slug": "nexe-nexe",
      "name": "nexe",
      "repo": "nexe/nexe",
      "category": "Terminal utilities",
      "command": "nexe",
      "useCase": "🎉 create a single executable out of your node.js apps",
      "description": "🎉 create a single executable out of your node.js apps",
      "agentUse": "Invoke nexe from a shell for the documented use case: 🎉 create a single executable out of your node.js apps",
      "features": [
        "Command-line interface"
      ],
      "example": "nexe my-app.js",
      "website": "https://github.com/nexe/nexe",
      "docs": "https://github.com/nexe/nexe/blob/6220bf052223d5347ae656f0f680f33303b6a874/README.md",
      "stars": 13569,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:42.181Z"
    },
    {
      "slug": "ekzhang-bore",
      "name": "bore",
      "repo": "ekzhang/bore",
      "category": "Terminal utilities",
      "command": "bore",
      "useCase": "🕳 bore is a simple CLI tool for making tunnels to localhost",
      "description": "🕳 bore is a simple CLI tool for making tunnels to localhost",
      "agentUse": "Invoke bore from a shell for the documented use case: 🕳 bore is a simple CLI tool for making tunnels to localhost",
      "features": [
        "Command-line interface"
      ],
      "example": "bore local 8000 --to bore.pub",
      "website": "https://github.com/ekzhang/bore",
      "docs": "https://github.com/ekzhang/bore/blob/00a735a89917642df62d84336a90d9476fa175b5/README.md",
      "stars": 11654,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:42.368Z"
    },
    {
      "slug": "atanunq-viu",
      "name": "viu",
      "repo": "atanunq/viu",
      "category": "Terminal utilities",
      "command": "viu",
      "useCase": "Terminal image viewer with native support for iTerm and Kitty",
      "description": "Terminal image viewer with native support for iTerm and Kitty",
      "agentUse": "Invoke viu from a shell for the documented use case: Terminal image viewer with native support for iTerm and Kitty",
      "features": [
        "Command-line interface"
      ],
      "example": "viu img/giphy.gif",
      "website": "https://github.com/atanunq/viu",
      "docs": "https://github.com/atanunq/viu/blob/5733be5f8b18c54495123725e7f13cc5ec23ee68/README.md",
      "stars": 3320,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:42.738Z"
    },
    {
      "slug": "infinitered-gluegun",
      "name": "gluegun",
      "repo": "infinitered/gluegun",
      "category": "Terminal utilities",
      "command": "gluegun",
      "useCase": "A delightful toolkit for building TypeScript-powered command-line apps.",
      "description": "A delightful toolkit for building TypeScript-powered command-line apps.",
      "agentUse": "Invoke gluegun from a shell for the documented use case: A delightful toolkit for building TypeScript-powered command-line apps.",
      "features": [
        "Command-line interface"
      ],
      "example": "gluegun new mycli",
      "website": "https://github.com/infinitered/gluegun",
      "docs": "https://github.com/infinitered/gluegun/blob/a343d0f256187ec810c67162ec1edb9cc7640f73/docs/getting-started.md",
      "stars": 3135,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:43.047Z"
    },
    {
      "slug": "sindresorhus-fkill-cli",
      "name": "fkill-cli",
      "repo": "sindresorhus/fkill-cli",
      "category": "Terminal utilities",
      "command": "fkill",
      "useCase": "Fabulously kill processes. Cross-platform.",
      "description": "Fabulously kill processes. Cross-platform.",
      "agentUse": "Invoke fkill from a shell for the documented use case: Fabulously kill processes. Cross-platform.",
      "features": [
        "Command-line interface"
      ],
      "example": "fkill 1337",
      "website": "https://github.com/sindresorhus/fkill-cli",
      "docs": "https://github.com/sindresorhus/fkill-cli/blob/2afe64c9110612ef377d0aa8fdcf8c0ba8d940a1/readme.md",
      "stars": 7014,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:43.355Z"
    },
    {
      "slug": "klaudiosinani-taskbook",
      "name": "taskbook",
      "repo": "klaudiosinani/taskbook",
      "category": "Terminal utilities",
      "command": "tb",
      "useCase": "Tasks, boards & notes for the command-line habitat",
      "description": "Tasks, boards & notes for the command-line habitat",
      "agentUse": "Invoke tb from a shell for the documented use case: Tasks, boards & notes for the command-line habitat",
      "features": [
        "Command-line interface"
      ],
      "example": "tb --archive",
      "website": "https://github.com/klaudiosinani/taskbook",
      "docs": "https://github.com/klaudiosinani/taskbook/blob/49b760a76c5b96caf4a3abd821fffa9b819092a0/readme.md",
      "stars": 9351,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:43.577Z"
    },
    {
      "slug": "pomber-git-history",
      "name": "git-history",
      "repo": "pomber/git-history",
      "category": "Git & collaboration",
      "command": "git-file-history",
      "useCase": "Quickly browse the history of a file from any git repository",
      "description": "Quickly browse the history of a file from any git repository",
      "agentUse": "Invoke git-file-history from a shell for the documented use case: Quickly browse the history of a file from any git repository",
      "features": [
        "Command-line interface"
      ],
      "example": "git-file-history path/to/file.ext",
      "website": "https://github.com/pomber/git-history",
      "docs": "https://github.com/pomber/git-history/blob/a20f6085cf9055b350a4db13cea6e013936da9cd/cli/readme.md",
      "stars": 13678,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:43.955Z"
    },
    {
      "slug": "mysticatea-npm-run-all",
      "name": "npm-run-all",
      "repo": "mysticatea/npm-run-all",
      "category": "Terminal utilities",
      "command": "npm-run-all",
      "useCase": "A CLI tool to run multiple npm-scripts in parallel or sequential.",
      "description": "A CLI tool to run multiple npm-scripts in parallel or sequential.",
      "agentUse": "Invoke npm-run-all from a shell for the documented use case: A CLI tool to run multiple npm-scripts in parallel or sequential.",
      "features": [
        "Command-line interface"
      ],
      "example": "npm-run-all clean build:*",
      "website": "https://github.com/mysticatea/npm-run-all",
      "docs": "https://github.com/mysticatea/npm-run-all/blob/bf91f94ce597aa61da37d2e4208ce8c48bc86673/README.md",
      "stars": 5833,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:44.234Z"
    },
    {
      "slug": "formidablelabs-webpack-dashboard",
      "name": "webpack-dashboard",
      "repo": "FormidableLabs/webpack-dashboard",
      "category": "Terminal utilities",
      "command": "webpack-dashboard",
      "useCase": "A CLI dashboard for webpack dev server",
      "description": "A CLI dashboard for webpack dev server",
      "agentUse": "Invoke webpack-dashboard from a shell for the documented use case: A CLI dashboard for webpack dev server",
      "features": [
        "Command-line interface"
      ],
      "example": "webpack-dashboard --port 3001 -- webpack",
      "website": "https://github.com/FormidableLabs/webpack-dashboard",
      "docs": "https://github.com/FormidableLabs/webpack-dashboard/blob/9333a27e4b8f784fee13132df4f88e73aca3ca31/README.md",
      "stars": 13945,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:44.533Z"
    },
    {
      "slug": "niklashigi-apk-mitm",
      "name": "apk-mitm",
      "repo": "niklashigi/apk-mitm",
      "category": "Files & documents",
      "command": "apk-mitm",
      "useCase": "🤖 A CLI application that automatically prepares Android APK files for HTTPS inspection",
      "description": "🤖 A CLI application that automatically prepares Android APK files for HTTPS inspection",
      "agentUse": "Invoke apk-mitm from a shell for the documented use case: 🤖 A CLI application that automatically prepares Android APK files for HTTPS inspection",
      "features": [
        "Command-line interface"
      ],
      "example": "apk-mitm example.apk",
      "website": "https://github.com/niklashigi/apk-mitm",
      "docs": "https://github.com/niklashigi/apk-mitm/blob/5a96363fc9112b97d60fc2bd3799d6bbfd8e4e00/README.md",
      "stars": 5154,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:44.880Z"
    },
    {
      "slug": "jondot-hygen",
      "name": "hygen",
      "repo": "jondot/hygen",
      "category": "Terminal utilities",
      "command": "hygen",
      "useCase": "The simple, fast, and scalable code generator that lives in your project.",
      "description": "The simple, fast, and scalable code generator that lives in your project.",
      "agentUse": "Invoke hygen from a shell for the documented use case: The simple, fast, and scalable code generator that lives in your project.",
      "features": [
        "Command-line interface"
      ],
      "example": "hygen init self",
      "website": "https://github.com/jondot/hygen",
      "docs": "https://github.com/jondot/hygen/blob/26f76d8dede565b2bf38d0b9e9f3009ee2c8f9ae/README.md",
      "stars": 5919,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:45.170Z"
    },
    {
      "slug": "rigellute-spotify-tui",
      "name": "spotify-tui",
      "repo": "Rigellute/spotify-tui",
      "category": "Data & APIs",
      "command": "spt",
      "useCase": "Spotify for the terminal written in Rust 🚀",
      "description": "Spotify for the terminal written in Rust 🚀",
      "agentUse": "Invoke spt from a shell for the documented use case: Spotify for the terminal written in Rust 🚀",
      "features": [
        "Command-line interface"
      ],
      "example": "spt search \"An even cooler song\" --tracks --format \"%t from %b\" --limit 30",
      "website": "https://github.com/Rigellute/spotify-tui",
      "docs": "https://github.com/Rigellute/spotify-tui/blob/c4dcf6b9fd8318017acbdd7ec005955e26cf2794/README.md",
      "stars": 19451,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:45.517Z"
    },
    {
      "slug": "imsnif-diskonaut",
      "name": "diskonaut",
      "repo": "imsnif/diskonaut",
      "category": "Terminal utilities",
      "command": "diskonaut",
      "useCase": "Terminal disk space navigator 🔭",
      "description": "Terminal disk space navigator 🔭",
      "agentUse": "Invoke diskonaut from a shell for the documented use case: Terminal disk space navigator 🔭",
      "features": [
        "Command-line interface"
      ],
      "example": "diskonaut /home/aram",
      "website": "https://github.com/imsnif/diskonaut",
      "docs": "https://github.com/imsnif/diskonaut/blob/65cd829069e275dc8a3e4493d0da7f8f08055d82/README.md",
      "stars": 3170,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:45.975Z"
    },
    {
      "slug": "amantus-ai-vibetunnel",
      "name": "vibetunnel",
      "repo": "amantus-ai/vibetunnel",
      "category": "Terminal utilities",
      "command": "vibetunnel",
      "useCase": "Turn any browser into your terminal & command your agents on the go.",
      "description": "Turn any browser into your terminal & command your agents on the go.",
      "agentUse": "Invoke vibetunnel from a shell for the documented use case: Turn any browser into your terminal & command your agents on the go.",
      "features": [
        "Command-line interface"
      ],
      "example": "vibetunnel --bind 0.0.0.0",
      "website": "https://github.com/amantus-ai/vibetunnel",
      "docs": "https://github.com/amantus-ai/vibetunnel/blob/f78324f5a6f5617711581cf5b119651094b2d9bc/README.md",
      "stars": 4709,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:46.378Z"
    },
    {
      "slug": "mgunyho-tere",
      "name": "tere",
      "repo": "mgunyho/tere",
      "category": "Files & documents",
      "command": "tere",
      "useCase": "Terminal file explorer",
      "description": "Terminal file explorer",
      "agentUse": "Invoke tere from a shell for the documented use case: Terminal file explorer",
      "features": [
        "Command-line interface"
      ],
      "example": "tere --filter-search",
      "website": "https://github.com/mgunyho/tere",
      "docs": "https://github.com/mgunyho/tere/blob/3c63ed36d1bc6f1fe74c7fb2122642bbb5107b2d/README.md",
      "stars": 1808,
      "license": "EUPL-1.2",
      "checkedAt": "2026-12-06T15:40:46.570Z"
    },
    {
      "slug": "cretezy-lazyjj",
      "name": "lazyjj",
      "repo": "Cretezy/lazyjj",
      "category": "Terminal utilities",
      "command": "lazyjj",
      "useCase": "TUI for Jujutsu/jj",
      "description": "TUI for Jujutsu/jj",
      "agentUse": "Invoke lazyjj from a shell for the documented use case: TUI for Jujutsu/jj",
      "features": [
        "Command-line interface"
      ],
      "example": "lazyjj -r '::@'",
      "website": "https://github.com/Cretezy/lazyjj",
      "docs": "https://github.com/Cretezy/lazyjj/blob/1be13be98e9dd62a27fe3c93037de223b3615d32/README.md",
      "stars": 1238,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:40:46.781Z"
    },
    {
      "slug": "samtay-so",
      "name": "so",
      "repo": "samtay/so",
      "category": "Terminal utilities",
      "command": "so",
      "useCase": "A terminal interface for Stack Overflow",
      "description": "A terminal interface for Stack Overflow",
      "agentUse": "Invoke so from a shell for the documented use case: A terminal interface for Stack Overflow",
      "features": [
        "Command-line interface"
      ],
      "example": "so how do i reverse a list in python",
      "website": "https://github.com/samtay/so",
      "docs": "https://github.com/samtay/so/blob/4969956b4aab1bb3aa8705627f71a1ad269ffe31/README.md",
      "stars": 1423,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:47.105Z"
    },
    {
      "slug": "textualize-toolong",
      "name": "toolong",
      "repo": "Textualize/toolong",
      "category": "Files & documents",
      "command": "tl",
      "useCase": "A terminal application to view, tail, merge, and search log files (plus JSONL).",
      "description": "A terminal application to view, tail, merge, and search log files (plus JSONL).",
      "agentUse": "Invoke tl from a shell for the documented use case: A terminal application to view, tail, merge, and search log files (plus JSONL).",
      "features": [
        "Command-line interface"
      ],
      "example": "tl mylogfile.log",
      "website": "https://github.com/Textualize/toolong",
      "docs": "https://github.com/Textualize/toolong/blob/5aa22ee878026f46d4d265905c4e1df4d37842ae/README.md",
      "stars": 3971,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:47.503Z"
    },
    {
      "slug": "textualize-frogmouth",
      "name": "frogmouth",
      "repo": "Textualize/frogmouth",
      "category": "Files & documents",
      "command": "frogmouth",
      "useCase": "A Markdown browser for your terminal",
      "description": "A Markdown browser for your terminal",
      "agentUse": "Invoke frogmouth from a shell for the documented use case: A Markdown browser for your terminal",
      "features": [
        "Command-line interface"
      ],
      "example": "frogmouth README.md",
      "website": "https://github.com/Textualize/frogmouth",
      "docs": "https://github.com/Textualize/frogmouth/blob/15c3e85a6e84b2e4a6845723acf12beb54c81eb2/README.md",
      "stars": 3330,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:47.714Z"
    },
    {
      "slug": "samyak2-toipe",
      "name": "toipe",
      "repo": "Samyak2/toipe",
      "category": "Testing & quality",
      "command": "toipe",
      "useCase": "yet another typing test, but crab flavoured",
      "description": "yet another typing test, but crab flavoured",
      "agentUse": "Invoke toipe from a shell for the documented use case: yet another typing test, but crab flavoured",
      "features": [
        "Command-line interface"
      ],
      "example": "toipe -n 10",
      "website": "https://github.com/Samyak2/toipe",
      "docs": "https://github.com/Samyak2/toipe/blob/93a0fb69b6ee70fc66a858add92cee5177cc42c8/README.md",
      "stars": 667,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:47.937Z"
    },
    {
      "slug": "wustho-baca",
      "name": "baca",
      "repo": "wustho/baca",
      "category": "Terminal utilities",
      "command": "baca",
      "useCase": "TUI Ebook Reader",
      "description": "TUI Ebook Reader",
      "agentUse": "Invoke baca from a shell for the documented use case: TUI Ebook Reader",
      "features": [
        "Command-line interface"
      ],
      "example": "baca path/to/your/ebook.epub",
      "website": "https://github.com/wustho/baca",
      "docs": "https://github.com/wustho/baca/blob/13ee794b08a4852f63002e7b0ca6a5c82b4239d4/README.md",
      "stars": 530,
      "license": "GPL-3.0",
      "checkedAt": "2026-12-06T15:40:48.206Z"
    },
    {
      "slug": "2akouwu-reverify",
      "name": "reverify",
      "repo": "2akouwu/reverify",
      "category": "Agents & models",
      "command": "reverify",
      "useCase": "Stop your AI from making things up — it proposes, deterministic tools decide, every claim checked against ground truth with evidence. Grounded facts and context survive resets. Reverse engineering is the proving ground. MCP server + CLI.",
      "description": "Stop your AI from making things up — it proposes, deterministic tools decide, every claim checked against ground truth with evidence. Grounded facts and context survive resets. Reverse engineering is the proving ground. MCP server + CLI.",
      "agentUse": "Invoke reverify from a shell for the documented use case: Stop your AI from making things up — it proposes, deterministic tools decide, every claim checked against ground truth with evidence. Grounded facts and context survive resets. Reverse engineering is the proving ground. MCP server + CLI.",
      "features": [
        "Command-line interface"
      ],
      "example": "reverify auto sample.bin --json",
      "website": "https://github.com/2akouwu/reverify",
      "docs": "https://github.com/2akouwu/reverify/blob/f32ea84ccd6bb2aff90eca711ccfdbf04e6b8923/README.md",
      "stars": 1363,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:48.407Z"
    },
    {
      "slug": "michael-a-kuykendall-shimmy",
      "name": "shimmy",
      "repo": "Michael-A-Kuykendall/shimmy",
      "category": "Agents & models",
      "command": "shimmy",
      "useCase": "⚡ Pure-Rust WebGPU inference engine — OpenAI-API compatible, GGUF native, runs on any GPU. No Python. No llama.cpp. Single binary.",
      "description": "⚡ Pure-Rust WebGPU inference engine — OpenAI-API compatible, GGUF native, runs on any GPU. No Python. No llama.cpp. Single binary.",
      "agentUse": "Invoke shimmy from a shell for the documented use case: ⚡ Pure-Rust WebGPU inference engine — OpenAI-API compatible, GGUF native, runs on any GPU. No Python. No llama.cpp. Single binary.",
      "features": [
        "Command-line interface"
      ],
      "example": "shimmy serve --model-path /absolute/path/to/model.gguf --bind 127.0.0.1:11435",
      "website": "https://github.com/Michael-A-Kuykendall/shimmy",
      "docs": "https://github.com/Michael-A-Kuykendall/shimmy/blob/4895730a700cb164ac2855d2ad35cb3ce59e557e/README.md",
      "stars": 6047,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:40:48.772Z"
    },
    {
      "slug": "googlechromelabs-bubblewrap",
      "name": "bubblewrap",
      "repo": "GoogleChromeLabs/bubblewrap",
      "category": "Terminal utilities",
      "command": "bubblewrap",
      "useCase": "Bubblewrap is a Command Line Interface (CLI) that helps developers to create a Project for an Android application that launches an existing Progressive Web App (PWAs) using a Trusted Web Activity.",
      "description": "Bubblewrap is a Command Line Interface (CLI) that helps developers to create a Project for an Android application that launches an existing Progressive Web App (PWAs) using a Trusted Web Activity.",
      "agentUse": "Invoke bubblewrap from a shell for the documented use case: Bubblewrap is a Command Line Interface (CLI) that helps developers to create a Project for an Android application that launches an existing Progressive Web App (PWAs) using a Trusted Web Activity.",
      "features": [
        "Command-line interface"
      ],
      "example": "bubblewrap init --manifest https://my-twa.com/manifest.json",
      "website": "https://github.com/GoogleChromeLabs/bubblewrap",
      "docs": "https://github.com/GoogleChromeLabs/bubblewrap/blob/a5ffe214c3b03d2d19fbce6d40097a78aa043f66/packages/cli/README.md",
      "stars": 3188,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:40:49.192Z"
    },
    {
      "slug": "clitic-vsd",
      "name": "vsd",
      "repo": "clitic/vsd",
      "category": "Terminal utilities",
      "command": "vsd",
      "useCase": "A command-line utility and library for downloading streams from DASH .mpd manifests and HLS .m3u8 playlists.",
      "description": "A command-line utility and library for downloading streams from DASH .mpd manifests and HLS .m3u8 playlists.",
      "agentUse": "Invoke vsd from a shell for the documented use case: A command-line utility and library for downloading streams from DASH .mpd manifests and HLS .m3u8 playlists.",
      "features": [
        "Command-line interface"
      ],
      "example": "vsd save \"https://media.axprod.net/TestVectors/Hls/not_protected_hls_1080p_h264/manifest.m3u8\" -o output.mp4",
      "website": "https://github.com/clitic/vsd",
      "docs": "https://github.com/clitic/vsd/blob/24cd681114d425605db5b6c5fbf8e5ffc803716b/docs/usage.md",
      "stars": 557,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:40:49.596Z"
    },
    {
      "slug": "kaplanelad-shellfirm",
      "name": "shellfirm",
      "repo": "kaplanelad/shellfirm",
      "category": "Agents & models",
      "command": "shellfirm",
      "useCase": "Safety guardrails for ai coding agents and human terminal commands",
      "description": "Safety guardrails for ai coding agents and human terminal commands",
      "agentUse": "Invoke shellfirm from a shell for the documented use case: Safety guardrails for ai coding agents and human terminal commands",
      "features": [
        "Command-line interface"
      ],
      "example": "shellfirm connect claude-code",
      "website": "https://github.com/kaplanelad/shellfirm",
      "docs": "https://github.com/kaplanelad/shellfirm/blob/7ebf869770c197bf5591bdcf4003f6373af6c211/README.md",
      "stars": 956,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:40:49.996Z"
    },
    {
      "slug": "gautamkrishnar-socli",
      "name": "socli",
      "repo": "gautamkrishnar/socli",
      "category": "Terminal utilities",
      "command": "socli",
      "useCase": "Stack overflow command line client. Search and browse stack overflow without leaving the terminal :computer: ",
      "description": "Stack overflow command line client. Search and browse stack overflow without leaving the terminal :computer: ",
      "agentUse": "Invoke socli from a shell for the documented use case: Stack overflow command line client. Search and browse stack overflow without leaving the terminal :computer: ",
      "features": [
        "Command-line interface"
      ],
      "example": "socli --register",
      "website": "https://github.com/gautamkrishnar/socli",
      "docs": "https://github.com/gautamkrishnar/socli/blob/131d4d930da0991d173689674db82cf49ffc2d5a/README.md",
      "stars": 1112,
      "license": "BSD-3-Clause",
      "checkedAt": "2026-12-06T15:40:50.388Z"
    },
    {
      "slug": "ndd7xv-heh",
      "name": "heh",
      "repo": "ndd7xv/heh",
      "category": "Terminal utilities",
      "command": "heh",
      "useCase": "A terminal UI to edit bytes by the nibble.",
      "description": "A terminal UI to edit bytes by the nibble.",
      "agentUse": "Invoke heh from a shell for the documented use case: A terminal UI to edit bytes by the nibble.",
      "features": [
        "Command-line interface"
      ],
      "example": "heh = \"0.6\"",
      "website": "https://github.com/ndd7xv/heh",
      "docs": "https://github.com/ndd7xv/heh/blob/89b1e99695069e4caaa3dfb55f90815963a2c3a2/README.md",
      "stars": 506,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:50.602Z"
    },
    {
      "slug": "ahmadawais-chartli",
      "name": "chartli",
      "repo": "ahmadawais/chartli",
      "category": "Terminal utilities",
      "command": "chartlir",
      "useCase": "CLI that turns plain numbers into terminal charts. ascii, spark, bars, columns, heatmap, unicode, braille, svg. ",
      "description": "CLI that turns plain numbers into terminal charts. ascii, spark, bars, columns, heatmap, unicode, braille, svg. ",
      "agentUse": "Invoke chartlir from a shell for the documented use case: CLI that turns plain numbers into terminal charts. ascii, spark, bars, columns, heatmap, unicode, braille, svg. ",
      "features": [
        "Command-line interface"
      ],
      "example": "chartlir data.txt -t ascii -w 24 -H 8",
      "website": "https://github.com/ahmadawais/chartli",
      "docs": "https://github.com/ahmadawais/chartli/blob/3b39b97aeb564646437b2b7501b60541994d7575/rust/README.md",
      "stars": 834,
      "license": null,
      "checkedAt": "2026-12-06T15:40:50.866Z"
    },
    {
      "slug": "cesarferreira-rip",
      "name": "rip",
      "repo": "cesarferreira/rip",
      "category": "Terminal utilities",
      "command": "rip",
      "useCase": "Fuzzy find and kill processes from your terminal",
      "description": "Fuzzy find and kill processes from your terminal",
      "agentUse": "Invoke rip from a shell for the documented use case: Fuzzy find and kill processes from your terminal",
      "features": [
        "Command-line interface"
      ],
      "example": "rip -f chrome",
      "website": "https://github.com/cesarferreira/rip",
      "docs": "https://github.com/cesarferreira/rip/blob/83f0260229489cd3db2f60316bf2a9939b87c4a6/README.md",
      "stars": 522,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:51.086Z"
    },
    {
      "slug": "trehn-termtrack",
      "name": "termtrack",
      "repo": "trehn/termtrack",
      "category": "Terminal utilities",
      "command": "termtrack",
      "useCase": "Track satellites in your terminal",
      "description": "Track satellites in your terminal",
      "agentUse": "Invoke termtrack from a shell for the documented use case: Track satellites in your terminal",
      "features": [
        "Command-line interface"
      ],
      "example": "termtrack -figmntxo 1 iss",
      "website": "https://github.com/trehn/termtrack",
      "docs": "https://github.com/trehn/termtrack/blob/11b75d76bd81bab5151e79706804866b8a8c3c52/README.md",
      "stars": 553,
      "license": "GPL-3.0",
      "checkedAt": "2026-12-06T15:40:51.497Z"
    },
    {
      "slug": "ravikiranvm-aws-finops-dashboard",
      "name": "aws-finops-dashboard",
      "repo": "ravikiranvm/aws-finops-dashboard",
      "category": "Terminal utilities",
      "command": "aws-finops",
      "useCase": "A terminal-based AWS cost and resource dashboard built with Python and the Rich library. It provides an overview of AWS spend by account, service-level breakdowns, budget tracking, and EC2 instance summaries.",
      "description": "A terminal-based AWS cost and resource dashboard built with Python and the Rich library. It provides an overview of AWS spend by account, service-level breakdowns, budget tracking, and EC2 instance summaries.",
      "agentUse": "Invoke aws-finops from a shell for the documented use case: A terminal-based AWS cost and resource dashboard built with Python and the Rich library. It provides an overview of AWS spend by account, service-level breakdowns, budget tracking, and EC2 instance summaries.",
      "features": [
        "Command-line interface"
      ],
      "example": "aws-finops --region us-east-1",
      "website": "https://github.com/ravikiranvm/aws-finops-dashboard",
      "docs": "https://github.com/ravikiranvm/aws-finops-dashboard/blob/3b2606495a57708ce73b25ffa24bd0a6fe5c7e52/README.md",
      "stars": 1282,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:51.864Z"
    },
    {
      "slug": "pyo3-maturin",
      "name": "maturin",
      "repo": "PyO3/maturin",
      "category": "Packages & environments",
      "command": "maturin",
      "useCase": "Build and publish crates with pyo3, cffi and uniffi bindings as well as rust binaries as python packages",
      "description": "Build and publish crates with pyo3, cffi and uniffi bindings as well as rust binaries as python packages",
      "agentUse": "Invoke maturin from a shell for the documented use case: Build and publish crates with pyo3, cffi and uniffi bindings as well as rust binaries as python packages",
      "features": [
        "Command-line interface"
      ],
      "example": "maturin new",
      "website": "https://github.com/PyO3/maturin",
      "docs": "https://github.com/PyO3/maturin/blob/9ad0e183016dcd785fa6143d883c33fcf8271294/README.md",
      "stars": 6025,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:40:52.224Z"
    },
    {
      "slug": "zerosumquant-claude-conversation-extractor",
      "name": "claude-conversation-extractor",
      "repo": "ZeroSumQuant/claude-conversation-extractor",
      "category": "Files & documents",
      "command": "claude-extract",
      "useCase": "Extract clean conversation logs from Claude Code's internal storage",
      "description": "Extract clean conversation logs from Claude Code's internal storage",
      "agentUse": "Invoke claude-extract from a shell for the documented use case: Extract clean conversation logs from Claude Code's internal storage",
      "features": [
        "Command-line interface"
      ],
      "example": "claude-extract --list",
      "website": "https://github.com/ZeroSumQuant/claude-conversation-extractor",
      "docs": "https://github.com/ZeroSumQuant/claude-conversation-extractor/blob/a12b72e3be2e23d4ed1956fd67a09472b311e783/README.md",
      "stars": 699,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:52.640Z"
    },
    {
      "slug": "grafana-mcp-grafana",
      "name": "mcp-grafana",
      "repo": "grafana/mcp-grafana",
      "category": "Terminal utilities",
      "command": "mcp-grafana",
      "useCase": "MCP server for Grafana",
      "description": "MCP server for Grafana",
      "agentUse": "Invoke mcp-grafana from a shell for the documented use case: MCP server for Grafana",
      "features": [
        "Command-line interface"
      ],
      "example": "mcp-grafana --usage-stats=enabled",
      "website": "https://github.com/grafana/mcp-grafana",
      "docs": "https://github.com/grafana/mcp-grafana/blob/65bd38b61bd5e9edc3883be5824f4b7494e20366/README.md",
      "stars": 3736,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:40:53.348Z"
    },
    {
      "slug": "googleapis-mcp-toolbox",
      "name": "mcp-toolbox",
      "repo": "googleapis/mcp-toolbox",
      "category": "Agents & models",
      "command": "toolbox",
      "useCase": "MCP Toolbox for Databases is an open source MCP server for databases.",
      "description": "MCP Toolbox for Databases is an open source MCP server for databases.",
      "agentUse": "Invoke toolbox from a shell for the documented use case: MCP Toolbox for Databases is an open source MCP server for databases.",
      "features": [
        "Command-line interface"
      ],
      "example": "toolbox --config \"tools.yaml\"",
      "website": "https://github.com/googleapis/mcp-toolbox",
      "docs": "https://github.com/googleapis/mcp-toolbox/blob/4b7a44d6052137c912a15aea44fed4e826173ce9/README.md",
      "stars": 17097,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:40:53.778Z"
    },
    {
      "slug": "birsax2-mdcat",
      "name": "mdcat",
      "repo": "BIRSAx2/mdcat",
      "category": "Files & documents",
      "command": "mdcat",
      "useCase": "cat for markdown",
      "description": "cat for markdown",
      "agentUse": "Invoke mdcat from a shell for the documented use case: cat for markdown",
      "features": [
        "Command-line interface"
      ],
      "example": "mdcat sample.md",
      "website": "https://github.com/BIRSAx2/mdcat",
      "docs": "https://github.com/BIRSAx2/mdcat/blob/66bf14fb22c53857a548d759c20c71686370d928/README.md",
      "stars": 194,
      "license": "MPL-2.0",
      "checkedAt": "2026-12-06T15:40:54.008Z"
    },
    {
      "slug": "chainguard-dev-melange",
      "name": "melange",
      "repo": "chainguard-dev/melange",
      "category": "Terminal utilities",
      "command": "melange",
      "useCase": "build APKs from source code",
      "description": "build APKs from source code",
      "agentUse": "Invoke melange from a shell for the documented use case: build APKs from source code",
      "features": [
        "Command-line interface"
      ],
      "example": "melange build examples/gnu-hello.yaml",
      "website": "https://github.com/chainguard-dev/melange",
      "docs": "https://github.com/chainguard-dev/melange/blob/d062cf25ce373bf8045d79b9897878ab207d8d36/README.md",
      "stars": 632,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:40:54.229Z"
    },
    {
      "slug": "clemlesne-scrape-it-now",
      "name": "scrape-it-now",
      "repo": "clemlesne/scrape-it-now",
      "category": "Browser automation",
      "command": "scrape-it-now",
      "useCase": "Web scraper made for AI and simplicity in mind. It runs as a CLI that can be parallelized and outputs high-quality markdown content.",
      "description": "Web scraper made for AI and simplicity in mind. It runs as a CLI that can be parallelized and outputs high-quality markdown content.",
      "agentUse": "Invoke scrape-it-now from a shell for the documented use case: Web scraper made for AI and simplicity in mind. It runs as a CLI that can be parallelized and outputs high-quality markdown content.",
      "features": [
        "Command-line interface"
      ],
      "example": "scrape-it-now scrape run https://nytimes.com",
      "website": "https://github.com/clemlesne/scrape-it-now",
      "docs": "https://github.com/clemlesne/scrape-it-now/blob/4ffc517f1297fc57b043b138c28c86b2ab415f09/README.md",
      "stars": 541,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:40:54.662Z"
    },
    {
      "slug": "mesonbuild-meson",
      "name": "meson",
      "repo": "mesonbuild/meson",
      "category": "Terminal utilities",
      "command": "meson",
      "useCase": "The Meson Build System",
      "description": "The Meson Build System",
      "agentUse": "Invoke meson from a shell for the documented use case: The Meson Build System",
      "features": [
        "Command-line interface"
      ],
      "example": "meson setup builddir",
      "website": "https://github.com/mesonbuild/meson",
      "docs": "https://github.com/mesonbuild/meson/blob/d1c7b4dae011e13a695c3303a050460f02655ccc/README.md",
      "stars": 6687,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:40:55.056Z"
    },
    {
      "slug": "kdeldycke-meta-package-manager",
      "name": "meta-package-manager",
      "repo": "kdeldycke/meta-package-manager",
      "category": "Packages & environments",
      "command": "mpm",
      "useCase": "🎁 snapshot every package on your machine to one file, restore it on a new one",
      "description": "🎁 snapshot every package on your machine to one file, restore it on a new one",
      "agentUse": "Invoke mpm from a shell for the documented use case: 🎁 snapshot every package on your machine to one file, restore it on a new one",
      "features": [
        "Command-line interface"
      ],
      "example": "mpm dump packages.toml",
      "website": "https://github.com/kdeldycke/meta-package-manager",
      "docs": "https://github.com/kdeldycke/meta-package-manager/blob/598d3089ed3f43242eb465c90395ae8de8933a80/readme.md",
      "stars": 632,
      "license": "GPL-2.0",
      "checkedAt": "2026-12-06T15:40:55.463Z"
    },
    {
      "slug": "micro-editor-micro",
      "name": "micro",
      "repo": "micro-editor/micro",
      "category": "Terminal utilities",
      "command": "micro",
      "useCase": "A modern and intuitive terminal-based text editor",
      "description": "A modern and intuitive terminal-based text editor",
      "agentUse": "Invoke micro from a shell for the documented use case: A modern and intuitive terminal-based text editor",
      "features": [
        "Command-line interface"
      ],
      "example": "micro -version",
      "website": "https://github.com/micro-editor/micro",
      "docs": "https://github.com/micro-editor/micro/blob/7484d5f5fa95d3dfb025a01b09f31a1b0e7f9b1b/README.md",
      "stars": 30107,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:56.079Z"
    },
    {
      "slug": "mamba-org-mamba",
      "name": "mamba",
      "repo": "mamba-org/mamba",
      "category": "Packages & environments",
      "command": "mamba",
      "useCase": "The Fast Cross-Platform Package Manager",
      "description": "The Fast Cross-Platform Package Manager",
      "agentUse": "Invoke mamba from a shell for the documented use case: The Fast Cross-Platform Package Manager",
      "features": [
        "Command-line interface"
      ],
      "example": "mamba repoquery",
      "website": "https://github.com/mamba-org/mamba",
      "docs": "https://github.com/mamba-org/mamba/blob/46a63edd422bf412c044c98962562eb5cca1c40d/README.md",
      "stars": 8131,
      "license": "BSD-3-Clause",
      "checkedAt": "2026-12-06T15:40:56.469Z"
    },
    {
      "slug": "mololab-json-translator",
      "name": "json-translator",
      "repo": "mololab/json-translator",
      "category": "Data & APIs",
      "command": "jsontt",
      "useCase": "jsontt 💡 - AI JSON Translator with GPT / Gemma / Mixtral / llama + other FREE translation modules to translate your json/yaml files into other languages ✅ Check Readme ✌ Supports GPT / Gemma / Mixtral / llama /  DeepL / Google / Bing / Libre / Argos",
      "description": "jsontt 💡 - AI JSON Translator with GPT / Gemma / Mixtral / llama + other FREE translation modules to translate your json/yaml files into other languages ✅ Check Readme ✌ Supports GPT / Gemma / Mixtral / llama /  DeepL / Google / Bing / Libre / Argos",
      "agentUse": "Invoke jsontt from a shell for the documented use case: jsontt 💡 - AI JSON Translator with GPT / Gemma / Mixtral / llama + other FREE translation modules to translate your json/yaml files into other languages ✅ Check Readme ✌ Supports GPT / Gemma / Mixtral / llama /  DeepL / Google / Bing / Libre / Argos",
      "features": [
        "Command-line interface"
      ],
      "example": "jsontt file.json",
      "website": "https://github.com/mololab/json-translator",
      "docs": "https://github.com/mololab/json-translator/blob/749e602a1e19dfc194750a543d3db40ca8820a33/README.md",
      "stars": 613,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:56.835Z"
    },
    {
      "slug": "tdewolff-minify",
      "name": "minify",
      "repo": "tdewolff/minify",
      "category": "Data & APIs",
      "command": "minify",
      "useCase": "Go minifiers for web formats",
      "description": "Go minifiers for web formats",
      "agentUse": "Invoke minify from a shell for the documented use case: Go minifiers for web formats",
      "features": [
        "Command-line interface"
      ],
      "example": "minify -o script.min.js script.js",
      "website": "https://github.com/tdewolff/minify",
      "docs": "https://github.com/tdewolff/minify/blob/bc8705359b222873a4e8f9fec94e37103853ab4e/README.md",
      "stars": 4163,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:57.158Z"
    },
    {
      "slug": "aibox22-readmex",
      "name": "readmeX",
      "repo": "aibox22/readmeX",
      "category": "Agents & models",
      "command": "readmex",
      "useCase": "An AI Powered README and Interactive Wiki Generator for Any Projects. AI驱动的README及交互式Wiki生成工具，面向中文的开源DeepWiki。",
      "description": "An AI Powered README and Interactive Wiki Generator for Any Projects. AI驱动的README及交互式Wiki生成工具，面向中文的开源DeepWiki。",
      "agentUse": "Invoke readmex from a shell for the documented use case: An AI Powered README and Interactive Wiki Generator for Any Projects. AI驱动的README及交互式Wiki生成工具，面向中文的开源DeepWiki。",
      "features": [
        "Command-line interface"
      ],
      "example": "readmex .",
      "website": "https://github.com/aibox22/readmeX",
      "docs": "https://github.com/aibox22/readmeX/blob/b83df6104cffacc0dabfa33e93c533bbd5b00fae/README.md",
      "stars": 662,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:57.416Z"
    },
    {
      "slug": "oppiliappan-eva",
      "name": "eva",
      "repo": "oppiliappan/eva",
      "category": "Terminal utilities",
      "command": "eva",
      "useCase": "a calculator REPL, similar to bc(1)",
      "description": "a calculator REPL, similar to bc(1)",
      "agentUse": "Invoke eva from a shell for the documented use case: a calculator REPL, similar to bc(1)",
      "features": [
        "Command-line interface"
      ],
      "example": "eva 0.3.1",
      "website": "https://github.com/oppiliappan/eva",
      "docs": "https://github.com/oppiliappan/eva/blob/41ae2455085c10978c5d93be4e6b139682396eb0/readme.md",
      "stars": 918,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:57.626Z"
    },
    {
      "slug": "manparvesh-yoda",
      "name": "yoda",
      "repo": "manparvesh/yoda",
      "category": "Agents & models",
      "command": "yoda",
      "useCase": "Wise and powerful personal assistant, available in your nearest terminal",
      "description": "Wise and powerful personal assistant, available in your nearest terminal",
      "agentUse": "Invoke yoda from a shell for the documented use case: Wise and powerful personal assistant, available in your nearest terminal",
      "features": [
        "Command-line interface"
      ],
      "example": "yoda hi hello --name MP",
      "website": "https://github.com/manparvesh/yoda",
      "docs": "https://github.com/manparvesh/yoda/blob/e8fdbb20961d525e0b26e5e87dc09e55e79afadf/README.md",
      "stars": 751,
      "license": null,
      "checkedAt": "2026-12-06T15:40:57.970Z"
    },
    {
      "slug": "kharvd-gpt-cli",
      "name": "gpt-cli",
      "repo": "kharvd/gpt-cli",
      "category": "Agents & models",
      "command": "gpt",
      "useCase": "Command-line interface for ChatGPT, Claude and Bard",
      "description": "Command-line interface for ChatGPT, Claude and Bard",
      "agentUse": "Invoke gpt from a shell for the documented use case: Command-line interface for ChatGPT, Claude and Bard",
      "features": [
        "Command-line interface"
      ],
      "example": "gpt dev",
      "website": "https://github.com/kharvd/gpt-cli",
      "docs": "https://github.com/kharvd/gpt-cli/blob/bff5d87311abf00a900fb17595d443953750e29c/README.md",
      "stars": 721,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:58.169Z"
    },
    {
      "slug": "piqnt-svgexport",
      "name": "svgexport",
      "repo": "piqnt/svgexport",
      "category": "Terminal utilities",
      "command": "svgexport",
      "useCase": "SVG to PNG/JPEG command-line tool and Node.js module",
      "description": "SVG to PNG/JPEG command-line tool and Node.js module",
      "agentUse": "Invoke svgexport from a shell for the documented use case: SVG to PNG/JPEG command-line tool and Node.js module",
      "features": [
        "Command-line interface"
      ],
      "example": "svgexport input.svg output.png 1.5x",
      "website": "https://github.com/piqnt/svgexport",
      "docs": "https://github.com/piqnt/svgexport/blob/7465da7765ba3439739ade3060456d3bc6b597aa/README.md",
      "stars": 952,
      "license": null,
      "checkedAt": "2026-12-06T15:40:58.504Z"
    },
    {
      "slug": "efugier-smartcat",
      "name": "smartcat",
      "repo": "efugier/smartcat",
      "category": "Agents & models",
      "command": "sc",
      "useCase": "Putting a brain behind `cat`🐈‍⬛ Integrating language models in the Unix commands ecosystem through text streams.",
      "description": "Putting a brain behind `cat`🐈‍⬛ Integrating language models in the Unix commands ecosystem through text streams.",
      "agentUse": "Invoke sc from a shell for the documented use case: Putting a brain behind `cat`🐈‍⬛ Integrating language models in the Unix commands ecosystem through text streams.",
      "features": [
        "Command-line interface"
      ],
      "example": "sc \"my quick question\"",
      "website": "https://github.com/efugier/smartcat",
      "docs": "https://github.com/efugier/smartcat/blob/30d992fc3da13249fa072911411cce00e0b5b5f2/README.md",
      "stars": 581,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:40:58.924Z"
    },
    {
      "slug": "ruyadorno-ipt",
      "name": "ipt",
      "repo": "ruyadorno/ipt",
      "category": "Terminal utilities",
      "command": "ipt",
      "useCase": "Interactive Pipe To: The Node.js cli interactive workflow",
      "description": "Interactive Pipe To: The Node.js cli interactive workflow",
      "agentUse": "Invoke ipt from a shell for the documented use case: Interactive Pipe To: The Node.js cli interactive workflow",
      "features": [
        "Command-line interface"
      ],
      "example": "ipt -a",
      "website": "https://github.com/ruyadorno/ipt",
      "docs": "https://github.com/ruyadorno/ipt/blob/a3c931f6a791cf6a32aa4d5cf12d9c0f36341927/README.md",
      "stars": 858,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:59.121Z"
    },
    {
      "slug": "addyosmani-git2txt",
      "name": "git2txt",
      "repo": "addyosmani/git2txt",
      "category": "Agents & models",
      "command": "git2txt",
      "useCase": "CLI tool to convert GitHub repositories to text files for LLMs",
      "description": "CLI tool to convert GitHub repositories to text files for LLMs",
      "agentUse": "Invoke git2txt from a shell for the documented use case: CLI tool to convert GitHub repositories to text files for LLMs",
      "features": [
        "Command-line interface"
      ],
      "example": "git2txt https://github.com/username/repository",
      "website": "https://github.com/addyosmani/git2txt",
      "docs": "https://github.com/addyosmani/git2txt/blob/e8db771b976d1f463d6b5492beb5ec1c9687328d/README.md",
      "stars": 570,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:59.374Z"
    },
    {
      "slug": "hyde46-hoard",
      "name": "hoard",
      "repo": "Hyde46/hoard",
      "category": "Terminal utilities",
      "command": "hoard",
      "useCase": "cli command organizer written in rust",
      "description": "cli command organizer written in rust",
      "agentUse": "Invoke hoard from a shell for the documented use case: cli command organizer written in rust",
      "features": [
        "Command-line interface"
      ],
      "example": "hoard new",
      "website": "https://github.com/Hyde46/hoard",
      "docs": "https://github.com/Hyde46/hoard/blob/03349b7cc504f39cb49771b235e4a6344e92013e/README.md",
      "stars": 659,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:40:59.648Z"
    },
    {
      "slug": "rajasegar-alacritty-themes",
      "name": "alacritty-themes",
      "repo": "rajasegar/alacritty-themes",
      "category": "Terminal utilities",
      "command": "alacritty-themes",
      "useCase": ":rainbow: :lollipop: Themes :candy: :heart_eyes: for Alacritty: A cross-platform GPU-accelerated Terminal emulator",
      "description": ":rainbow: :lollipop: Themes :candy: :heart_eyes: for Alacritty: A cross-platform GPU-accelerated Terminal emulator",
      "agentUse": "Invoke alacritty-themes from a shell for the documented use case: :rainbow: :lollipop: Themes :candy: :heart_eyes: for Alacritty: A cross-platform GPU-accelerated Terminal emulator",
      "features": [
        "Command-line interface"
      ],
      "example": "alacritty-themes Dracula",
      "website": "https://github.com/rajasegar/alacritty-themes",
      "docs": "https://github.com/rajasegar/alacritty-themes/blob/a6f1cbc9c6c6a6ff2bc2ebe83e176e5a959ca421/README.md",
      "stars": 732,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:41:00.098Z"
    },
    {
      "slug": "infinitered-solidarity",
      "name": "solidarity",
      "repo": "infinitered/solidarity",
      "category": "Packages & environments",
      "command": "solidarity",
      "useCase": "Solidarity is an environment checker for project dependencies across multiple machines.",
      "description": "Solidarity is an environment checker for project dependencies across multiple machines.",
      "agentUse": "Invoke solidarity from a shell for the documented use case: Solidarity is an environment checker for project dependencies across multiple machines.",
      "features": [
        "Command-line interface"
      ],
      "example": "solidarity snapshot",
      "website": "https://github.com/infinitered/solidarity",
      "docs": "https://github.com/infinitered/solidarity/blob/47470cff106808a629bcf5755460265f97d5b73d/README.md",
      "stars": 641,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:41:00.448Z"
    },
    {
      "slug": "soft-xcolor",
      "name": "xcolor",
      "repo": "Soft/xcolor",
      "category": "Terminal utilities",
      "command": "xcolor",
      "useCase": "Lightweight color picker for X11",
      "description": "Lightweight color picker for X11",
      "agentUse": "Invoke xcolor from a shell for the documented use case: Lightweight color picker for X11",
      "features": [
        "Command-line interface"
      ],
      "example": "xcolor 0.5.0",
      "website": "https://github.com/Soft/xcolor",
      "docs": "https://github.com/Soft/xcolor/blob/969d6525c4568a2fafd321fcd72a95481c5f3c7b/README.md",
      "stars": 517,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:41:00.656Z"
    },
    {
      "slug": "cutenode-good-first-issue",
      "name": "good-first-issue",
      "repo": "cutenode/good-first-issue",
      "category": "Git & collaboration",
      "command": "good-first-issue",
      "useCase": "🖥 CLI for finding good first issues",
      "description": "🖥 CLI for finding good first issues",
      "agentUse": "Invoke good-first-issue from a shell for the documented use case: 🖥 CLI for finding good first issues",
      "features": [
        "Command-line interface"
      ],
      "example": "good-first-issue thisisntarealprojectorgithuborg",
      "website": "https://github.com/cutenode/good-first-issue",
      "docs": "https://github.com/cutenode/good-first-issue/blob/af7ccf3c47511cc02c782d9c04d4011c1435cfb9/README.md",
      "stars": 842,
      "license": null,
      "checkedAt": "2026-12-06T15:41:01.148Z"
    },
    {
      "slug": "oberblastmeister-trashy",
      "name": "trashy",
      "repo": "oberblastmeister/trashy",
      "category": "Files & documents",
      "command": "trashy",
      "useCase": "a cli system trash manager, alternative to rm and trash-cli",
      "description": "a cli system trash manager, alternative to rm and trash-cli",
      "agentUse": "Invoke trashy from a shell for the documented use case: a cli system trash manager, alternative to rm and trash-cli",
      "features": [
        "Command-line interface"
      ],
      "example": "trashy first second third",
      "website": "https://github.com/oberblastmeister/trashy",
      "docs": "https://github.com/oberblastmeister/trashy/blob/7c48827e55bca5a3188d3de44afda3028837b34b/README.md",
      "stars": 538,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:41:01.428Z"
    },
    {
      "slug": "mov-cli-mov-cli",
      "name": "mov-cli",
      "repo": "mov-cli/mov-cli",
      "category": "Terminal utilities",
      "command": "mov-cli",
      "useCase": "Watch everything from your terminal.",
      "description": "Watch everything from your terminal.",
      "agentUse": "Invoke mov-cli from a shell for the documented use case: Watch everything from your terminal.",
      "features": [
        "Command-line interface"
      ],
      "example": "mov-cli -e",
      "website": "https://github.com/mov-cli/mov-cli",
      "docs": "https://github.com/mov-cli/mov-cli/blob/13399f91b8b4e811afc4f739eb7f0da1cd6acb57/README.md",
      "stars": 1346,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:41:01.765Z"
    },
    {
      "slug": "joelibaceta-video-to-ascii",
      "name": "video-to-ascii",
      "repo": "joelibaceta/video-to-ascii",
      "category": "Terminal utilities",
      "command": "video-to-ascii",
      "useCase": "It is a simple python package to play videos in the terminal using characters as pixels",
      "description": "It is a simple python package to play videos in the terminal using characters as pixels",
      "agentUse": "Invoke video-to-ascii from a shell for the documented use case: It is a simple python package to play videos in the terminal using characters as pixels",
      "features": [
        "Command-line interface"
      ],
      "example": "video-to-ascii -f myvideo.mp4",
      "website": "https://github.com/joelibaceta/video-to-ascii",
      "docs": "https://github.com/joelibaceta/video-to-ascii/blob/b04a494e6e1be429d18af2400425cea93f896377/README.md",
      "stars": 1875,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:41:01.963Z"
    },
    {
      "slug": "ipfs-shipyard-ipfs-deploy",
      "name": "ipfs-deploy",
      "repo": "ipfs-shipyard/ipfs-deploy",
      "category": "Cloud & deployment",
      "command": "ipfs-deploy",
      "useCase": "Old (2022) proof of concept:  Zero-Config CLI to Deploy Static Websites to IPFS",
      "description": "Old (2022) proof of concept:  Zero-Config CLI to Deploy Static Websites to IPFS",
      "agentUse": "Invoke ipfs-deploy from a shell for the documented use case: Old (2022) proof of concept:  Zero-Config CLI to Deploy Static Websites to IPFS",
      "features": [
        "Command-line interface"
      ],
      "example": "ipfs-deploy public/",
      "website": "https://github.com/ipfs-shipyard/ipfs-deploy",
      "docs": "https://github.com/ipfs-shipyard/ipfs-deploy/blob/79d16bf6edbcc3f023f39c7a38ec929316fc1fba/README.md",
      "stars": 1169,
      "license": null,
      "checkedAt": "2026-12-06T15:41:02.382Z"
    },
    {
      "slug": "yinnx-cmd-wrapped",
      "name": "cmd-wrapped",
      "repo": "YiNNx/cmd-wrapped",
      "category": "Terminal utilities",
      "command": "cmd-wrapped",
      "useCase": "👩‍💻 A CLI Tool for Command Line Insights",
      "description": "👩‍💻 A CLI Tool for Command Line Insights",
      "agentUse": "Invoke cmd-wrapped from a shell for the documented use case: 👩‍💻 A CLI Tool for Command Line Insights",
      "features": [
        "Command-line interface"
      ],
      "example": "cmd-wrapped 2024",
      "website": "https://github.com/YiNNx/cmd-wrapped",
      "docs": "https://github.com/YiNNx/cmd-wrapped/blob/c150a84c050261a4f8e96daab33f3cdcec7df3dd/README.md",
      "stars": 1286,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:41:02.650Z"
    },
    {
      "slug": "toblerity-fiona",
      "name": "Fiona",
      "repo": "Toblerity/Fiona",
      "category": "Files & documents",
      "command": "fio",
      "useCase": "Fiona reads and writes geographic data files",
      "description": "Fiona reads and writes geographic data files",
      "agentUse": "Invoke fio from a shell for the documented use case: Fiona reads and writes geographic data files",
      "features": [
        "Command-line interface"
      ],
      "example": "fio cat",
      "website": "https://github.com/Toblerity/Fiona",
      "docs": "https://github.com/Toblerity/Fiona/blob/ec9768a9389530a0570446e3c34ae91448d28cf4/README.rst",
      "stars": 1251,
      "license": "BSD-3-Clause",
      "checkedAt": "2026-12-06T15:41:02.867Z"
    },
    {
      "slug": "dutiyesh-chrome-extension-cli",
      "name": "chrome-extension-cli",
      "repo": "dutiyesh/chrome-extension-cli",
      "category": "Terminal utilities",
      "command": "chrome-extension-cli",
      "useCase": "🚀 The CLI for your next Chrome Extension",
      "description": "🚀 The CLI for your next Chrome Extension",
      "agentUse": "Invoke chrome-extension-cli from a shell for the documented use case: 🚀 The CLI for your next Chrome Extension",
      "features": [
        "Command-line interface"
      ],
      "example": "chrome-extension-cli my-extension",
      "website": "https://github.com/dutiyesh/chrome-extension-cli",
      "docs": "https://github.com/dutiyesh/chrome-extension-cli/blob/83cb2f1cfa598a017f0cb9e010810f7adc744445/README.md",
      "stars": 2459,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:41:03.255Z"
    },
    {
      "slug": "hustcer-star",
      "name": "star",
      "repo": "hustcer/star",
      "category": "Terminal utilities",
      "command": "star",
      "useCase": "A STock Analysis and Research tool for terminal(cli) users. 技术控和命令行爱好者的 A 股辅助分析工具。",
      "description": "A STock Analysis and Research tool for terminal(cli) users. 技术控和命令行爱好者的 A 股辅助分析工具。",
      "agentUse": "Invoke star from a shell for the documented use case: A STock Analysis and Research tool for terminal(cli) users. 技术控和命令行爱好者的 A 股辅助分析工具。",
      "features": [
        "Command-line interface"
      ],
      "example": "star      : 3",
      "website": "https://github.com/hustcer/star",
      "docs": "https://github.com/hustcer/star/blob/2bb8151b3b18437aa495515392994ab2eb2d8b21/README.md",
      "stars": 1062,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:41:03.485Z"
    },
    {
      "slug": "hfrost0-bilix",
      "name": "bilix",
      "repo": "HFrost0/bilix",
      "category": "Terminal utilities",
      "command": "bilix",
      "useCase": "⚡️Lightning-fast async download tool for bilibili and more",
      "description": "⚡️Lightning-fast async download tool for bilibili and more",
      "agentUse": "Invoke bilix from a shell for the documented use case: ⚡️Lightning-fast async download tool for bilibili and more",
      "features": [
        "Command-line interface"
      ],
      "example": "bilix v 'url'",
      "website": "https://github.com/HFrost0/bilix",
      "docs": "https://github.com/HFrost0/bilix/blob/bb5b234cdfe3fafc4db9d992b91091f2edf791e5/README.md",
      "stars": 1780,
      "license": "Apache-2.0",
      "checkedAt": "2026-12-06T15:41:03.735Z"
    },
    {
      "slug": "freedmand-semantra-python",
      "name": "semantra-python",
      "repo": "freedmand/semantra-python",
      "category": "Terminal utilities",
      "command": "semantra",
      "useCase": "Multi-tool for semantic search",
      "description": "Multi-tool for semantic search",
      "agentUse": "Invoke semantra from a shell for the documented use case: Multi-tool for semantic search",
      "features": [
        "Command-line interface"
      ],
      "example": "semantra doc.pdf",
      "website": "https://github.com/freedmand/semantra-python",
      "docs": "https://github.com/freedmand/semantra-python/blob/1aed8fd0057f6b3eb7946e0f351f9c668842774d/README.md",
      "stars": 2710,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:41:03.951Z"
    },
    {
      "slug": "swanandx-lemmeknow",
      "name": "lemmeknow",
      "repo": "swanandx/lemmeknow",
      "category": "Terminal utilities",
      "command": "lemmeknow",
      "useCase": "The fastest way to identify anything!",
      "description": "The fastest way to identify anything!",
      "agentUse": "Invoke lemmeknow from a shell for the documented use case: The fastest way to identify anything!",
      "features": [
        "Command-line interface"
      ],
      "example": "lemmeknow UC11L3JDgDQMyH8iolKkVZ4w --json",
      "website": "https://github.com/swanandx/lemmeknow",
      "docs": "https://github.com/swanandx/lemmeknow/blob/1ed4a6b75540bae403d834857a0ddc371f1ac2f9/README.md",
      "stars": 1135,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:41:04.156Z"
    },
    {
      "slug": "solidiquis-erdtree",
      "name": "erdtree",
      "repo": "solidiquis/erdtree",
      "category": "Files & documents",
      "command": "erd",
      "useCase": "A modern, cross-platform, multi-threaded, and general purpose filesystem and disk-usage utility that is aware of .gitignore and hidden file rules.",
      "description": "A modern, cross-platform, multi-threaded, and general purpose filesystem and disk-usage utility that is aware of .gitignore and hidden file rules.",
      "agentUse": "Invoke erd from a shell for the documented use case: A modern, cross-platform, multi-threaded, and general purpose filesystem and disk-usage utility that is aware of .gitignore and hidden file rules.",
      "features": [
        "Command-line interface"
      ],
      "example": "erd --config du",
      "website": "https://github.com/solidiquis/erdtree",
      "docs": "https://github.com/solidiquis/erdtree/blob/77199d97c3f14cfaf66a3c0c54c06d1f28d7e7ca/README.md",
      "stars": 2603,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:41:04.422Z"
    },
    {
      "slug": "zonemeen-musicn",
      "name": "musicn",
      "repo": "zonemeen/musicn",
      "category": "Cloud & deployment",
      "command": "msc",
      "useCase": "🎵 一个可播放及下载音乐的 Node.js 命令行工具",
      "description": "🎵 一个可播放及下载音乐的 Node.js 命令行工具",
      "agentUse": "Invoke msc from a shell for the documented use case: 🎵 一个可播放及下载音乐的 Node.js 命令行工具",
      "features": [
        "Command-line interface"
      ],
      "example": "msc --qrcode",
      "website": "https://github.com/zonemeen/musicn",
      "docs": "https://github.com/zonemeen/musicn/blob/14b3faa00aebfdb235022eb255bc4a346ed66c69/README.md",
      "stars": 1765,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:41:04.771Z"
    },
    {
      "slug": "ycd-manage-fastapi",
      "name": "manage-fastapi",
      "repo": "ycd/manage-fastapi",
      "category": "Terminal utilities",
      "command": "fastapi",
      "useCase": ":rocket: CLI tool for FastAPI. Generating new FastAPI projects & boilerplates made easy.    ",
      "description": ":rocket: CLI tool for FastAPI. Generating new FastAPI projects & boilerplates made easy.    ",
      "agentUse": "Invoke fastapi from a shell for the documented use case: :rocket: CLI tool for FastAPI. Generating new FastAPI projects & boilerplates made easy.    ",
      "features": [
        "Command-line interface"
      ],
      "example": "fastapi run",
      "website": "https://github.com/ycd/manage-fastapi",
      "docs": "https://github.com/ycd/manage-fastapi/blob/b1c266fb5eb73ce09f6ccc2fcb28b76be9fade4b/README.md",
      "stars": 1906,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:41:05.099Z"
    },
    {
      "slug": "abhagsain-ai-cli",
      "name": "ai-cli",
      "repo": "abhagsain/ai-cli",
      "category": "Terminal utilities",
      "command": "ai",
      "useCase": "Get answers for CLI commands from ChatGPT right from your terminal",
      "description": "Get answers for CLI commands from ChatGPT right from your terminal",
      "agentUse": "Invoke ai from a shell for the documented use case: Get answers for CLI commands from ChatGPT right from your terminal",
      "features": [
        "Command-line interface"
      ],
      "example": "ai ask \"Check process running on port\"",
      "website": "https://github.com/abhagsain/ai-cli",
      "docs": "https://github.com/abhagsain/ai-cli/blob/39d1c6f858f95f1193e6a0738bedccb59dc33709/README.md",
      "stars": 1166,
      "license": "GPL-3.0",
      "checkedAt": "2026-12-06T15:41:05.481Z"
    },
    {
      "slug": "annihil-github-spray",
      "name": "github-spray",
      "repo": "Annihil/github-spray",
      "category": "Git & collaboration",
      "command": "github-spray",
      "useCase": ":octocat: Draw on your GitHub contribution graph ░▒▓█",
      "description": ":octocat: Draw on your GitHub contribution graph ░▒▓█",
      "agentUse": "Invoke github-spray from a shell for the documented use case: :octocat: Draw on your GitHub contribution graph ░▒▓█",
      "features": [
        "Command-line interface"
      ],
      "example": "github-spray -t hello --multiplier 10 --push --origin https://github.com/John/hello.git",
      "website": "https://github.com/Annihil/github-spray",
      "docs": "https://github.com/Annihil/github-spray/blob/3d03719567563fbc88fc317bf6cf1a41787e9213/readme.md",
      "stars": 1472,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:41:05.854Z"
    },
    {
      "slug": "wustho-epr",
      "name": "epr",
      "repo": "wustho/epr",
      "category": "Terminal utilities",
      "command": "epr",
      "useCase": "CLI Epub Reader",
      "description": "CLI Epub Reader",
      "agentUse": "Invoke epr from a shell for the documented use case: CLI Epub Reader",
      "features": [
        "Command-line interface"
      ],
      "example": "epr dumas count mont",
      "website": "https://github.com/wustho/epr",
      "docs": "https://github.com/wustho/epr/blob/723c77d34d7f149a2c1bcadd99d288d26f66531d/README.md",
      "stars": 1419,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:41:06.218Z"
    },
    {
      "slug": "manrajgrover-football-cli",
      "name": "football-cli",
      "repo": "manrajgrover/football-cli",
      "category": "Terminal utilities",
      "command": "football",
      "useCase": "⚽ Command line interface for Hackers who love football",
      "description": "⚽ Command line interface for Hackers who love football",
      "agentUse": "Invoke football from a shell for the documented use case: ⚽ Command line interface for Hackers who love football",
      "features": [
        "Command-line interface"
      ],
      "example": "football scores -t \"Manchester United\" -l",
      "website": "https://github.com/manrajgrover/football-cli",
      "docs": "https://github.com/manrajgrover/football-cli/blob/37be3ab26b6e6e683d35b5de2c2608e84f8846e6/README.md",
      "stars": 1082,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:41:06.491Z"
    },
    {
      "slug": "c8r-kit",
      "name": "kit",
      "repo": "c8r/kit",
      "category": "Testing & quality",
      "command": "kit",
      "useCase": "Tools for developing, documenting, and testing React component libraries",
      "description": "Tools for developing, documenting, and testing React component libraries",
      "agentUse": "Invoke kit from a shell for the documented use case: Tools for developing, documenting, and testing React component libraries",
      "features": [
        "Command-line interface"
      ],
      "example": "kit examples",
      "website": "https://github.com/c8r/kit",
      "docs": "https://github.com/c8r/kit/blob/bd1e9d9088bf097dfaf007edc46596a7f72d1405/README.md",
      "stars": 1206,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:41:06.838Z"
    },
    {
      "slug": "maciek-roboblog-claude-code-usage-monitor",
      "name": "Claude-Code-Usage-Monitor",
      "repo": "Maciek-roboblog/Claude-Code-Usage-Monitor",
      "category": "Terminal utilities",
      "command": "claude-monitor",
      "useCase": "Real-time Claude Code usage monitor with predictions and warnings",
      "description": "Real-time Claude Code usage monitor with predictions and warnings",
      "agentUse": "Invoke claude-monitor from a shell for the documented use case: Real-time Claude Code usage monitor with predictions and warnings",
      "features": [
        "Command-line interface"
      ],
      "example": "claude-monitor --plan pro --theme dark --timezone \"America/New_York\"",
      "website": "https://github.com/Maciek-roboblog/Claude-Code-Usage-Monitor",
      "docs": "https://github.com/Maciek-roboblog/Claude-Code-Usage-Monitor/blob/c59a83bf943f329f0e61f1a29c760353ee1860a5/README.md",
      "stars": 8836,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:41:07.240Z"
    },
    {
      "slug": "hardikvasa-google-images-download",
      "name": "google-images-download",
      "repo": "hardikvasa/google-images-download",
      "category": "Browser automation",
      "command": "googleimagesdownload",
      "useCase": "Python Script to download hundreds of images from 'Google Images'. It is a ready-to-run code!",
      "description": "Python Script to download hundreds of images from 'Google Images'. It is a ready-to-run code!",
      "agentUse": "Invoke googleimagesdownload from a shell for the documented use case: Python Script to download hundreds of images from 'Google Images'. It is a ready-to-run code!",
      "features": [
        "Command-line interface"
      ],
      "example": "googleimagesdownload --keywords \"test\" --limit 1",
      "website": "https://github.com/hardikvasa/google-images-download",
      "docs": "https://github.com/hardikvasa/google-images-download/blob/9057dad76ce4bcdd20e9c332f4172ecb7c6c0559/docs/installation.md",
      "stars": 8707,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:41:07.456Z"
    },
    {
      "slug": "orkohunter-keep",
      "name": "keep",
      "repo": "OrkoHunter/keep",
      "category": "Terminal utilities",
      "command": "keep",
      "useCase": "A Meta CLI toolkit : Personal shell command keeper and snippets manager",
      "description": "A Meta CLI toolkit : Personal shell command keeper and snippets manager",
      "agentUse": "Invoke keep from a shell for the documented use case: A Meta CLI toolkit : Personal shell command keeper and snippets manager",
      "features": [
        "Command-line interface"
      ],
      "example": "keep new notes",
      "website": "https://github.com/OrkoHunter/keep",
      "docs": "https://github.com/OrkoHunter/keep/blob/6d6823bc5222738e3ea3422871b4b885d140a831/README.md",
      "stars": 631,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:41:07.654Z"
    },
    {
      "slug": "mkaz-termgraph",
      "name": "termgraph",
      "repo": "mkaz/termgraph",
      "category": "Terminal utilities",
      "command": "termgraph",
      "useCase": "A Python command-line and library that draws basic graphs in the terminal",
      "description": "A Python command-line and library that draws basic graphs in the terminal",
      "agentUse": "Invoke termgraph from a shell for the documented use case: A Python command-line and library that draws basic graphs in the terminal",
      "features": [
        "Command-line interface"
      ],
      "example": "termgraph data/ex1.dat",
      "website": "https://github.com/mkaz/termgraph",
      "docs": "https://github.com/mkaz/termgraph/blob/8ed81e21ce07db18393c7af9f77238f642546d3a/README.md",
      "stars": 3301,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:41:08.024Z"
    },
    {
      "slug": "krzysztof-o-spritesheet-js",
      "name": "spritesheet.js",
      "repo": "krzysztof-o/spritesheet.js",
      "category": "Terminal utilities",
      "command": "spritesheet-js",
      "useCase": "Command-line spritesheet generator supporting Starling / Sparrow, PIXI.js, Easel.js and cocos2d",
      "description": "Command-line spritesheet generator supporting Starling / Sparrow, PIXI.js, Easel.js and cocos2d",
      "agentUse": "Invoke spritesheet-js from a shell for the documented use case: Command-line spritesheet generator supporting Starling / Sparrow, PIXI.js, Easel.js and cocos2d",
      "features": [
        "Command-line interface"
      ],
      "example": "spritesheet-js assets/*.png",
      "website": "https://github.com/krzysztof-o/spritesheet.js",
      "docs": "https://github.com/krzysztof-o/spritesheet.js/blob/fa8411dcab0744286fbbd40a3b0fe013c7d54cb5/README.md",
      "stars": 567,
      "license": null,
      "checkedAt": "2026-12-06T15:41:08.225Z"
    },
    {
      "slug": "regolith-labs-ore-cli-legacy",
      "name": "ore-cli-legacy",
      "repo": "regolith-labs/ore-cli-legacy",
      "category": "Terminal utilities",
      "command": "ore",
      "useCase": "Command line interface for ORE cryptocurrency mining.",
      "description": "Command line interface for ORE cryptocurrency mining.",
      "agentUse": "Invoke ore from a shell for the documented use case: Command line interface for ORE cryptocurrency mining.",
      "features": [
        "Command-line interface"
      ],
      "example": "ore mine",
      "website": "https://github.com/regolith-labs/ore-cli-legacy",
      "docs": "https://github.com/regolith-labs/ore-cli-legacy/blob/63a9c0eb86682949a6f2f3a0155ae9fa6f19acd7/README.md",
      "stars": 1492,
      "license": null,
      "checkedAt": "2026-12-06T15:41:08.653Z"
    },
    {
      "slug": "sindresorhus-capture-website-cli",
      "name": "capture-website-cli",
      "repo": "sindresorhus/capture-website-cli",
      "category": "Terminal utilities",
      "command": "capture-website",
      "useCase": "Capture screenshots of websites from the command-line",
      "description": "Capture screenshots of websites from the command-line",
      "agentUse": "Invoke capture-website from a shell for the documented use case: Capture screenshots of websites from the command-line",
      "features": [
        "Command-line interface"
      ],
      "example": "capture-website https://sindresorhus.com --output=screenshot.png",
      "website": "https://github.com/sindresorhus/capture-website-cli",
      "docs": "https://github.com/sindresorhus/capture-website-cli/blob/032a6214826c77c099482f8a805326644501113d/readme.md",
      "stars": 856,
      "license": "MIT",
      "checkedAt": "2026-12-06T15:41:08.988Z"
    },
    {
      "slug": "sontek-snowmachine",
      "name": "snowmachine",
      "repo": "sontek/snowmachine",
      "category": "Terminal utilities",
      "command": "snowmachine",
      "useCase": "A python script that allows your terminal to snow.",
      "description": "A python script that allows your terminal to snow.",
      "agentUse": "Invoke snowmachine from a shell for the documented use case: A python script that allows your terminal to snow.",
      "features": [
        "Command-line interface"
      ],
      "example": "snowmachine snow",
      "website": "https://github.com/sontek/snowmachine",
      "docs": "https://github.com/sontek/snowmachine/blob/148abd32190b0a0a43700045e07eb915bdccbd8f/README.md",
      "stars": 609,
      "license": "BSD-3-Clause",
      "checkedAt": "2026-12-06T15:41:09.232Z"
    },
    {
      "slug": "biblio",
      "name": "Biblio",
      "repo": "thomasetienne/biblio",
      "category": "Files & documents",
      "command": "biblio",
      "useCase": "Find ebook editions",
      "description": "Search the live Anna’s Archive catalog for EPUB and PDF books by title, author or ISBN. Biblio verifies downloaded files and can retry a matching edition.",
      "agentUse": "Read search results as JSON and select a file by its checksum. Use the README’s Gutenberg EPUB to test a download in a scratch directory.",
      "features": [
        "JSON search results",
        "ISBN lookup",
        "Checksum verification",
        "Same-edition fallback"
      ],
      "example": "biblio search \"Pride and Prejudice Jane Austen\" --ext epub --lang en --limit 5 --json",
      "featured": false,
      "website": "https://github.com/thomasetienne/biblio",
      "docs": "https://github.com/thomasetienne/biblio#try-it",
      "stars": 0,
      "license": "MIT",
      "checkedAt": "2026-12-06T22:14:11.334Z"
    }
  ],
  "categories": [
    "Git & collaboration",
    "Browser automation",
    "Code search",
    "Data & APIs",
    "Agents & models",
    "Cloud & deployment",
    "Packages & environments",
    "Testing & quality",
    "Files & documents",
    "Productivity & communication",
    "Security & secrets",
    "Terminal utilities"
  ]
};
