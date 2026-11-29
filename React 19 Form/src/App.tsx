import { useActionState } from "react";
import "./App.css";
import { useFormStatus } from "react-dom";

interface FormState {
  status: "idle" | "success" | "error";
  message: string;
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending}>
      {pending ? <p>Submitting...</p> : <p>Submit</p>}
    </button>
  );
}

function App() {
  const updateFormAction = async (
    _prevData: FormState,
    formData: FormData,
  ): Promise<FormState> => {
    const username = String(formData.get("username") || "").trim();
    if (username.length < 3)
      return { status: "error", message: "Username can't be this small" };
    const res = await fetch("/api/profile", {
      method: "POST",
      body: JSON.stringify({ username }),
    });
    if (!res.ok) return { status: "error", message: "Username already taken" };
    return { status: "success", message: `Username updated to ${username}` };
  };
  const [state, formAction, isPending] = useActionState<FormState, FormData>(
    updateFormAction,
    {
      status: "idle",
      message: "",
    },
  );
  return (
    <>
      <form action={formAction}>
        <input type="text" name="username" disabled={isPending} />
        <SubmitButton />
        {state.status === "error" && (
          <p style={{ color: "red" }}>{state.message}</p>
        )}
        {state.status === "success" && (
          <p style={{ color: "green" }}>{state.message}</p>
        )}
      </form>
    </>
  );
}

export default App;
