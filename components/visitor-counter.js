// Replace 'gustav-kiewiets-resume' with a unique key for your site
fetch(process.env.API_GATEWAY_URL || 'API_GATEWAY_URL_NOT_SET')
    .then(res => res.json())
    .then(data => {
        // If using Lambda Proxy, parse the body
        const body = typeof data.body === "string" ? JSON.parse(data.body) : data;
        document.getElementById('visitorcount').textContent = body.visitor_count;
    })
    .catch(() => {
        document.getElementById('visitorcount').textContent = 'Unavailable';
    });