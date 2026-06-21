export async function fetchTerms(places: string[]): Promise<any> {
  const myUrlWithParams = new URL("https://viatsko.me/bapi/oldams/terms/");

  myUrlWithParams.searchParams.append("ids", places.join(","));

  // Default options are marked with *
  const response = await fetch(myUrlWithParams.href, {
    method: "GET",
    mode: "cors",
    cache: "no-cache",
    credentials: "same-origin",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    redirect: "follow",
    referrerPolicy: "no-referrer",
  });

  return await response.json(); // parses JSON response into native JavaScript objects
}
