# Setting up on another computer

1. `git clone git@github.com:0xalihaider/Next-Web.git && cd Next-Web`
2. `npm install`
3. `cp .env.example .env.local` and fill in the values. Secrets are never committed.
4. Run `claude` in this folder, trust the folder, and accept the plugin install prompts
   (or use `/plugin`). Project skills in `.claude/skills/` load automatically.
5. `npm run dev`

Some media skills (`quickdesign`, `video-studio`, `real-sound`) need their own command-line
tools or accounts installed on that computer.

## Working on two computers

Run `git pull` before starting and commit and push when you stop.
