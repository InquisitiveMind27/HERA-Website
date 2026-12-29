import ExtendedLiveClassifier from "./ExtendedLiveClassifier";

import "./liveClassifier.css";
import { CLASS_DEFINITIONS } from "./classDefinitions";
import { useEffect, useRef, useState } from "react";

import {
    UploadCloud,
    ImagePlus,
    ScanLine,
    ShieldCheck,
    AlertCircle,
    CheckCircle2,
    Loader2,
    X,
    FlaskConical,
    Info
} from "lucide-react";

import {
    classifyResearchImage,
    validateResearchImage,
    type LiveClassifierResult
} from "../../services/liveClassifierApi";

function OriginalLiveClassifier() {

    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);

    const [result, setResult] =
        useState<LiveClassifierResult | null>(null);

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [dragging, setDragging] = useState(false);


    const inputRef = useRef<HTMLInputElement>(null);
    const requestRef = useRef<AbortController | null>(null);



    useEffect(() => {

        if (!file) {
            setPreview(null);
            return;
        }

        const url = URL.createObjectURL(file);

        setPreview(url);

        return () => URL.revokeObjectURL(url);

    }, [file]);

    useEffect(() => {
        return () => requestRef.current?.abort();
    }, []);

    function selectImage(selected: File) {

        if (loading) return;

        setError("");
        setResult(null);

        try {

            validateResearchImage(selected);
            setFile(selected);

        } catch (err) {

            setFile(null);

            setError(
                err instanceof Error
                    ? err.message
                    : "Invalid image."
            );
        }

        if (inputRef.current) {
            inputRef.current.value = "";
        }
    }


    async function selectExample(url: string, name: string) {
        if (loading) return;
        setLoading(true);
        setError("");
        setResult(null);

        try {
            const response = await fetch(url);
            if (!response.ok) throw new Error("Sample image unavailable.");
            const blob = await response.blob();
            selectImage(new File([blob], name, { type: "image/png" }));
        } catch (err) {
            setError("Could not load sample image.");
        } finally {
            setLoading(false);
        }
    }

    function clearImage() {

        requestRef.current?.abort();

        setFile(null);
        setResult(null);
        setError("");
        setLoading(false);

        if (inputRef.current) {
            inputRef.current.value = "";
        }
    }

    async function handleClassification() {

        if (!file || loading) return;

        setLoading(true);
        setError("");
        setResult(null);

        const controller = new AbortController();

        requestRef.current = controller;

        try {

            const prediction = await classifyResearchImage(
                file,
                controller.signal
            );

            if (!controller.signal.aborted) {
                setResult(prediction);
            }

        } catch (err) {

            if (!controller.signal.aborted) {

                setError(
                    err instanceof Error
                        ? err.message
                        : "Classification failed."
                );
            }

        } finally {

            if (requestRef.current === controller) {
                setLoading(false);
                requestRef.current = null;
            }
        }
    }

    return (

        <section
            className="hera-live-classifier"
            aria-labelledby="hera-live-title"
        >

            <header className="hlc-header">

                <div className="hlc-header-icon">
                    <ScanLine size={28} />
                </div>

                <div>
                    <span className="hlc-eyebrow">
                        INTERACTIVE RESEARCH
                    </span>

                    <h2 id="hera-live-title">
                        HERA Live Classifier
                    </h2>

                    <p>
                        Explore uncertainty-aware embryo
                        morphology classification.
                    </p>
                </div>

                <span className="hlc-research-badge">
                    <FlaskConical size={14} />
                    Research prototype
                </span>

            </header>

            <>

                    <div className="hlc-consent">
        <ShieldCheck size={22} />
        <p>
            Research demonstration only. Use authorized
            research images, not patient or clinical data.
        </p>
    </div>

                    <div className="hlc-layout">

                        <div className="hlc-input-panel">

                            <h3>
                                <ImagePlus size={19} />
                                Research image
                            </h3>

                            <input
                                ref={inputRef}
                                type="file"
                                accept="image/png,image/jpeg"
                                hidden
                                disabled={loading}
                                onChange={(event) => {

                                    const selected =
                                        event.target.files?.[0];

                                    if (selected) {
                                        selectImage(selected);
                                    }
                                }}
                            />

                            {preview ? (

                                <div className="hlc-preview">

                                    <img
                                        src={preview}
                                        alt="Selected research image"
                                    />

                                    <button
                                        type="button"
                                        className="hlc-remove"
                                        onClick={clearImage}
                                        disabled={loading}
                                        aria-label="Remove image"
                                    >
                                        <X size={18} />
                                    </button>

                                </div>

                            ) : (

                                <div
                                    className={
                                        "hlc-dropzone" +
                                        (dragging
                                            ? " hlc-dragging"
                                            : "")
                                    }
                                    onDragOver={(event) => {
                                        event.preventDefault();

                                        if (!loading) {
                                            setDragging(true);
                                        }
                                    }}
                                    onDragLeave={() =>
                                        setDragging(false)
                                    }
                                    onDrop={(event) => {

                                        event.preventDefault();
                                        setDragging(false);

                                        const selected =
                                            event.dataTransfer.files[0];

                                        if (selected) {
                                            selectImage(selected);
                                        }
                                    }}
                                >

                                    <UploadCloud size={38} />

                                    <strong>
                                        Upload a research image
                                    </strong>

                                    <p>
                                        Drag and drop or browse files
                                    </p>

                                    <small>
                                        PNG or JPEG · Maximum 5 MB
                                    </small>

                                    <button
                                        type="button"
                                        className="hlc-browse"
                                        disabled={loading}
                                        onClick={() =>
                                            inputRef.current?.click()
                                        }
                                    >
                                        Browse images
                                    </button>

                                </div>

                            )}

                            {file && (

                                <div className="hlc-file-info">

                                    <span>{file.name}</span>

                                    <small>
                                        {(file.size / 1024).toFixed(1)}
                                        {" KB"}
                                    </small>

                                </div>

                            )}

                            

                            
<div className="hlc-examples">
    <h4>ED4 research examples</h4>
    <div className="hlc-example-grid">
        {[1, 2, 3].map(i => (
            <button
                key={i}
                type="button"
                disabled={loading}
                onClick={() => void selectExample(
                    `/ed4-demo/example-${i}.png`,
                    `ED4-example-${i}.png`
                )}
            >
                <img
                    src={`/ed4-demo/example-${i}.png`}
                    alt={`ED4 research example ${i}`}
                />
                <span>Example {i}</span>
            </button>
        ))}
    </div>
    <details className="hlc-example-credits">
        <summary>Image credits</summary>
        <a href="https://osf.io/3kc2d/overview"
           target="_blank" rel="noreferrer">
            ED4 research dataset
        </a>
    </details>
</div>

<button
                                type="button"
                                className="hlc-classify"
                                disabled={!file || loading}
                                onClick={handleClassification}
                            >

                                {loading ? (
                                    <>
                                        <Loader2
                                            size={20}
                                            className="hlc-spinner"
                                        />
                                        Analyzing image...
                                    </>
                                ) : (
                                    <>
                                        <ScanLine size={20} />
                                        Classify image
                                    </>
                                )}

                            </button>

                            {error && (

                                <div
                                    className="hlc-error"
                                    role="alert"
                                >
                                    <AlertCircle size={20} />
                                    <span>{error}</span>
                                </div>

                            )}

                        </div>

                        <div
                            className="hlc-result-panel"
                            aria-live="polite"
                            aria-busy={loading}
                        >

                            <h3>
                                <ScanLine size={19} />
                                Classification result
                            </h3>

                            {loading ? (

                                <div className="hlc-placeholder">

                                    <Loader2
                                        size={40}
                                        className="hlc-spinner"
                                    />

                                    <h4>Analyzing morphology</h4>

                                    <p>
                                        Processing the research image
                                        through the HERA model.
                                    </p>

                                </div>

                            ) : result ? (

                                <div
                                    className={
                                        "hlc-result " +
                                        (
                                            result.status === "retained"
                                                ? "hlc-retained"
                                                : "hlc-deferred"
                                        )
                                    }
                                >

                                    <div className="hlc-result-status">

                                        {result.status === "retained"
                                            ? <CheckCircle2 size={22} />
                                            : <AlertCircle size={22} />
                                        }

                                        {result.status === "retained"
                                            ? "Classification retained"
                                            : "Classification deferred"
                                        }

                                    </div>

                                    <h4 className="hlc-result-title">

                                        {result.status === "retained"
                                            ? `Class ${result.predictedClass} - ${
                                                CLASS_DEFINITIONS[result.predictedClass ?? 0]?.name
                                                ?? "Morphology category"
                                            }`
                                            : "Prediction withheld"
                                        }

                                    </h4>

                                    <p>
                                        {result.status === "retained"
                                            ? (
                                                CLASS_DEFINITIONS[result.predictedClass ?? 0]
                                                    ?.description ?? result.description
                                            )
                                            : result.description
                                        }
                                    </p>

                                    <div className="hlc-confidence">

                                        <span>
                                            Confidence assessment
                                        </span>

                                        <strong>
                                            {result.confidenceAssessment}
                                        </strong>

                                    </div>

                                    <div className="hlc-result-notice">

                                        <Info size={18} />

                                        <small>
                                            {result.disclaimer}
                                        </small>

                                    </div>

                                </div>

                            ) : (

                                <div className="hlc-placeholder">

                                    <ScanLine size={44} />

                                    <h4>Awaiting classification</h4>

                                    <p>
                                        Select an authorized research
                                        image to explore the model's
                                        classification.
                                    </p>

                                </div>

                            )}

                        </div>

                    </div>

                </>

<footer className="hlc-disclaimer">

                <ShieldCheck size={21} />

                <p>
                    HERA is a research and educational prototype.
                    Its predictions are not clinical assessments
                    of embryo viability, genetic health,
                    implantation potential, or suitability
                    for transfer or freezing.
                </p>

            </footer>

        </section>

    );
}

export default function LiveClassifier() {
    const [mode, setMode] = useState<"original" | "extended">("original");
    return <div className="space-y-5">
        <nav aria-label="Research classifier" className="flex flex-wrap gap-2 rounded-xl border border-white/10 bg-[#211e2d] p-3">
            <button aria-pressed={mode === "original"} onClick={() => setMode("original")}
                className={`rounded-lg px-4 py-3 text-sm font-semibold ${mode === "original" ? "bg-[#b9a5d8]/15 text-[#b9a5d8]" : "text-[#b8b1c4]"}`}>HERA Original</button>
            <button aria-pressed={mode === "extended"} onClick={() => setMode("extended")}
                className={`rounded-lg px-4 py-3 text-sm font-semibold ${mode === "extended" ? "bg-[#83c5b9]/15 text-[#83c5b9]" : "text-[#b8b1c4]"}`}>HERA-Morph + MUSE</button>
        </nav>
        {mode === "original" ? <OriginalLiveClassifier /> : <ExtendedLiveClassifier />}
    </div>;
}
