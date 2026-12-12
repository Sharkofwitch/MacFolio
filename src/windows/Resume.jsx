import { WindowControls } from "#components";
import { profile, resumeEntries } from "#constants";
import WindowWrapper from "#hoc/WindowWrapper";
import { Download } from "lucide-react";
import { Document, Page, pdfjs } from "react-pdf";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    "pdfjs-dist/build/pdf.worker.min.mjs",
    import.meta.url,
).toString();

const Resume = () => {
    return (
        <>
            <div id="window-header">
                <WindowControls target="resume" />
                <h2>Resume — {profile.name}</h2>
                <a href="/files/resume.pdf" download className="cursor-pointer" title="Download resume PDF">
                    <Download className="icon" />
                </a>
            </div>

            <div className="resume-body">
                <div className="resume-summary">
                    <p className="font-semibold text-gray-800">{profile.role}</p>
                    <p className="text-sm text-gray-500">{profile.location} · {profile.email}</p>
                    <ul>
                        {resumeEntries.map((entry) => (
                            <li key={`${entry.period}-${entry.title}`}>
                                <p className="resume-period">{entry.period}</p>
                                <div>
                                    <p className="font-semibold text-gray-800">{entry.title}</p>
                                    <p className="text-sm italic text-gray-500">{entry.org}</p>
                                    {entry.points.map((point) => (
                                        <p key={point} className="text-sm text-gray-600">— {point}</p>
                                    ))}
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="resume-pdf">
                    <Document file="/files/resume.pdf" loading={<p className="p-5 text-sm text-gray-500">Loading PDF…</p>}>
                        <Page pageNumber={1} width={420} renderTextLayer renderAnnotationLayer />
                    </Document>
                </div>
            </div>
        </>
    );
};

const ResumeWindow = WindowWrapper(Resume, "resume");
export default ResumeWindow;
