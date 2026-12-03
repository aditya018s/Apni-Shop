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
        return await parseSafeJson(response);
    }
    catch (error) {
        console.log(`Error While Creating Record in API Calling Srvice :${error}`);
        return null;
    }
}

export async function getRecord(collection) {
    try {
        let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/${collection}`, {
            method: "GET",
            headers: {
                "content-type": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("token") || ""}`
            }

        })
        if (!response.ok) return [];
        const data = await parseSafeJson(response);
        return data ?? [];
    }
    catch (error) {
        console.log(`Error While Getting  Record in API Calling Srvice :${error}`);
        return [];
    }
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
        return await parseSafeJson(response);
    }
    catch (error) {
        console.log(`Error While Deleting  Record in API Calling Srvice :${error}`);
        return null;
    }
}
