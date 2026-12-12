import { WindowControls } from "#components";
import { locations, profile, projects, resumeEntries, socials, techStack, webApps } from "#constants";
import WindowWrapper from "#hoc/WindowWrapper";
import useLocationStore from "#store/location";
import useWindowStore from "#store/window";
import { useEffect, useRef, useState } from "react";

// Live terminal: type `help`. Content comes from the same constants
// as every other window, so answers stay current. History with
// up/down arrows, tab completion, clickable links in output.
const PROMPT = "jakob@macfolio ~ %";

const WELCOME = [
    "Last login: today on ttys000",
    "",
    `Welcome to ${profile.name}'s terminal.`,
    "Type `help` to see what you can ask. `neofetch` is a good start.",
    "",
];

const HELP = [
    ["help", "this list"],
    ["about / whoami", "who Jakob is"],
    ["skills", "tech stack by category"],
    ["projects", "everything on this desktop"],
    ["project <name>", "details, e.g. `project uninav`"],
    ["experience / work", "jobs and roles"],
    ["education", "study and school"],
    ["contact", "email and location"],
    ["socials", "GitHub, LinkedIn, Instagram"],
    ["photography", "cameras and portfolio"],
    ["chess", "rating class and title"],
    ["languages", "spoken languages"],
    ["neofetch", "system summary, parody included"],
    ["ls / cat <file>", "look around the home folder"],
    ["open <app|site>", "open a window or website, e.g. `open photos`"],
    ["cv / resume", "open the Resume window"],
    ["echo <text>", "say it back"],
    ["date", "current date and time"],
    ["clear", "clear the screen"],
    ["exit", "close this window"],
];

const FILES = {
    "about.txt": () => profile.summary,
    "skills.txt": () => techStack.map((g) => `${g.category}: ${g.items.join(", ")}`),
    "contact.txt": () => [`${profile.name}`, profile.role, profile.location, profile.email],
    "todo.txt": () => [
        "- finish B.Sc. (2028)",
        "- keep szark.org honest",
        "- photograph more, scroll less",
    ],
};

const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const Terminal = () => {
    const { openWindow, closeWindow } = useWindowStore();
    const { setActiveLocation } = useLocationStore();
    const isOpen = useWindowStore((state) => state.windows.terminal?.isOpen);
    const [lines, setLines] = useState(() => WELCOME.map((text) => ({ kind: "out", text })));
    const [input, setInput] = useState("");
    const [history, setHistory] = useState([]);
    const [historyIndex, setHistoryIndex] = useState(null);
    const inputRef = useRef(null);
    const scrollRef = useRef(null);

    useEffect(() => {
        if (isOpen) requestAnimationFrame(() => inputRef.current?.focus());
    }, [isOpen]);

    useEffect(() => {
        // Double rAF: wait until the new lines are laid out, then
        // pin to the bottom so output + prompt are always visible.
        const raf = requestAnimationFrame(() =>
            requestAnimationFrame(() => {
                const el = scrollRef.current;
                if (el) el.scrollTop = el.scrollHeight;
            }),
        );
        return () => cancelAnimationFrame(raf);
    }, [lines, isOpen]);

    const print = (texts) =>
        setLines((prev) => [
            ...prev,
            ...texts.map((text) =>
                typeof text === "string" ? { kind: "out", text } : { kind: "out", ...text },
            ),
        ]);

    const findProject = (query) => {
        const q = slug(query);
        return projects.find(
            (p) => slug(p.name) === q || p.id === q || slug(p.name).startsWith(q),
        );
    };

    const openTarget = (target) => {
        const t = target.trim().toLowerCase();
        const windows = {
            projects: () => { setActiveLocation(locations.work); openWindow("finder"); },
            finder: () => { setActiveLocation(locations.work); openWindow("finder"); },
            about: () => { setActiveLocation(locations.about); openWindow("finder"); },
            photos: () => openWindow("photos"),
            gallery: () => openWindow("photos"),
            contact: () => openWindow("contact"),
            resume: () => openWindow("resume"),
            cv: () => openWindow("resume"),
            writing: () => openWindow("safari"),
            safari: () => openWindow("safari"),
            archive: () => { setActiveLocation(locations.trash); openWindow("finder"); },
        };
        if (windows[t]) {
            windows[t]();
            return [`Opening ${t}…`];
        }
        const site = webApps.find((app) => slug(app.name) === slug(t) || app.id === t);
        if (site) {
            window.open(site.href, "_blank", "noopener,noreferrer");
            return [`Opening ${site.href} …`];
        }
        const project = findProject(t);
        if (project) {
            const folder = [...locations.work.children, ...locations.playground.children]
                .find((f) => f.id === project.id);
            if (folder) setActiveLocation(folder);
            openWindow("finder");
            return [`Opening ${project.name} in Projects…`];
        }
        return [`open: nothing called "${target}" — try \`open photos\` or \`projects\`.`];
    };

    const run = (raw) => {
        const trimmed = raw.trim();
        const [cmd, ...rest] = trimmed.split(/\s+/);
        const arg = rest.join(" ");
        const command = (cmd || "").toLowerCase();

        switch (command) {
            case "":
                return [];
            case "help":
                return [
                    "Available commands:",
                    ...HELP.map(([name, desc]) => `  ${name.padEnd(20)} ${desc}`),
                    "",
                    "Tip: up/down arrows browse history, Tab completes.",
                ];
            case "about":
            case "whoami":
                return [profile.name, profile.role, "", ...profile.summary];
            case "skills":
            case "stack":
                return techStack.flatMap((g) => [`${g.category}:`, `  ${g.items.join(", ")}`]);
            case "projects":
                return [
                    ...projects.map((p) => `  ${p.name.padEnd(26)} ${p.year}`),
                    "",
                    "Details: `project <name>`, e.g. `project retro-notebook`.",
                ];
            case "project": {
                if (!arg) return ["usage: project <name> — see `projects`."];
                const project = findProject(arg);
                if (!project) return [`project: no project matching "${arg}". Try \`projects\`.`];
                return [
                    `${project.name} (${project.year})`,
                    project.tagline,
                    "",
                    ...project.description,
                    "",
                    `Stack: ${project.stack.join(" · ")}`,
                    ...project.links.map((link) => ({ text: `  ${link.label}: ${link.href}`, href: link.href })),
                ];
            }
            case "experience":
            case "work":
                return resumeEntries
                    .filter((e) => !e.title.startsWith("B.Sc.") && !e.title.startsWith("Abitur"))
                    .flatMap((e) => [`${e.period}  ${e.title}`, `  ${e.org}`, ...e.points.map((p) => `  - ${p}`), ""]);
            case "education":
                return resumeEntries
                    .filter((e) => e.title.startsWith("B.Sc.") || e.title.startsWith("Abitur"))
                    .flatMap((e) => [`${e.period}  ${e.title}`, `  ${e.org}`, ...e.points.map((p) => `  - ${p}`), ""]);
            case "contact":
                return [
                    profile.name,
                    profile.location,
                    { text: profile.email, href: `mailto:${profile.email}` },
                    "Fastest way to reach me is email.",
                ];
            case "socials":
                return socials.map((s) => ({ text: `  ${s.text.padEnd(14)} ${s.link}`, href: s.link }));
            case "photography":
            case "photos":
                return [
                    "Analogue: Yashica (36 frames per roll, lenses older than me).",
                    "Digital: Leica T.",
                    "Portfolio, photos paired with poems:",
                    { text: "  https://szark.org", href: "https://szark.org" },
                    "Or type `open photos` for the gallery on this desktop.",
                ];
            case "chess":
                return [
                    "FIDE Arena International Master (Blitz/Rapid).",
                    "Longer-term direction: research and teaching in computer science.",
                ];
            case "languages":
                return ["German (native) · English (C1) · French (B2) · Polish (B2)"];
            case "neofetch":
                return [
                    "        ▄▄▄▄▄▄        jakob@macfolio",
                    "      ▄████████▄      ─────────────────",
                    "     ███▀    ▀███     OS: macfolio (browser edition)",
                    "     ███      ███     Host: Altenbeken, Germany",
                    "      ▀████████▀      Kernel: theoretical CS",
                    "        ▀▀▀▀▀▀        Uptime: B.Sc. since Oct 2025",
                    "                      Shell: zsh (this one)",
                    "                      Editor: Neovim",
                    "                      Stack: Python · TypeScript · Java · C#",
                    "                      Camera: Leica T / Yashica",
                    "                      Chess: Arena International Master",
                ];
            case "ls":
                return [Object.keys(FILES).join("   ") + "   projects/"];
            case "cat": {
                const file = FILES[arg.toLowerCase()];
                if (!arg) return ["usage: cat <file> — see `ls`."];
                return file ? file() : [`cat: ${arg}: No such file. Try \`ls\`.`];
            }
            case "cd":
                return arg ? [`cd: ${arg}: this home folder is small; \`ls\` shows all of it.`] : [];
            case "open":
                return arg ? openTarget(arg) : ["usage: open <app|site> — e.g. `open photos`, `open szark.org`."];
            case "cv":
            case "resume":
                openWindow("resume");
                return ["Opening Resume…"];
            case "echo":
                return [arg];
            case "date":
                return [new Date().toLocaleString("en-GB", { dateStyle: "full", timeStyle: "medium" })];
            case "pwd":
                return ["/Users/jakob"];
            case "sudo":
                return arg.toLowerCase().includes("sandwich")
                    ? ["Okay. 🥪 (xkcd 149 — a classic.)"]
                    : ["jakob is not in the sudoers file. This incident will be reported to Jakob."];
            case "rm":
                return ["rm: permission denied — this desktop is load-bearing."];
            case "vim":
            case "nvim":
            case "emacs":
                return [`${command}: already open in spirit. (Neovim, obviously.)`];
            case "exit":
            case "quit":
                setTimeout(() => closeWindow("terminal"), 250);
                return ["logout"];
            case "clear":
                setLines([]);
                return null;
            default:
                return [`zsh: command not found: ${command} — type \`help\`.`];
        }
    };

    const submit = (e) => {
        e.preventDefault();
        const raw = input;
        setInput("");
        setHistoryIndex(null);
        if (raw.trim()) setHistory((prev) => [raw, ...prev].slice(0, 50));
        const output = run(raw);
        setLines((prev) => [
            ...(output === null ? [] : prev),
            { kind: "in", text: `${PROMPT} ${raw}` },
            ...(output ?? []).map((text) =>
                typeof text === "string" ? { kind: "out", text } : { kind: "out", ...text },
            ),
        ]);
    };

    const complete = () => {
        const parts = input.split(/\s+/);
        const last = parts[parts.length - 1].toLowerCase();
        if (!last) return;
        const candidates = parts.length === 1
            ? HELP.map(([name]) => name.split(" ")[0])
            : [
                ...projects.map((p) => p.id),
                ...Object.keys(FILES),
                "photos", "contact", "resume", "projects", "about", "writing",
                ...webApps.map((app) => app.id),
            ];
        const matches = [...new Set(candidates)].filter((c) => c.startsWith(last));
        if (matches.length === 1) {
            parts[parts.length - 1] = matches[0];
            setInput(parts.join(" ") + " ");
        } else if (matches.length > 1) {
            print([matches.join("   ")]);
        }
    };

    const onKeyDown = (e) => {
        if (e.key === "ArrowUp") {
            e.preventDefault();
            if (history.length === 0) return;
            const next = historyIndex === null ? 0 : Math.min(historyIndex + 1, history.length - 1);
            setHistoryIndex(next);
            setInput(history[next]);
        } else if (e.key === "ArrowDown") {
            e.preventDefault();
            if (historyIndex === null) return;
            const next = historyIndex - 1;
            if (next < 0) {
                setHistoryIndex(null);
                setInput("");
            } else {
                setHistoryIndex(next);
                setInput(history[next]);
            }
        } else if (e.key === "Tab") {
            e.preventDefault();
            complete();
        } else if (e.key === "l" && e.ctrlKey) {
            e.preventDefault();
            setLines([]);
        }
    };

    return (
        <>
            <div id="window-header" className="terminal-header">
                <WindowControls target="terminal" />
                <h2>jakob — -zsh</h2>
                <span className="terminal-header-spacer" />
            </div>

            <div
                className="terminal-body"
                ref={scrollRef}
                onClick={() => inputRef.current?.focus()}
            >
                {lines.map((line, i) => (
                    <p key={i} className={line.kind === "in" ? "terminal-in" : "terminal-out"}>
                        {line.href ? (
                            <a href={line.href} target="_blank" rel="noopener noreferrer">{line.text}</a>
                        ) : (
                            line.text || " "
                        )}
                    </p>
                ))}
                <form className="terminal-form" onSubmit={submit}>
                    <label htmlFor="terminal-input">{PROMPT}</label>
                    <input
                        id="terminal-input"
                        ref={inputRef}
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={onKeyDown}
                        autoComplete="off"
                        autoCapitalize="off"
                        autoCorrect="off"
                        spellCheck={false}
                        aria-label="Terminal command input. Type help for commands."
                    />
                </form>
            </div>
        </>
    );
};

const TerminalWindow = WindowWrapper(Terminal, "terminal");

export default TerminalWindow;
