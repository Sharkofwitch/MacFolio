import { WindowControls } from "#components";
import { blogPosts } from "#constants";
import { useState } from "react";
import WindowWrapper from "#hoc/WindowWrapper";
import { ChevronLeft, ChevronRight, Copy, MoveRight, PanelLeft, Plus, Search, Share, ShieldHalf } from "lucide-react";

// Safari-style Writing & Links. Every toolbar control works: sidebar
// toggle, back/forward through entries, address/search field, share
// (copy link), new tab (szark.org), copy link of the selected entry.
const Safari = () => {
    const [query, setQuery] = useState("");
    const [sidebar, setSidebar] = useState(true);
    const [index, setIndex] = useState(0);
    const [copied, setCopied] = useState(false);

    const posts = blogPosts.filter((post) =>
        `${post.title} ${post.excerpt}`.toLowerCase().includes(query.toLowerCase()),
    );
    const current = posts[Math.min(index, Math.max(posts.length - 1, 0))];

    const copy = async (link) => {
        try {
            await navigator.clipboard.writeText(link);
            setCopied(true);
            setTimeout(() => setCopied(false), 1600);
        } catch {
            window.open(link, "_blank", "noopener,noreferrer");
        }
    };

    return (
        <>
            <div id="window-header">
                <WindowControls target="safari"/>

                <button
                    type="button"
                    className="ml-10 icon"
                    aria-label="Toggle sidebar"
                    onClick={() => setSidebar((open) => !open)}
                >
                    <PanelLeft size={16} />
                </button>

                <div className="flex items-center gap-1 ml-5">
                    <button
                        type="button"
                        className="icon"
                        aria-label="Back"
                        disabled={index <= 0}
                        onClick={() => setIndex((i) => Math.max(i - 1, 0))}
                    >
                        <ChevronLeft size={16} />
                    </button>
                    <button
                        type="button"
                        className="icon"
                        aria-label="Forward"
                        disabled={index >= posts.length - 1}
                        onClick={() => setIndex((i) => Math.min(i + 1, posts.length - 1))}
                    >
                        <ChevronRight size={16} />
                    </button>
                </div>

                <div className="flex-1 flex-center gap-3">
                    <ShieldHalf className="icon"/>
                    <div className="search">
                        <Search className="icon"/>
                        <input
                            type="text"
                            placeholder={current ? current.link.replace("https://", "") : "Search writing and links"}
                            value={query}
                            onChange={(e) => { setQuery(e.target.value); setIndex(0); }}
                            className="flex-1"
                            aria-label="Search writing and links"
                        />
                    </div>
                </div>

                <div className="flex items-center gap-5">
                    <button type="button" className="icon" aria-label="Share current link" title={copied ? "Copied" : "Copy link"} onClick={() => current && copy(current.link)}>
                        <Share size={16} />
                    </button>
                    <button type="button" className="icon" aria-label="Open szark.org in a new tab" onClick={() => window.open("https://szark.org", "_blank", "noopener,noreferrer")}>
                        <Plus size={16} />
                    </button>
                    <button type="button" className="icon" aria-label="Copy current link" onClick={() => current && copy(current.link)}>
                        <Copy size={16} />
                    </button>
                </div>
            </div>

            <div className="flex">
                {sidebar ? (
                    <aside className="safari-sidebar">
                        <h3>Reading List</h3>
                        <ul>
                            {posts.map((post, i) => (
                                <li key={post.id}>
                                    <button
                                        type="button"
                                        className={i === index ? "active" : ""}
                                        onClick={() => setIndex(i)}
                                    >
                                        {post.title}
                                    </button>
                                </li>
                            ))}
                        </ul>
                        {copied ? <p className="text-xs text-green-600 mt-3">Link copied ✓</p> : null}
                    </aside>
                ) : null}

                <div className="blog flex-1">
                    <h2>Writing &amp; Links</h2>
                    {posts.length === 0 ? (
                        <p className="text-sm text-gray-400">No entries match “{query}”</p>
                    ) : (
                        <div className="space-y-8">
                            {posts.map(({ id, image, title, date, link, excerpt}, i) =>(
                                <div key={id} className={`blog-post ${i === index ? "blog-current" : ""}`} onClick={() => setIndex(i)}>
                                    <div className="col-span-2">
                                        <img src={image} alt={title} loading="lazy" />
                                    </div>
                                    <div className="content">
                                        <p>{date}</p>
                                        <h3>{title}</h3>
                                        <p className="!text-sm text-gray-600">{excerpt}</p>
                                        <a href={link} target="_blank" rel="noopener noreferrer">
                                            Open <MoveRight className="icon-hover" />
                                        </a>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

const SafariWindow = WindowWrapper(Safari, "safari");

export default SafariWindow;
