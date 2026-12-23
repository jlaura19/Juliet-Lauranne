import { useCallback, useEffect, useRef, useState } from "react";
import { fetchRepositories } from "../lib/github.js";

export function useGithubRepos() {
  const [state, setState] = useState({ status: "loading", repos: [], error: "" });
  const mounted = useRef(true);

  const load = useCallback((force) => {
    setState((current) => ({ ...current, status: "loading", error: "" }));
    fetchRepositories({ force })
      .then((repos) => mounted.current && setState({ status: "ready", repos, error: "" }))
      .catch((error) =>
        mounted.current &&
        setState({
          status: "error",
          repos: [],
          error: error.message || "An unexpected error prevented GitHub from loading.",
        }),
      );
  }, []);

  useEffect(() => {
    mounted.current = true;
    load(false);
    return () => {
      mounted.current = false;
    };
  }, [load]);

  return { ...state, reload: () => load(true) };
}
