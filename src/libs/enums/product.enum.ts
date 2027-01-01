export enum ProductSize {
    MINI = "MINI",
    STANDARD = "STANDARD",
    LARGE = "LARGE",
    SET = "SET",
}

/** Volume in millilitres (ml) */
export enum ProductVolume {
    ML_15 = 15,
    ML_30 = 30,
    ML_50 = 50,
    ML_100 = 100,
    ML_200 = 200,
    ML_300 = 300,
    ML_500 = 500,
}

export enum ProductStatus {
    PAUSE = "PAUSE",
    PROCESS = "PROCESS",
    DELETE = "DELETE",
}

/** Do'kondagi bo'limlar (sections) */
export enum ProductCollection {
    SKINCARE = "SKINCARE",
    CLEANSING = "CLEANSING",
    MASK_PACK = "MASK_PACK",
    BODY_MOISTURIZER = "BODY_MOISTURIZER",
    BODY_WASH = "BODY_WASH",
    BUBBLE_BATH = "BUBBLE_BATH",
    HAND_CARE = "HAND_CARE",
    FOOT_CARE = "FOOT_CARE",
    FRAGRANCE = "FRAGRANCE",
}

/** Ayollar / Erkaklar bo'limi */
export enum ProductGender {
    WOMEN = "WOMEN",
    MEN = "MEN",
}
