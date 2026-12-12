import { WindowControls } from "#components";
import { gallery, photosLinks, profile } from "#constants";
import WindowWrapper from "#hoc/WindowWrapper";
import useWindowStore from "#store/window";
import { Mail, Search, Share } from "lucide-react";
import { useState } from "react";

// Photos: every sidebar album filters by real tags, search filters
// captions, share copies the portfolio link, mail opens a draft.
const Photos = () => {
    const { openWindow } = useWindowStore();
    const [album, setAlbum] = useState("Library");
    const [query, setQuery] = useState("");
    const [searchOpen, setSearchOpen] = useState(false);
    const [shared, setShared] = useState(false);

    const byAlbum = album === "Library"
        ? gallery
        : gallery.filter((photo) => photo.tags?.includes(album.toLowerCase()));
    const shown = byAlbum.filter((photo) =>
        photo.caption.toLowerCase().includes(query.trim().toLowerCase()),
    );

    const share = async () => {
        try {
            await navigator.clipboard.writeText("https://szark.org");
            setShared(true);
            setTimeout(() => setShared(false), 1600);
        } catch {
            window.open("https://szark.org", "_blank", "noopener,noreferrer");
        }
    };

    return (
        <>
            <div id="window-header">
                <WindowControls target="photos"/>
                <p className="font-bold text-gray-700">{album}</p>
                <div className="flex items-center gap-1 text-gray-500">
                    {searchOpen ? (
                        <input
                            autoFocus
                            type="text"
                            placeholder="Search photos"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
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

            <div className="flex w-full">
                <div className="sidebar">
                    <h2>Photos</h2>
                    <ul>
                        {photosLinks.map(({id, icon, title}) =>(
                            <li key={id} onClick={() => setAlbum(title)} className={album === title ? "bg-blue-100 text-blue-700" : ""}>
                                <img src={icon} alt={title} />
                                <p>{title}</p>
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
                            {shown.map(({ id, img, caption }) => (
                                <li
                                    key={id}
                                    onClick={() =>
                                        openWindow("imgfile", {
                                            id,
                                            name: caption,
                                            icon: "/images/image.png",
                                            kind: "file",
                                            fileType: "img",
                                            imageUrl: img,
                                        })
                                    }
                                >
                                    <img src={img} alt={caption} loading="lazy" />
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </>
    );
}

const PhotosWindow = WindowWrapper(Photos, "photos")

export default PhotosWindow;
