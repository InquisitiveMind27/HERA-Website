
const API_BASE = import.meta.env.VITE_HERA_API_URL || "/api/live";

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



    const response = await fetch(`${API_BASE}/health`, {
        method: "GET",
        cache: "no-store",
        credentials: "omit",
        redirect: "error",
        signal
    });

    if (!response.ok) {
        throw new Error(
            "The HERA classification service is unavailable."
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
    signal?: AbortSignal
): Promise<LiveClassifierResult> {


    validateResearchImage(file);





    const response = await fetch(`${API_BASE}/predict`, {
        method: "POST",
        headers: {
            "Content-Type": file.type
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
                    "Classification service authorization failed."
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
