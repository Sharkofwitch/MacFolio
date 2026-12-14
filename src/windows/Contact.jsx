import { WindowControls } from "#components";
import { profile, socials } from "#constants";
import WindowWrapper from "#hoc/WindowWrapper";

const Contact = () => {
    return (
        <>
            <div id="window-header">
                <WindowControls target="contact" />
                <h2>Contact</h2>
                <span className="w-10" />
            </div>

            <div className="p-5 space-y-5">
                <div className="flex items-center gap-4">
                    <img src="/images/jakob-3.jpg" alt={profile.name} className="w-20 h-20 rounded-full object-cover flex-none" />
                    <div>
                        <h3>{profile.name}</h3>
                        <p className="text-sm text-gray-600">{profile.role}</p>
                        <p className="text-sm text-gray-500">{profile.location}</p>
                    </div>
                </div>
                <p>
                    The fastest way to reach me is email:{" "}
                    <a className="text-blue-600 hover:underline" href={`mailto:${profile.email}`}>{profile.email}</a>
                </p>
                <ul>
                    {socials.map(({ id, bg, link, icon, text, wide }) => (
                        <li key={id} style={{ backgroundColor: bg }} className={wide ? "col-span-2" : undefined}>
                            <a href={link} target="_blank" rel="noopener noreferrer" title={text}>
                                <img src={icon} alt="" className="size-5" />
                                <p>{text}</p>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </>
    );
};

const ContactWindow = WindowWrapper(Contact, "contact");
export default ContactWindow;
