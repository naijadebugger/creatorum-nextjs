export interface KeySpecifications {
    // key is a string that could be  processor, display, memory, ... 
    // value can be a string or an array of strings. this makes sure colorOptions isn't left out
    [key: string]: string | string[];
}

export interface GadgetsAndThingsProductsAlias {
    id: number;
    slug: string;
    title: string;
    // image: string;
    // images: string[];
    images: string;
    price?: number;
    description: string;
    // keySpecifications: { [key: string]: string}[];
    // keySpecifications: KeySpecifications[];
    keySpecifications: KeySpecifications;
    safetyTips: string;
    dateReleased: string; //might change this to Date type i think
    displayName: string;
}