
export interface MorphologyClass {
    name: string;
    description: string;
}

export const CLASS_DEFINITIONS: Record<number, MorphologyClass> = {

    1: {
        name: "Degenerated / Arrested Embryo",
        description:
            "An embryo exhibiting degenerative morphological " +
            "features or limited developmental progression."
    },

    2: {
        name: "Morula",
        description:
            "A developmental stage characterized by a compact " +
            "cluster of embryonic cells before the formation " +
            "of a fluid-filled blastocyst cavity."
    },

    3: {
        name: "Early Blastocyst",
        description:
            "A developing embryo in which a fluid-filled cavity " +
            "called the blastocoel has begun to form, marking " +
            "the transition from the morula to the blastocyst stage."
    },

    4: {
        name: "Blastocyst - Category A",
        description:
            "An embryo that has reached the blastocyst stage, " +
            "with a fluid-filled cavity and developing cellular " +
            "structures, belonging to Category A of the " +
            "dataset-specific morphology classification."
    },

    5: {
        name: "Blastocyst - Category B",
        description:
            "A dataset-specific morphological category that " +
            "may include full, expanded, hatching, or hatched " +
            "blastocysts. During hatching, the embryo begins " +
            "to emerge from its surrounding zona pellucida."
    }
};
