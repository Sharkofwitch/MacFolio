import { WindowControls } from "#components";
import { locations } from "#constants";
import WindowWrapper from "#hoc/WindowWrapper";
import useLocationStore from "#store/location";
import useWindowStore from "#store/window";
import clsx from "clsx";
import { ChevronLeft } from "lucide-react";

const Finder = () => {
    const { openWindow } = useWindowStore();
    const { activeLocation, setActiveLocation } = useLocationStore();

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

    return (
        <>
            <div id="window-header">
                <WindowControls target="finder" />
                <p className="font-bold text-gray-600 flex items-center gap-2">
                    {isProjectFolder ? (
                        <button
                            type="button"
                            aria-label="Back to Projects"
                            className="flex items-center justify-center size-6 rounded-md bg-gray-100 border border-gray-200 text-gray-600 hover:bg-gray-200 transition-colors"
                            onClick={() => setActiveLocation(locations.work)}
                        >
                            <ChevronLeft size={16} />
                        </button>
                    ) : null}
                    <span>{activeLocation?.name}</span>
                </p>
                <span className="w-10" />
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
                    <ul className="finder-grid">
                        {activeLocation?.children.map((item) => (
                            <li key={item.id} onClick={() => openItem(item)} title={item.project?.tagline ?? item.name}>
                                <img src={item.icon} alt="" />
                                <p>{item.name}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </>
    );
};

const FinderWindow = WindowWrapper(Finder, "finder");
export default FinderWindow;
