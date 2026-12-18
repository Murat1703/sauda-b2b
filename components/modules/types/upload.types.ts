export type FileResponse  = {
    file: File
}

export type File = {
    id: string,
    name: string,
    mime: string,
    size: number,
    url: string,
    collection: string | null,
    created_at: string
}