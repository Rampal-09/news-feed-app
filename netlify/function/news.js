import fetch from "node-fetch";

export async function handler(event, context) {
  const queryParam = event.queryStringParameters.q || "latest";
  const page = event.queryStringParameters.page || 1;

  const url = `https://gnews.io/api/v4/search?q=${queryParam}&token=${process.env.NEWS_API_KEY}&lang=en&page=${page}&max=9`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    return {
      statusCode: 200,
      body: JSON.stringify(data),
    };
  } catch (err) {
    return { statusCode: 500, body: JSON.stringify({ error: err.message }) };
  }
}
