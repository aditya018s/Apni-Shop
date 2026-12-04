import {
    invalidateCollectionCache,
    readCollectionCache,
    writeCollectionCache,
} from "../../catalogCache";

const inflightGets = new Map();

async function parseSafeJson(response) {
    const text = await response.text();
    if (!text) return null;
    try {
        return JSON.parse(text);
    } catch {
        return null;
    }
}

//use this functon if payload has only text data(no file field )
export async function createRecord(collection, payload) {
    try {
        let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/${collection}`, {
            method: "POST",
            headers: {
                "content-type": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("token") || ""}`
            },
            body: JSON.stringify(payload)
        })
        if (!response.ok) return null;
        invalidateCollectionCache(collection);
        return await parseSafeJson(response);
    }
    catch (error) {
        console.log(`Error While Creating Record in API Calling Srvice :${error}`);
        return null;
    }
}

//use this functon if payload has form data(Contain Atleast 1 file field )

export async function createMultipartRecord(collection, payload) {
    try {
        let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/${collection}`, {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${localStorage.getItem("token") || ""}`
            },
            body: payload
        })
        if (!response.ok) return null;
        invalidateCollectionCache(collection);
        return await parseSafeJson(response);
    }
    catch (error) {
        console.log(`Error While Creating Record in API Calling Srvice :${error}`);
        return null;
    }
}

function authHeaders(extra = {}) {
    const token = localStorage.getItem("token");
    return {
        ...extra,
        ...(token ? { "Authorization": `Bearer ${token}` } : {})
    };
}

async function fetchCollectionWithRetry(collection) {
    const maxAttempts = 3;
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
            let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/${collection}`, {
                method: "GET",
                headers: authHeaders({ "content-type": "application/json" })
            });
            if (response.ok) {
                const data = await parseSafeJson(response);
                if (Array.isArray(data)) {
                    writeCollectionCache(collection, data);
                    return data;
                }
                return data ?? [];
            }
            if (attempt < maxAttempts && [502, 503, 504].includes(response.status)) {
                await new Promise(r => setTimeout(r, attempt * 2500));
                continue;
            }
            return readCollectionCache(collection, true) ?? [];
        } catch (error) {
            console.log(`Error While Getting Record in API Calling Service (attempt ${attempt}): ${error}`);
            if (attempt < maxAttempts) {
                await new Promise(r => setTimeout(r, attempt * 2500));
                continue;
            }
            return readCollectionCache(collection, true) ?? [];
        }
    }
    return readCollectionCache(collection, true) ?? [];
}

export async function getRecord(collection) {
    if (inflightGets.has(collection)) {
        return inflightGets.get(collection);
    }
    const promise = fetchCollectionWithRetry(collection).finally(() => {
        inflightGets.delete(collection);
    });
    inflightGets.set(collection, promise);
    return promise;
}

//use this functon if payload has only text data(no file field )

export async function updateRecord(collection, payload) {
    try {
        let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/${collection}/${payload.id}`, {
            method: "PUT",
            headers: {
                "content-type": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("token") || ""}`
            },
            body: JSON.stringify(payload)
        })
        if (!response.ok) return null;
        invalidateCollectionCache(collection);
        return await parseSafeJson(response);
    }
    catch (error) {
        console.log(`Error While Updating  Record in API Calling Srvice :${error}`);
        return null;
    }
}

//use this functon if payload has form data(Contain Atleast 1 file field )

export async function updateMultipartRecord(collection, payload) {
    try {
        let isFormData = payload instanceof FormData;
        let id = isFormData ? payload.get("id") : payload.id;
        let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/${collection}/${id}`, {
            method: "PUT",
            headers: {
                ...(isFormData ? {} : { "content-type": "application/json" }),
                "Authorization": `Bearer ${localStorage.getItem("token") || ""}`
            },
            body: isFormData ? payload : JSON.stringify(payload)
        })
        if (!response.ok) return null;
        invalidateCollectionCache(collection);
        return await parseSafeJson(response);
    }
    catch (error) {
        console.log(`Error While Updating  Record in API Calling Srvice :${error}`);
        return null;
    }
}

//use this functon if payload has only text data(no file field )

export async function deleteRecord(collection, payload) {
    try {
        let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/${collection}/${payload.id}`, {
            method: "DELETE",
            headers: {
                "content-type": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("token") || ""}`
            }

        })
        if (!response.ok) return null;
        invalidateCollectionCache(collection);
        return await parseSafeJson(response);
    }
    catch (error) {
        console.log(`Error While Deleting  Record in API Calling Srvice :${error}`);
        return null;
    }
}
