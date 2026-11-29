import { useEffect, useRef, useState } from "react";

interface postDataType {
  count: number;
  like: boolean;
  postId: string;
}

export function LikeButton({ post }: { post: postDataType }) {
  const [likeCount, setLikeCount] = useState(post.count);
  const [liked, setLiked] = useState(post.like);
  const lastMutationIdRef = useRef(0);
  const abortcontrollerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => abortcontrollerRef.current?.abort();
  }, []);
  async function handleLikes() {
    if (abortcontrollerRef.current) abortcontrollerRef.current.abort();

    const controller = new AbortController();
    abortcontrollerRef.current = controller;

    const previousLike = liked;
    const previousLikeCount = likeCount;
    const nextLikeCount = previousLike
      ? previousLikeCount - 1
      : previousLikeCount + 1;
    const currentMutationId = ++lastMutationIdRef.current;
    setLiked(!previousLike);
    setLikeCount(nextLikeCount);

    try {
      const res = await fetch(`/api/${post.postId}/likes`, {
        method: "POST",
        body: JSON.stringify({ likescount: nextLikeCount }),
        signal: controller.signal,
      });
      if (!res.ok) throw new Error("failed to fetch update like ");
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        return;
      }
      if (currentMutationId === lastMutationIdRef.current) {
        setLiked(previousLike);
        setLikeCount(previousLikeCount);
      }
      console.log("error ", error);
    }
  }
  return <button onClick={handleLikes}>👍🏻</button>;
}
