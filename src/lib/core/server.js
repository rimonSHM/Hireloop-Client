// 'use server'

// import { ApiError } from "next/dist/server/api-utils";

// const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
// export const serverMutation = async (api, data ) => {
//     const res = await fetch(`${baseUrl}${path}`, {
//         method: 'POST',
//         headers: {
//             'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(data)
//     });

//     return res.json();
// }



'use server'

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

export const serverFetch = async (path) => {
    const res = await fetch(`${baseUrl}${path}`)
    return res.json();
}



export const serverMutation = async (api, data) => {
    const res = await fetch(`${baseUrl}${api}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    });

    return res.json();
}