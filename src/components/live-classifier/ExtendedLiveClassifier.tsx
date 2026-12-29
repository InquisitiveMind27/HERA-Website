import { useEffect, useRef, useState } from "react";
import { AlertCircle, ImagePlus, Loader2, ScanLine, ShieldCheck } from "lucide-react";

const API_BASE = import.meta.env.VITE_HERA_API_URL || "/api/live";
const endpoints = ["EXP", "ICM", "TE"] as const;
type Endpoint = typeof endpoints[number];
type Morph = { code: number; confidence: number; probabilities: number[] };
type Result = {
    status: "complete";
    morphModel: string;
    morphology: Record<Endpoint, Morph>;
    disagreement: Record<Endpoint, { score: number; model: string }>;
    researchOnly: boolean;
    disclaimer: string;
};
type Sample = { label: string; url: string };
const labels: Record<Endpoint, string> = { EXP: "Expansion", ICM: "Inner cell mass", TE: "Trophectoderm" };
const panel = "rounded-2xl border border-white/10 bg-[#211e2d] p-5 md:p-6";
const button = "rounded-xl border border-white/15 px-4 py-3 text-sm font-semibold transition hover:border-[#83c5b9] disabled:opacity-50";

function validResult(value: unknown): value is Result {
    const item = value as Result;
    return !!item && item.status === "complete" && item.researchOnly === true &&
        item.morphModel === "F1_seed42" &&
        endpoints.every((task) => {
            const m = item.morphology?.[task];
            const d = item.disagreement?.[task];
            const count = task === "EXP" ? 5 : 3;
            return !!m && Number.isInteger(m.code) && m.code >= 0 && m.code < count &&
                Number.isFinite(m.confidence) && m.confidence >= 0 && m.confidence <= 1 &&
                !!d && Number.isFinite(d.score) && d.score >= 0 && d.score <= 1;
        });
}

export default function ExtendedLiveClassifier() {
    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [samples, setSamples] = useState<Sample[]>([]);
    const [result, setResult] = useState<Result | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const controller = useRef<AbortController | null>(null);
    const picker = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const abort = new AbortController();
        fetch("/kromp-demo/manifest.json", {signal: abort.signal})
            .then((r) => r.ok ? r.json() : [])
            .then((v: unknown) => {
                if (Array.isArray(v)) setSamples(v.filter((s): s is Sample =>
                    !!s && typeof s.label === "string" && typeof s.url === "string" &&
                    /^\/kromp-demo\/example-\d+\.png$/.test(s.url)));
            }).catch(() => {});
        return () => { abort.abort(); controller.current?.abort(); };
    }, []);

    useEffect(() => {
        if (!file) { setPreview(null); return; }
        const url = URL.createObjectURL(file);
        setPreview(url);
        return () => URL.revokeObjectURL(url);
    }, [file]);

    function select(next: File) {
        setError("");
        setResult(null);
        setFile(null);
        if (!["image/png", "image/jpeg"].includes(next.type) || !next.size || next.size > 4*1024*1024) {
            setError("Choose a PNG or JPEG research image smaller than 4 MB.");
            return;
        }
        setFile(next);
    }

    async function sample(item: Sample) {
        if (loading) return;
        setLoading(true); setError(""); setResult(null);
        const abort = new AbortController();
        controller.current = abort;
        try {
            const r = await fetch(item.url, {signal: abort.signal});
            if (!r.ok) throw new Error("Example image could not be loaded.");
            const blob = await r.blob();
            if (!abort.signal.aborted) select(new File([blob], "research-example.png", {type:"image/png"}));
        } catch (err) {
            if (!abort.signal.aborted) setError(err instanceof Error ? err.message : "Example could not be loaded.");
        } finally {
            if (controller.current === abort) { setLoading(false); controller.current = null; }
        }
    }

    async function predict() {
        if (!file || loading) return;
        setLoading(true); setError(""); setResult(null);
        const abort = new AbortController();
        controller.current = abort;
        try {
            const response = await fetch(`${API_BASE}/predict/morph-muse`, {
                method: "POST", headers: {"Content-Type": file.type}, body: file,
                signal: abort.signal, cache: "no-store", credentials: "omit", redirect: "error"
            });
            if (!response.ok) throw new Error("Extended inference is unavailable. Please try again later.");
            const data: unknown = await response.json();
            if (!validResult(data)) throw new Error("Unexpected model response.");
            if (!abort.signal.aborted) setResult(data);
        } catch (err) {
            if (!abort.signal.aborted) setError(err instanceof Error ? err.message : "Prediction failed.");
        } finally {
            if (controller.current === abort) { setLoading(false); controller.current = null; }
        }
    }

    return (
        <section className="space-y-5 text-white" aria-labelledby="extended-live-title">
            <header className={panel}>
                <div className="flex items-center gap-3 text-[#83c5b9]"><ScanLine size={28}/><span className="text-sm font-semibold">Interactive research</span></div>
                <h2 id="extended-live-title" className="mt-3 text-3xl font-semibold md:text-4xl">HERA-Morph + MUSE</h2>
                <p className="mt-3 max-w-3xl text-[#b8b1c4]">Explore Kromp morphological class predictions and experimental expert-disagreement scores, produced by the frozen research models.</p>
            </header>
            <div className="flex gap-3 rounded-xl border border-[#83c5b9]/25 bg-[#83c5b9]/5 p-4 text-sm text-[#b8b1c4]"><ShieldCheck className="shrink-0 text-[#83c5b9]" size={22}/><p>Use authorized research images only. Do not upload patient or clinical data. Not for clinical decisions or embryo selection.</p></div>
            <div className="grid gap-5 lg:grid-cols-2">
                <div className={panel}>
                    <h3 className="flex items-center gap-2 text-lg font-semibold"><ImagePlus size={20}/> Research image</h3>
                    <input hidden ref={picker} type="file" accept="image/png,image/jpeg" disabled={loading}
                        onChange={(e) => { const selected=e.target.files?.[0]; if(selected) select(selected); e.target.value=""; }}/>
                    <div className="mt-5 overflow-hidden rounded-xl border border-white/10 bg-[#171522]">
                        {preview ? <img className="aspect-square w-full object-contain" src={preview} alt="Selected research embryo"/> :
                            <button disabled={loading} onClick={()=>picker.current?.click()} className="flex min-h-60 w-full flex-col items-center justify-center gap-3 text-[#b8b1c4]"><ImagePlus size={42}/>Select an authorized research image</button>}
                    </div>
                    {samples.length>0 && <div className="mt-5">
                        <h4 className="text-sm font-semibold text-[#b8b1c4]">Kromp research examples</h4>
    <p className="mt-2 text-xs leading-relaxed text-[#b8b1c4]">
      Images from Kromp et al. (2023),
      <a className="ml-1 underline" href="https://doi.org/10.6084/m9.figshare.20123153.v3" target="_blank" rel="noreferrer">dataset v3</a>,
      licensed under
      <a className="ml-1 underline" href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a>.
      Images selected, renamed and converted to RGB.
    </p>
                        <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">{samples.map(s=>
                            <button key={s.url} disabled={loading} onClick={()=>void sample(s)} className="overflow-hidden rounded-lg border border-white/10 bg-[#171522] p-1 hover:border-[#83c5b9]">
                                <img src={s.url} alt={s.label} className="aspect-square w-full object-contain"/><span className="text-xs text-[#b8b1c4]">{s.label}</span>
                            </button>)}</div>
                    </div>}
                    <div className="mt-5 flex flex-wrap gap-3">
                        <button disabled={loading} className={button} onClick={()=>picker.current?.click()}>Upload image</button>
                        <button disabled={loading || !file} className={button+" bg-[#83c5b9]/15 text-[#83c5b9]"} onClick={()=>void predict()}>{loading ? <span className="flex items-center gap-2"><Loader2 className="animate-spin" size={16}/>Processing</span>:"Run live prediction"}</button>
                    </div>
                    {error && <p role="alert" className="mt-4 flex items-start gap-2 text-sm text-rose-300"><AlertCircle size={18} className="shrink-0"/>{error}</p>}
                </div>
                <div className={panel} aria-live="polite">
                    <h3 className="text-lg font-semibold">Model results</h3>
                    {loading ? <div className="mt-8 flex items-center gap-3 text-[#b8b1c4]"><Loader2 size={24} className="animate-spin"/>Computing frozen-model inference...</div> :
                    result ? <div className="mt-5 space-y-5">
                        {endpoints.map(task => {
                            const morph=result.morphology[task];
                            const disagree=result.disagreement[task];
                            return <div key={task} className="rounded-xl border border-white/10 bg-[#171522] p-4">
                                <div className="flex items-center justify-between gap-3"><h4 className="font-semibold">{labels[task]}</h4><strong className="text-[#b9a5d8]">Grade {task === "EXP" ? morph.code + 1 : ["A", "B", "C"][morph.code]}</strong></div>
                                <p className="mt-2 text-xs text-[#b8b1c4]">Model class confidence: {(morph.confidence*100).toFixed(1)}%</p>
                                <div className="mt-4 flex justify-between gap-2 text-sm"><span className="text-[#b8b1c4]">MUSE disagreement score</span><strong>{(disagree.score*100).toFixed(1)}%</strong></div>
                                <div className="mt-2 h-2 rounded-full bg-white/10"><div className="h-2 rounded-full bg-[#83c5b9]" style={{width:`${disagree.score*100}%`}}/></div>
                            </div>;
                        })}
                        <p className="text-xs leading-relaxed text-[#b8b1c4]">Morph: frozen F1, seed 42. Gardner grades are decoded according to the published Kromp dataset coding. MUSE scores are exploratory model estimates, not expert-confirmed disagreement. ICM did not outperform the raw-uncertainty baseline in held-out testing. ICM and TE were evaluated only when assessable; their displayed predictions may not be applicable to every image.</p>
                    </div> : <div className="mt-12 text-center text-[#b8b1c4]"><ScanLine className="mx-auto mb-3" size={40}/><p>Choose a research image and run a prediction.</p></div>}
                </div>
            </div>
        </section>
    );
}
