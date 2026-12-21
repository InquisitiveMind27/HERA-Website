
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
    LockKeyhole,
    FlaskConical,
    Info
} from "lucide-react";

import {
    classifyResearchImage,
    validateResearchImage,
    isLocalClassifierEnvironment,
    type LiveClassifierResult
} from "../../services/liveClassifierApi";

export default function LiveClassifier() {

    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [token, setToken] = useState("");
    const [result, setResult] =
        useState<LiveClassifierResult | null>(null);

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [dragging, setDragging] = useState(false);
    const [consent, setConsent] = useState(false);

    const inputRef = useRef<HTMLInputElement>(null);
    const requestRef = useRef<AbortController | null>(null);

    const localEnvironment = isLocalClassifierEnvironment();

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

        if (loading || !localEnvironment || !consent) return;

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

        if (
            !file ||
            !consent ||
            loading ||
            !localEnvironment
        ) return;

        setLoading(true);
        setError("");
        setResult(null);

        const controller = new AbortController();

        requestRef.current = controller;

        try {

            const prediction = await classifyResearchImage(
                file,
                token,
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

            {!localEnvironment ? (

                <div className="hlc-offline">

                    <LockKeyhole size={30} />

                    <h3>
                        Restricted research environment
                    </h3>

                    <p>
                        Live image classification is currently
                        available only within the authorized
                        local research environment.
                    </p>

                    <p>
                        Public image uploads and patient
                        submissions are not enabled.
                    </p>

                </div>

            ) : (

                <>

                    <div className="hlc-consent">

                        <ShieldCheck size={22} />

                        <label>
                            <input
                                type="checkbox"
                                checked={consent}
                                onChange={(event) => {
                                    const accepted =
                                        event.target.checked;

                                    setConsent(accepted);

                                    if (!accepted) {
                                        clearImage();
                                        setToken("");
                                    }
                                }}
                            />

                            <span>
                                I confirm that I am using an
                                authorized research demonstration
                                image and not submitting patient
                                or clinical data.
                            </span>

                        </label>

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
                                disabled={loading || !consent}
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

                                        if (consent && !loading) {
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
                                        disabled={!consent || loading}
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

                            <div className="hlc-authorization">

                                <label htmlFor="hlc-token">
                                    <LockKeyhole size={15} />
                                    Local authorization token
                                </label>

                                <input
                                    id="hlc-token"
                                    type="password"
                                    value={token}
                                    autoComplete="off"
                                    spellCheck={false}
                                    disabled={loading || !consent}
                                    placeholder="Enter local access token"
                                    onChange={(event) => {

                                        setToken(event.target.value);
                                        setResult(null);
                                        setError("");
                                    }}
                                />

                                <small>
                                    Required for authorized local
                                    research access. Not saved by
                                    HERA.
                                </small>

                            </div>

                            <button
                                type="button"
                                className="hlc-classify"
                                disabled={
                                    !file ||
                                    !consent ||
                                    !/^[a-f0-9]{64}$/i.test(
                                        token.trim()
                                    ) ||
                                    loading
                                }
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

            )}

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
