import dayjs from "dayjs";
import { useEffect, useState } from "react";
import { locations, navIcons, navLinks } from "#constants";
import useLocationStore from "#store/location";
import useWindowStore from "#store/window";

const Navbar = () => {
    const { openWindow } = useWindowStore();
    const { setActiveLocation } = useLocationStore();
    const [now, setNow] = useState(() => dayjs());

    useEffect(() => {
        const timer = setInterval(() => setNow(dayjs()), 20000);
        return () => clearInterval(timer);
    }, []);

    const handleNav = (type) => {
        if (type === "about") {
            setActiveLocation(locations.about);
            openWindow("finder");
            return;
        }
        if (type === "finder") setActiveLocation(locations.work);
        openWindow(type);
    };

    return (
        <nav>
            <div>
                <img src="/images/logo.svg" alt="logo" />
                <p className="font-bold">Jakob MacFolio</p>
                <ul>
                    {navLinks.map(({ id, name, type }) => (
                        <li key={id} onClick={() => handleNav(type)}>
                            <p>{name}</p>
                        </li>
                    ))}
                </ul>
            </div>
            <div>
                <ul>
                    {navIcons.map((icon) => (
                        <li key={icon.id}>
                            <img src={icon.img} alt="" />
                        </li>
                    ))}
                </ul>
                <time>{now.format("ddd MMM D h:mm A")}</time>
            </div>
        </nav>
    );
};

export default Navbar;
