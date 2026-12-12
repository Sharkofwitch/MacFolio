import { WindowControls } from "#components";
import { gallery, photosLinks, profile } from "#constants";
import WindowWrapper from "#hoc/WindowWrapper";
import useWindowStore from "#store/window";
import { ChevronLeft, ChevronRight, Mail, Search, Share, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

// Photos: sensible default window size (see #photos in index.css),
// album filters by real tags, search filters captions, and clicking
// a thumbnail opens an in-window viewer with prev/next + arrow keys
// instead of spawning a separate oversized preview window.
const Photos = () => {
    const isOpen = useWindowStore((state) => state.windows.photos?.isOpen);
    const [album, setAlbum] = useState("Library");
    const [query, setQuery] = useState("");
    const [searchOpen, setSearchOpen] = useState(false);
    const [shared, setShared] = useState(false);
    const [viewer, setViewer] = useState(null); // index into `shown`

    const byAlbum = album === "Library"
        ? gallery
        : gallery.filter((photo) => photo.tags?.includes(album.toLowerCase()));
    const shown = byAlbum.filter((photo) =>
        photo.caption.toLowerCase().includes(query.trim().toLowerCase()),
    );

    const step = useCallback(
        (delta) => {
            setViewer((current) =>
                current === null || shown.length === 0
                    ? current
                    : (current + delta + shown.length) % shown.length,
            );
        },
        [shown.length],
    );

    useEffect(() => {
        if (viewer === null || !isOpen) return undefined;
        const onKey = (e) => {
            if (e.key === "ArrowRight") step(1);
            if (e.key === "ArrowLeft") step(-1);
            if (e.key === "Escape") setViewer(null);
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [viewer, isOpen, step]);

    const share = async () => {
        try {
            await navigator.clipboard.writeText("https://szark.org");
            setShared(true);
            setTimeout(() => setShared(false), 1600);
        } catch {
            window.open("https://szark.org", "_blank", "noopener,noreferrer");
        }
    };

    const current = viewer !== null ? shown[viewer] : null;

    return (
        <>
            <div id="window-header">
                <WindowControls target="photos" />
                <p className="font-bold text-gray-700">{album}</p>
                <div className="flex items-center gap-1 text-gray-500">
                    {searchOpen ? (
                        <input
                            autoFocus
                            type="text"
                            placeholder="Search photos"
                            value={query}
                            onChange={(e) => { setQuery(e.target.value); setViewer(null); }}
                            className="photos-search"
                            aria-label="Search photos"
                        />
                    ) : null}
                    <button type="button" className="icon" aria-label="Search photos" onClick={() => { setSearchOpen((open) => !open); setQuery(""); }}>
                        <Search size={16} />
                    </button>
                    <button type="button" className="icon" aria-label="Share portfolio link" onClick={share} title={shared ? "Link copied" : "Copy szark.org link"}>
                        <Share size={16} />
                    </button>
                    <a className="icon" aria-label="Email Jakob" href={`mailto:${profile.email}?subject=Your%20photography`}>
                        <Mail size={16} />
                    </a>
                </div>
            </div>

            <div className="photos-body">
                <div className="sidebar">
                    <h2>Photos</h2>
                    <ul>
                        {photosLinks.map(({ id, icon, title }) => (
                            <li
                                key={id}
                                onClick={() => { setAlbum(title); setViewer(null); }}
                                className={album === title ? "bg-blue-100 text-blue-700" : ""}
                            >
                                <img src={icon} alt={title} />
                                <p>{title}</p>
                                <span className="photos-count">
                                    {title === "Library"
                                        ? gallery.length
                                        : gallery.filter((p) => p.tags?.includes(title.toLowerCase())).length}
                                </span>
                            </li>
                        ))}
                    </ul>
                    <p className="photos-note">
                        More at{" "}
                        <a href="https://szark.org" target="_blank" rel="noopener noreferrer">szark.org</a>
                        {shared ? <span className="block text-green-600 mt-1">Link copied ✓</span> : null}
                    </p>
                </div>

                <div className="gallery">
                    {shown.length === 0 ? (
                        <p className="text-sm text-gray-400 py-10 text-center">No photos match “{query}”</p>
                    ) : (
                        <ul>
                            {shown.map((photo, index) => (
                                <li key={photo.id}>
                                    <button
                                        type="button"
                                        onClick={() => setViewer(index)}
                                        aria-label={`Open ${photo.caption}`}
                                    >
                                        <img src={photo.img} alt={photo.caption} loading="lazy" />
                                        <span>{photo.caption}</span>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                    <p className="photos-status">
                        {shown.length} {shown.length === 1 ? "photo" : "photos"} · {album}
                    </p>
                </div>

                {current ? (
                    <div className="photos-viewer" role="dialog" aria-label={current.caption}>
                        <button type="button" className="photos-viewer-close" aria-label="Close viewer" onClick={() => setViewer(null)}>
                            <X size={18} />
                        </button>
                        <button type="button" className="photos-viewer-nav prev" aria-label="Previous photo" onClick={() => step(-1)}>
                            <ChevronLeft size={22} />
                        </button>
                        <figure>
                            <img src={current.img} alt={current.caption} />
                            <figcaption>
                                {current.caption} · {viewer + 1} of {shown.length}
                                {current.tags?.length ? ` · ${current.tags.join(", ")}` : ""}
                            </figcaption>
                        </figure>
                        <button type="button" className="photos-viewer-nav next" aria-label="Next photo" onClick={() => step(1)}>
                            <ChevronRight size={22} />
                        </button>
                    </div>
                ) : null}
            </div>
        </>
    );
};

const PhotosWindow = WindowWrapper(Photos, "photos");

export default PhotosWindow;
