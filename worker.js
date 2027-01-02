export default {
    async fetch(request, env) {
        const url = new URL(request.url);

        // Forward API requests to Laravel
        if (url.pathname.startsWith('/api/')) {

            const apiUrl =
                'https://sanjay.site.je' +
                url.pathname +
                url.search;

            const headers = new Headers();
            headers.set('Accept', 'application/json');

            try {
                const response = await fetch(apiUrl, {
                    method: 'GET',
                    headers: headers,
                    redirect: 'follow'
                });

                return response;

            } catch (error) {
                return Response.json(
                    {
                        success: false,
                        message: 'API server unavailable'
                    },
                    { status: 502 }
                );
            }
        }

        // Serve React frontend
        return env.ASSETS.fetch(request);
    }
};