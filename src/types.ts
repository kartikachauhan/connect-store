export const PricingOption = {
    PAID: 0,
    FREE: 1,
    VIEW_ONLY: 2,
} as const;

export type PricingOption = typeof PricingOption[keyof typeof PricingOption];

export type Item = {
    id: string;
    creator: string;
    title: string;
    pricingOption: PricingOption;
    imagePath: string;
    price: number;
};
