import { locations } from "#constants";
import useLocationStore from "#store/location";
import useWindowStore from "#store/window";
import { useGSAP } from "@gsap/react";
import { Draggable } from "gsap/Draggable";
import { useRef } from "react";

// Featured projects live on the desktop, like folders on a real Mac.
// Everything else is one Finder click away.
const featured = locations.work.children.filter((folder) => folder.project?.group === "featured");
const positions = ["top-[13vh] left-5", "top-[30vh] left-5", "top-[47vh] left-5", "top-[64vh] left-5"];

const Home = () => {
    const { setActiveLocation } = useLocationStore();
    const { openWindow } = useWindowStore();
    const listRef = useRef(null);

    const handleOpenProjectFinder = (project) => {
        setActiveLocation(project);
        openWindow("finder");
    };

    useGSAP(() => {
        const folders = listRef.current?.querySelectorAll(".folder") ?? [];
        const instances = [...folders].map((el, i) =>
            Draggable.create(el, {
                bounds: "main",
                edgeResistance: 0.65,
                minimumMovement: 6,
                onClick: () => handleOpenProjectFinder(featured[i]),
            })[0],
        );
        return () => instances.forEach((instance) => instance.kill());
    }, []);

    return (
        <section id="home">
            <ul ref={listRef}>
                {featured.map((project, i) => (
                    <li key={project.id} className={`group folder w-28 ${positions[i] ?? positions[0]}`} title={project.project.tagline}>
                        <img src="/images/folder.png" alt="" />
                        <p>{project.name}</p>
                    </li>
                ))}
            </ul>
        </section>
    );
};

export default Home;
