import { WindowControls } from "#components";
import { gallery, photosLinks } from "#constants";
import WindowWrapper from "#hoc/WindowWrapper";
import useWindowStore from "#store/window";
import { Mail, Search } from "lucide-react";
import { useState } from "react";

const Photos = () => {
    const { openWindow } = useWindowStore();
    const [album, setAlbum] = useState("Library");
    const shown = album === "Favorites" ? gallery.slice(0, 3) : gallery;

    return (
        <>
            <div id="window-header">
                <WindowControls target="photos"/>
                <div className="w-full flex justify-end items-center gap-3 text-gray-500">
                    <Mail className="icon" />
                    <Search className="icon" />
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
                </div>

                <div className="gallery">
                    <ul>
                        {shown.map(({ id, img }) => (
                            <li
                                key={id}
                                onClick={() =>
                                    openWindow("imgfile", {
                                        id,
                                        name: "Photograph",
                                        icon: "/images/image.png",
                                        kind: "file",
                                        fileType: "img",
                                        imageUrl: img,
                                    })
                                }
                            >
                                <img src={img} alt={`Gallery image ${id}`} />
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </>
    );
}

const PhotosWindow = WindowWrapper(Photos, "photos")
 
export default PhotosWindow;