export type RfqsDraft = {
    title: string,
    category_ids: number[],
    object_id: number | null, 
    summary_mode: string,
    sumamry_days: number | null,
    budget: number | null,
}