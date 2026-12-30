"use server"

import { revalidatePath } from "next/cache"

const api = process.env.API_URL;

if (!api) throw new Error("API_URL is not set.")

export const createTask = async (title: string) => {
    const response = await fetch(`${api}/api/tasks`, {
        method: "POST",
        headers: { "Content-Type" : "application/json" },
        body: JSON.stringify({ title }),
    })

    if (!response.ok) throw new Error("Could not create Task.")
    revalidatePath("/")
                                                                                                                                                
}

