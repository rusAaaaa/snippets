"use client";

import { useEffect, useState } from "react";

type Snippet = {
  _id: string;
  title: string;
  language: string;
  tags?: string[];
};

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

export default function Home() {
  const [snippets, setSnippets] = useState<Snippet[]>([]);
  const [title, setTitle] = useState("");
  const [language, setLanguage] = useState("");
  const [tags, setTags] = useState("");

  const fetchSnippets = async () => {
    const res = await fetch(`${API_BASE_URL}/snippets`);
    const data = await res.json();
    setSnippets(data);
  };

  useEffect(() => {
    void fetch(`${API_BASE_URL}/snippets`)
      .then((res) => res.json())
      .then((data: Snippet[]) => {
        setSnippets(data);
      });
  }, []);

  const createSnippet = async () => {
    const res = await fetch(`${API_BASE_URL}/snippets`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title,
        language,
        tags: tags.split(",").map((t) => t.trim()),
      }),
    });

    if (res.ok) {
      setTitle("");
      setLanguage("");
      setTags("");
      fetchSnippets();
    }
  };

  const deleteSnippet = async (id: string) => {
    await fetch(`${API_BASE_URL}/snippets/${id}`, {
      method: "DELETE",
    });

    fetchSnippets();
  };

  return (
    <div className="max-w-3xl mx-auto p-10">
      <h1 className="text-3xl font-bold mb-6">Snippets</h1>

      {/* CREATE FORM */}

      <div className="border p-4 rounded mb-6">
        <h2 className="font-semibold mb-3">Create snippet</h2>

        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-2 w-full mb-2"
        />

        <input
          placeholder="Language"
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="border p-2 w-full mb-2"
        />

        <input
          placeholder="Tags (comma separated)"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          className="border p-2 w-full mb-2"
        />

        <button
          onClick={createSnippet}
          className="bg-black text-white px-4 py-2 rounded"
        >
          Create
        </button>
      </div>

      {/* SNIPPETS LIST */}

      <div className="space-y-4">
        {snippets.map((snippet) => (
          <div
            key={snippet._id}
            className="border rounded-lg p-4"
          >
            <h2 className="text-xl font-semibold">
              {snippet.title}
            </h2>

            <p className="text-gray-500">
              {snippet.language}
            </p>

            <div className="mt-2 flex gap-2 flex-wrap">
              {snippet.tags?.map((tag) => (
                <span
                  key={tag}
                  className="bg-gray-200 px-2 py-1 text-sm rounded"
                >
                  {tag}
                </span>
              ))}
            </div>

            <button
              onClick={() => deleteSnippet(snippet._id)}
              className="mt-3 bg-red-500 text-white px-3 py-1 rounded"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}