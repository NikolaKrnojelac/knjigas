export interface Author {
  name: string;
  bio: string;
  image: string | null;
}

export async function fetchAuthor(authorName: string): Promise<Author | null> {
  try {
    const res = await fetch(
      `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(authorName)}`,
    );

    const data = await res.json();

    if (
      data.type === "disambiguation" ||
      data.type === "https://mediawiki.org/wiki/HyperSwitch/errors/not_found"
    ) {
      return null;
    }

    return {
      name: data.title,
      bio: data.extract ?? "No biography available.",
      image: data.thumbnail?.source ?? null,
    };
  } catch (e) {
    console.log("Wikipedia error", e);
    return null;
  }
}
