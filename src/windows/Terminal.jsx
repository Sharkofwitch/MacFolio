import { WindowControls } from "#components";
import { techStack } from "#constants";
import WindowWrapper from "#hoc/WindowWrapper";
import { Check, Flag } from "lucide-react";

const Terminal = () => {
    return (
        <>
            <div id="window-header">
                <WindowControls target="terminal" />
                <h2>Tech Stack</h2>
            </div>

            <div className="techstack">
                <p>
                    <span className="font-bold">@jakob %</span>
                    jakob --stack --current
                </p>

                <div className="label">
                    <span />
                    <p>Category</p>
                    <p>Technologies</p>
                </div>

                <ul className="content">
                    {techStack.map(({category, items})=>(
                        <li key={category} >
                            <Check className="check" size={20}/>
                            <h3>{category}</h3>
                            <p>{items.join(", ")}</p>
                        </li>
                    ))}
                </ul>
                <div className="footnote">
                    <p>
                        <Check size={20} /> {techStack.length} categories, kept current by hand
                     </p>

                    <p className="text-black">
                        <Flag size={15} fill="black"/>
                        Updated December 2026
                    </p>
                </div>
            </div>
        </>
    );
}

const TerminalWindow = WindowWrapper(Terminal, 'terminal');
 
export default TerminalWindow;