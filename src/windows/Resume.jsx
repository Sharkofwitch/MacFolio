import { WindowControls } from "#components";
import { profile } from "#constants";
import WindowWrapper from "#hoc/WindowWrapper";
import { Download, ExternalLink } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    "pdfjs-dist/build/pdf.worker.min.mjs",
    import.meta.url,
).toString();

// The PDF is the content. The side column only carries what the PDF
// does not: file facts, quick contact actions and a pointer to the
// rest of the desktop — no restated CV sections.
const Resume = () => {
    const pdfRef = useRef(null);
    const [pdfWidth, setPdfWidth] = useState(460);

    // PDF scales with the window (incl. maximized) instead of
    // sitting at a fixed 460px between grey gutters.
    useEffect(() => {
        const el = pdfRef.current;
        if (!el) return undefined;
        const update = () => setPdfWidth(Math.max(280, Math.min(el.clientWidth - 32, 900)));
        update();
        const observer = new ResizeObserver(update);
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <>
            <div id="window-header">
                <WindowControls target="resume" />
                <h2>Resume — {profile.name}</h2>
                <span className="w-10" aria-hidden="true" />
            </div>

            <div className="resume-body">
                <div className="resume-pdf" ref={pdfRef}>
                    <Document file="/files/resume.pdf" loading={<p className="p-5 text-sm text-gray-500">Loading PDF…</p>}>
                        <Page pageNumber={1} width={pdfWidth} renderTextLayer renderAnnotationLayer />
                    </Document>
                </div>

                <aside className="resume-side">
                    <p className="resume-side-title">One page, current</p>
                    <dl className="resume-facts">
                        <div><dt>Format</dt><dd>PDF, 1 page, A4</dd></div>
                        <div><dt>Language</dt><dd>English (German version on request)</dd></div>
                        <div><dt>Updated</dt><dd>December 2026</dd></div>
                        <div><dt>Based in</dt><dd>{profile.location}</dd></div>
                    </dl>

                    <div className="resume-actions">
                        <a href="/files/resume.pdf" download>
                            <Download size={15} /> Download PDF
                        </a>
                        <a href="/files/resume.pdf" target="_blank" rel="noopener noreferrer">
                            <ExternalLink size={15} /> Open in new tab
                        </a>
                        <a href={`mailto:${profile.email}?subject=Resume`}>
                            {profile.email}
                        </a>
                    </div>

                    <p className="resume-note">
                        Projects behind the CV entries live in the Projects
                        folder and in the Terminal — try <code>help</code> there.
                    </p>
                </aside>
            </div>
        </>
    );
};

const ResumeWindow = WindowWrapper(Resume, "resume");
export default ResumeWindow;
