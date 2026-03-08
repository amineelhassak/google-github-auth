import {
  signInWithPopup,
  GoogleAuthProvider,
  GithubAuthProvider,
  signInWithEmailAndPassword
} from "firebase/auth";

import { auth } from "../firebase";

export default function Login() {

  const signInWithEmailAndPasswordHandler = async () => {
    try {
      const user = await signInWithEmailAndPassword(
        auth,
        "test@test.com",
        "123456"
      );
      console.log("Connecté :", user.user);
    } catch (error){
      console.log(error);
    }
  };

  const signInWithGoogle = async () => {
    try {
      const provider = new GoogleAuthProvider();

      const result = await signInWithPopup(auth, provider);

      // console.log("Google user :", result.user);
    } catch (error) {
      console.log(error);
    }
  };

  const signInWithGithub = async () => {
    try {
      const provider = new GithubAuthProvider();

      const result = await signInWithPopup(auth, provider);

      console.log("Github user :", result.user);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      
      <button onClick={signInWithEmailAndPasswordHandler}>
        Login with Email
      </button>

      <button onClick={signInWithGoogle}>
        Login with Google
      </button>

      <button onClick={signInWithGithub}>
        Login with GitHub
      </button>

    </div>
  );
}