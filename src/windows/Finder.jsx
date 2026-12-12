import { WindowControls } from "#components";
import { locations } from "#constants";
import WindowWrapper from "#hoc/WindowWrapper";
import useLocationStore from "#store/location";
import useWindowStore from "#store/window";
import clsx from "clsx";
import { ChevronLeft, ChevronRight, LayoutGrid, List, Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";

// Finder with working chrome: back/forward history, search filtering
// the current folder, icon/list view toggle, path + item-count
// status bar. Sidebar locations and featured projects as before.
const Finder = () => {
    const { openWindow } = useWindowStore();
    const { activeLocation, setActiveLocation } = useLocationStore();
    const [query, setQuery] = useState("");
    const [view, setView] = useState("grid");
    const historyRef = useRef({ stack: [], index: -1, navigating: false });

    useEffect(() => {
        const history = historyRef.current;
        if (!activeLocation) return;
        if (history.navigating) {
            history.navigating = false;
            return;
        }
        if (history.stack[history.index]?.id === activeLocation.id) return;
        history.stack = history.stack.slice(0, history.index + 1);
        history.stack.push(activeLocation);
        history.index += 1;
        setQuery("");
    }, [activeLocation]);

    const go = (delta) => {
        const history = historyRef.current;
        const next = history.index + delta;
        if (next < 0 || next >= history.stack.length) return;
        history.index = next;
        history.navigating = true;
        setActiveLocation(history.stack[next]);
    };
    const canBack = historyRef.current.index > 0;
    const canForward = historyRef.current.index < historyRef.current.stack.length - 1;

    const openItem = (item) => {
        if (item.fileType === "pdf") return openWindow("resume");
        if (item.kind === "folder") return setActiveLocation(item);
        if (item.fileType === "url" && item.href)
            return window.open(item.href, "_blank", "noopener,noreferrer");
        openWindow(`${item.fileType}file`, item);
    };

    const renderList = (name, items) => (
        <div>
            <h3>{name}</h3>
            <ul>
                {items.map((item) => (
                    <li
                        key={item.id}
                        onClick={() => setActiveLocation(item)}
                        className={clsx(item.id === activeLocation?.id ? "active" : "not-active")}
                    >
                        <img src={item.icon} className="w-4" alt="" />
                        <p className="text-sm font-medium truncate">{item.name}</p>
                    </li>
                ))}
            </ul>
        </div>
    );

    const isProjectFolder = Boolean(activeLocation?.project);
    const children = (activeLocation?.children ?? []).filter((item) =>
        item.name.toLowerCase().includes(query.trim().toLowerCase()),
    );
    const path = isProjectFolder
        ? `Projects › ${activeLocation.name}`
        : (activeLocation?.name ?? "");

    return (
        <>
            <div id="window-header">
                <WindowControls target="finder" />
                <div className="finder-toolbar">
                    <div className="finder-nav">
                        <button type="button" aria-label="Back" disabled={!canBack} onClick={() => go(-1)}>
                            <ChevronLeft size={16} />
                        </button>
                        <button type="button" aria-label="Forward" disabled={!canForward} onClick={() => go(1)}>
                            <ChevronRight size={16} />
                        </button>
                    </div>
                    <p className="font-bold text-gray-700">{activeLocation?.name}</p>
                </div>
                <div className="finder-tools">
                    <div className="finder-view-toggle" role="group" aria-label="View">
                        <button
                            type="button"
                            aria-label="Icon view"
                            className={view === "grid" ? "active" : ""}
                            onClick={() => setView("grid")}
                        >
                            <LayoutGrid size={15} />
                        </button>
                        <button
                            type="button"
                            aria-label="List view"
                            className={view === "list" ? "active" : ""}
                            onClick={() => setView("list")}
                        >
                            <List size={15} />
                        </button>
                    </div>
                    <label className="finder-search">
                        <Search size={14} />
                        <input
                            type="text"
                            placeholder="Search"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            aria-label="Search this folder"
                        />
                    </label>
                </div>
            </div>

            <div className="bg-white flex h-full min-h-[430px]">
                <div className="sidebar">
                    <div>
                        {renderList("Favorites", Object.values(locations))}
                        {renderList("Featured", locations.work.children.filter((f) => f.project?.group === "featured"))}
                    </div>
                </div>

                <div className="content">
                    {isProjectFolder ? (
                        <div className="mb-5">
                            <p className="text-base font-semibold text-gray-800">{activeLocation.project.tagline}</p>
                            <p className="text-xs font-roboto text-gray-500 mt-1">
                                {activeLocation.project.year} · {activeLocation.project.stack.join(" · ")}
                            </p>
                            {activeLocation.project.description?.map((para) => (
                                <p key={para} className="text-sm text-gray-600 leading-relaxed mt-2 max-w-prose">{para}</p>
                            ))}
                        </div>
                    ) : null}
                    {children.length === 0 ? (
                        <p className="text-sm text-gray-400 py-8 text-center">No items match “{query}”</p>
                    ) : view === "grid" ? (
                        <ul className="finder-grid">
                            {children.map((item) => (
                                <li key={item.id} onClick={() => openItem(item)} title={item.project?.tagline ?? item.name}>
                                    <img src={item.icon} alt="" />
                                    <p>{item.name}</p>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <ul className="finder-list">
                            {children.map((item) => (
                                <li key={item.id} onClick={() => openItem(item)}>
                                    <img src={item.icon} alt="" />
                                    <span className="finder-list-name">{item.name}</span>
                                    <span className="finder-list-meta">
                                        {item.project ? `${item.project.year} · ${item.project.stack.join(" · ")}` : item.kind === "folder" ? "Folder" : "File"}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>

            <div className="finder-status">
                <span>{path}</span>
                <span>{children.length} {children.length === 1 ? "item" : "items"}</span>
            </div>
        </>
    );
};

const FinderWindow = WindowWrapper(Finder, "finder");
export default FinderWindow;
