# Publish under Emmanueladegor

Repository: **[Emmanueladegor/codex-design-skills](https://github.com/Emmanueladegor/codex-design-skills)**.
Use this same repository for future updates. The first-publication steps below
are retained as a reference for forks or a fresh local checkout.

## First publication

1. Sign in to GitHub as Emmanueladegor and create a **public** repository named
   `codex-design-skills`. Leave README, license, and .gitignore initialization off;
   these files are already included here.
2. Open a terminal in the extracted **codex-design-skills** folder (or this local
   **design-toolkit** folder). Do not run the commands from the parent Ai-Roadmap project.
3. Run:

```sh
git init -b main
git add .
git diff --cached --stat
git commit -m "Add Codex design skills installer and sample app"
git remote add origin https://github.com/Emmanueladegor/codex-design-skills.git
git push -u origin main
```

If Git reports missing author identity, configure your own Git name and email first.
Do not put a GitHub token in the repository URL or any tracked file.

Check the Actions tab after pushing. The configured Windows/Linux jobs have not
been run locally; wait for them before announcing cross-platform support as tested.
Create release `v0.1.0` after reviewing the checks. You can attach the generated
release ZIP for people who prefer downloads over Git.

## Future updates

Keep using this same repository:

```sh
git add .
git diff --cached
git commit -m "Describe the skill improvement"
git push
```

Follow MAINTAINING.md before updating upstream pins or dependencies. If you choose
a different repository name, change the README clone URL and these instructions.
The local demo is not hosted automatically; a GitHub repository alone is not a
live website deployment.
