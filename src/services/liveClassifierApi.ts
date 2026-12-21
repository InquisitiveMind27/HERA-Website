
const API_BASE = "http://127.0.0.1:8001";

export const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

export interface LiveClassifierHealth {
    status: string;
    modelLoaded: boolean;
    researchOnly: boolean;
    liveInferenceEnabled: boolean;
    patientUploadsEnabled: boolean;
    device: string;
}

export interface LiveClassifierResult {
    status: "retained" | "deferred";
    predictedClass: number | null;
    className: string | null;
    confidenceAssessment: string;
    description: string;
    disclaimer: string;
}

export function isLocalClassifierEnvironment(): boolean {
    if (typeof window === "undefined") {
        return false;
    }

    return (
        window.location.hostname === "localhost" ||
        window.location.hostname === "127.0.0.1"
    );
}

function verifyLocalEnvironment(): void {
    if (!isLocalClassifierEnvironment()) {
        throw new Error(
            "Live classification is currently available " +
            "only in the authorized local research environment."
        );
    }
}

export function validateResearchImage(file: File): void {
    if (!["image/png", "image/jpeg"].includes(file.type)) {
        throw new Error(
            "Please select a PNG or JPEG image."
        );
    }

    if (file.size === 0) {
        throw new Error("The selected image is empty.");
    }

    if (file.size > MAX_IMAGE_SIZE) {
        throw new Error(
            "The selected image exceeds the 5 MB limit."
        );
    }
}

export async function getLiveClassifierHealth(
    signal?: AbortSignal
): Promise<LiveClassifierHealth> {

    verifyLocalEnvironment();

    const response = await fetch(`${API_BASE}/health`, {
        method: "GET",
        cache: "no-store",
        credentials: "omit",
        redirect: "error",
        signal
    });

    if (!response.ok) {
        throw new Error(
            "The local HERA classification service is unavailable."
        );
    }

    const health: LiveClassifierHealth = await response.json();

    if (
        health.status !== "healthy" ||
        health.modelLoaded !== true ||
        health.researchOnly !== true ||
        health.liveInferenceEnabled !== true ||
        health.patientUploadsEnabled !== false
    ) {
        throw new Error(
            "The classifier is not in the required research mode."
        );
    }

    return health;
}

export async function classifyResearchImage(
    file: File,
    token: string,
    signal?: AbortSignal
): Promise<LiveClassifierResult> {

    verifyLocalEnvironment();
    validateResearchImage(file);

    if (!/^[a-f0-9]{64}$/i.test(token.trim())) {
        throw new Error(
            "A valid local authorization token is required."
        );
    }

    await getLiveClassifierHealth(signal);

    const response = await fetch(`${API_BASE}/predict`, {
        method: "POST",
        headers: {
            "Content-Type": file.type,
            "X-HERA-Token": token.trim()
        },
        body: file,
        cache: "no-store",
        credentials: "omit",
        redirect: "error",
        signal
    });

    if (!response.ok) {
        switch (response.status) {
            case 400:
                throw new Error(
                    "The image could not be processed."
                );
            case 401:
                throw new Error(
                    "Local authorization failed."
                );
            case 403:
                throw new Error(
                    "This image is not part of the authorized " +
                    "research demonstration library."
                );
            case 413:
                throw new Error(
                    "The image exceeds the upload limit."
                );
            case 415:
                throw new Error(
                    "Unsupported image format."
                );
            default:
                throw new Error(
                    "Classification is temporarily unavailable."
                );
        }
    }

    const result: LiveClassifierResult = await response.json();

    if (
        result.status !== "retained" &&
        result.status !== "deferred"
    ) {
        throw new Error(
            "Unexpected classification response."
        );
    }

    if (
        result.status === "retained" &&
        (
            typeof result.predictedClass !== "number" ||
            !Number.isInteger(result.predictedClass) ||
            result.predictedClass < 1 ||
            result.predictedClass > 5
        )
    ) {
        throw new Error(
            "Invalid classification result."
        );
    }

    if (
        result.status === "deferred" &&
        (
            result.predictedClass !== null ||
            result.className !== null
        )
    ) {
        throw new Error(
            "Invalid deferred classification response."
        );
    }

    return result;
}
