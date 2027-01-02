export default {
    async fetch(request, env) {
        const url = new URL(request.url);

        if (url.pathname.startsWith('/api/')) {

            const apiUrl =
                'https://sanjay.site.je' +
                url.pathname +
                url.search;

            try {
                const response = await fetch(apiUrl, {
                    method: 'GET',
                    headers: {
                        'Accept': 'application/json'
                    },
                    redirect: 'follow'
                });

                const contentType =
                    response.headers.get('content-type') || '';

                if (!contentType.includes('application/json')) {
                    return Response.json({
                        success: false,
                        message: 'Backend returned a non-JSON response',
                        status: response.status,
                        contentType: contentType
                    }, {
                        status: 502
                    });
                }

                return response;

            } catch (error) {
                return Response.json({
                    success: false,
                    message: 'API server unavailable',
                    error: error.message
                }, {
                    status: 502
                });
            }
        }

        return env.ASSETS.fetch(request);
    }
};