import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface PlanInquiry {
    name: string;
    email: string;
    selectedPlan: string;
}
export interface backendInterface {
    addSubscriber(email: string): Promise<void>;
    getAllPlanInquiries(): Promise<Array<PlanInquiry>>;
    getInquiryCount(): Promise<bigint>;
    getSubscriberCount(): Promise<bigint>;
    submitPlanInquiry(name: string, email: string, plan: string): Promise<void>;
}
