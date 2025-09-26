import { fetcher } from "@/shared/services/http";
import { AuthorFormData } from "../validation/authorSchema";
import { Autor } from "./author";

export const createAuthor = (data: AuthorFormData): Promise<Autor> => {
    return fetcher<Autor>("/authors", {
        method: "POST",
        body: JSON.stringify(data),
    });
};